"""Parse the CSE reviewer PDF into structured JSON.

Usage: python parse.py <pdf> <out_json> <img_dir>
"""
import json, re, sys, os
import pymupdf

PDF, OUT, IMGDIR = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(IMGDIR, exist_ok=True)
doc = pymupdf.open(PDF)

def is_red(c):
    return c != 0 and ((c >> 16) & 255) > 150 and ((c >> 8) & 255) < 100 and (c & 255) < 100

def page_lines(pno):
    """Return list of (text, has_red, bold_italic_words) for a 1-based page."""
    page = doc[pno - 1]
    out = []
    for b in page.get_text("dict")["blocks"]:
        if b["type"] != 0:
            continue
        for l in b["lines"]:
            text, red, emph = "", False, []
            for s in l["spans"]:
                t = s["text"]
                if is_red(s["color"]) and t.strip():
                    red = True
                # flags: 2 = italic, 16 = bold
                if (s["flags"] & 2) and t.strip():
                    emph.append(t.strip())
                text += t
            if not text.strip():
                continue
            if re.match(r"^\s*P a g e \|", text):
                continue
            out.append((text.rstrip(), red, emph))
    return out

def lines_for(p0, p1):
    res = []
    for p in range(p0, p1 + 1):
        res.extend(page_lines(p))
    return res

def clean(s):
    s = re.sub(r"\s+", " ", s).strip()
    return s

Q_RE = re.compile(r"^\s*(\d{1,2})\.\s+(.*)$")
C_RE = re.compile(r"^\s*([a-e])\.\s*(.*)$")

def parse_mcq(lines, passage_re=None, skip_until=None, emph_target=False):
    """Generic multiple choice parser."""
    qs, cur, passage, pid = [], None, None, 0
    mode = None  # 'stem' | 'choice' | 'passage'
    started = skip_until is None
    for text, red, emph in lines:
        if not started:
            if skip_until(text):
                started = True
            continue
        t = text.strip()
        if passage_re and passage_re.match(t) and (cur is None or mode != "stem"):
            pid += 1
            passage = {"id": pid, "lines": [t]}
            mode = "passage"
            cur = None
            continue
        m = Q_RE.match(t)
        if m and mode != "stem_lock":
            cur = {"n": int(m.group(1)), "stem": m.group(2), "choices": [], "answer": None,
                   "emph": list(emph), "passage": passage["id"] if passage else None}
            qs.append(cur)
            mode = "stem"
            continue
        m = C_RE.match(t)
        if m and cur is not None:
            cur["choices"].append(m.group(2))
            if red:
                cur["answer"] = len(cur["choices"]) - 1
            mode = "choice"
            continue
        # continuation
        if mode == "passage":
            passage["lines"].append(t)
        elif mode == "stem" and cur:
            cur["stem"] += " " + t
            cur["emph"] += emph
        elif mode == "choice" and cur:
            if passage_re is None or True:
                cur["choices"][-1] += " " + t
                if red and cur["answer"] is None:
                    cur["answer"] = len(cur["choices"]) - 1
    passages = {}
    return qs

# ---------------------------------------------------------------- sections
SECTIONS = []

def add(id_, name, group, directions, questions, passages=None, kind="mcq"):
    for q in questions:
        q["stem"] = clean(q.get("stem", ""))
        q["choices"] = [clean(c) for c in q.get("choices", [])]
    SECTIONS.append({"id": id_, "name": name, "group": group, "directions": directions,
                     "kind": kind, "passages": passages or [], "questions": questions})

def join_passage(lines):
    """Join PDF lines; short lines end a paragraph / poem line."""
    out = ""
    for i, l in enumerate(lines):
        l = l.strip()
        if l == "-":
            continue
        out += l
        out += "\n" if len(l) < 70 else " "
    return re.sub(r"[ ]+", " ", out).strip()

# Math word problems
L = lines_for(4, 19)
qs = parse_mcq(L, skip_until=lambda t: t.startswith("Directions"))
add("math", "Word Problems & Operations", "Mathematics",
    "Analyze and solve each problem carefully. Choose the correct answer.", qs)

# Data sufficiency
L = lines_for(20, 24)
DS_CHOICES = [
    "Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.",
    "Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.",
    "BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.",
    "EACH statement ALONE is sufficient.",
    "Statements (1) and (2) TOGETHER are NOT sufficient.",
]
qs, cur, started = [], None, False
for text, red, _ in L:
    t = text.strip()
    if t.startswith("e. if statement"):
        started = True; continue
    if not started: continue
    m = re.match(r"^(\d{1,2})\.\s+(.*)$", t)
    if m:
        stem = re.sub(r"Answer:.*$", "", m.group(2)).strip()
        cur = {"n": int(m.group(1)), "stem": stem, "statements": [], "choices": DS_CHOICES, "answer": None}
        qs.append(cur); continue
    m = re.match(r"^([12])\)\s*(.*)$", t)
    if m:
        cur["statements"].append(m.group(2)); continue
    m = re.match(r"^Answer:\s*([a-e])\.", t)
    if m:
        cur["answer"] = "abcde".index(m.group(1)); cur["_ans"] = True; continue
    if cur.get("_ans"): continue
    if cur["statements"]:
        cur["statements"][-1] += " " + t
    else:
        cur["stem"] += " " + t
for q in qs:
    q.pop("_ans", None)
    q["statements"] = [clean(s) for s in q["statements"]]
add("datasuff", "Data Sufficiency", "Mathematics",
    "Decide whether the data given in statements (1) and (2) are sufficient to answer the question.", qs)

# Alphabetizing
L = lines_for(25, 32)
qs, cur, started = [], None, False
for text, red, _ in L:
    t = text.strip()
    if t.startswith("Directions"): started = True; continue
    if not started: continue
    m = re.match(r"^(\d{1,2})\.\s+A\.\s*(.*)$", t)
    if m:
        cur = {"n": int(m.group(1)), "items": [m.group(2)], "choices": [], "answer": None}
        qs.append(cur); continue
    m = re.match(r"^([A-D])\.\s*(.*)$", t)
    if m and cur and len(cur["items"]) < 4 and not cur["choices"]:
        cur["items"].append(m.group(2)); continue
    m = re.match(r"^([a-d1-4])\.\s*([A-D]{4})\s*$", t)
    if m and cur:
        cur["choices"].append(m.group(2))
        if red: cur["answer"] = len(cur["choices"]) - 1
        continue
for q in qs:
    q["items"] = [clean(i) for i in q["items"]]
    q["stem"] = "Arrange the following in alphabetical order."
add("alpha", "Alphabetizing (Clerical)", "English",
    "Arrange each group of items in alphabetical order.", qs)

def simple(id_, name, group, directions, p0, p1, **kw):
    L = lines_for(p0, p1)
    qs = parse_mcq(L, skip_until=lambda t: t.startswith("Directions") or t.startswith("Panuto"), **kw)
    add(id_, name, group, directions, qs)

simple("synonyms", "Synonyms", "English",
       "Choose the word closest in meaning to the highlighted word in the sentence.", 33, 40)
simple("antonyms", "Antonyms", "English",
       "Choose the word OPPOSITE in meaning to the highlighted word in the sentence.", 41, 48)
simple("analogy1", "Single-Word Analogy", "English",
       "Choose the word that correctly completes each analogy.", 49, 56)
simple("analogy2", "Double-Word Analogy", "English",
       "Choose the pair of words related in the same way as the given pair.", 57, 64)

# Identifying errors - underline based
def underline_questions(p0, p1, first_marker):
    """Use underline rectangles to recover the labelled segments."""
    qs = []
    started = False
    for pno in range(p0, p1 + 1):
        page = doc[pno - 1]
        words = page.get_text("words")  # x0,y0,x1,y1,word,block,line,wno
        unders = []
        for d in page.get_drawings():
            r = d["rect"]
            if r.height < 2 and r.width > 3 and r.y0 > 60:
                unders.append(r)
        # red label detection
        red_boxes = []
        for b in page.get_text("dict")["blocks"]:
            if b["type"] != 0: continue
            for l in b["lines"]:
                for s in l["spans"]:
                    if is_red(s["color"]) and s["text"].strip():
                        red_boxes.append(pymupdf.Rect(s["bbox"]))
        # group words into visual lines
        words.sort(key=lambda w: (round(w[1] / 3), w[0]))
        vlines = []
        for w in words:
            if vlines and abs(vlines[-1]["y"] - w[1]) < 4:
                vlines[-1]["w"].append(w)
            else:
                vlines.append({"y": w[1], "w": [w]})
        for vl in vlines:
            vl["w"].sort(key=lambda w: w[0])
            vl["text"] = " ".join(w[4] for w in vl["w"])
        for vl in vlines:
            txt = vl["text"]
            if not started:
                if txt.startswith(first_marker): started = True
                continue
            if re.match(r"^P a g e", txt): continue
            is_label = all(re.match(r"^[a-e]\.?$", w[4]) or w[4] in ("[[", "]]") for w in vl["w"])
            if is_label:
                for w in vl["w"]:
                    m = re.match(r"^([a-e])\.?$", w[4])
                    if not m: continue
                    wr = pymupdf.Rect(w[:4])
                    if any(wr.intersects(rb) for rb in red_boxes):
                        qs[-1]["_red"].append(m.group(1))
                    qs[-1]["_labels"].append(m.group(1))
                continue
            m = re.match(r"^(\d{1,2})\.\s*(.*)$", txt)
            if m and (not qs or int(m.group(1)) == qs[-1]["n"] + 1):
                qs.append({"n": int(m.group(1)), "_parts": [], "_labels": [], "_red": []})
                ws = vl["w"][1:] if vl["w"][0][4].endswith(".") and vl["w"][0][4][:-1].isdigit() else vl["w"]
                if vl["w"][0][4] == m.group(1) + ".": ws = vl["w"][1:]
            else:
                ws = vl["w"]
            if not qs: continue
            # mark words underlined
            yl = max(w[3] for w in ws) if ws else 0
            line_unders = sorted([u for u in unders if abs(u.y0 - yl) < 5], key=lambda u: u.x0)
            for w in ws:
                wr = pymupdf.Rect(w[:4])
                ui = None
                for i, u in enumerate(line_unders):
                    ov = min(wr.x1, u.x1) - max(wr.x0, u.x0)
                    if ov > 0.5 * wr.width:
                        ui = (round(vl["y"]), i)
                qs[-1]["_parts"].append((w[4], ui))
    # build segments
    out = []
    for q in qs:
        segs, last = [], "NONE"
        for word, ui in q["_parts"]:
            if ui is not None and ui == last and segs and segs[-1]["u"]:
                segs[-1]["t"] += " " + word
            elif ui is None and segs and not segs[-1]["u"]:
                segs[-1]["t"] += " " + word
            else:
                segs.append({"t": word, "u": ui is not None})
            last = ui
        nu = sum(1 for s in segs if s["u"])
        labels = q["_labels"]
        li = 0
        for s in segs:
            if s["u"]:
                s["label"] = labels[li] if li < len(labels) else "?"
                li += 1
        out.append({"n": q["n"], "segments": [{"t": s["t"], **({"label": s["label"]} if s["u"] else {})} for s in segs],
                    "labels": labels, "red": q["_red"], "nUnder": nu})
    return out

def finalize_errors(raw):
    qs = []
    for r in raw:
        labels = [s["label"] for s in r["segments"] if "label" in s]
        ans = r["red"][-1] if r["red"] else None
        q = {"n": r["n"], "segments": r["segments"], "choices": [], "answer": None, "_check": (r["nUnder"], len(r["labels"]), r["red"])}
        for s in r["segments"]:
            if "label" in s:
                q["choices"].append(s["t"].rstrip(".,"))
        if ans in labels:
            q["answer"] = labels.index(ans)
        q["stem"] = " ".join(s["t"] for s in r["segments"])
        qs.append(q)
    return qs

raw = underline_questions(65, 70, "acceptable")
add("errors", "Identifying Errors", "English",
    "Choose the underlined part that is NOT acceptable in formal written English. Choose the last option if there is no error.",
    finalize_errors(raw), kind="segments")

# Paragraph development (passages with roman numerals)
def passage_section(id_, name, group, directions, p0, p1, passage_re, marker):
    L = lines_for(p0, p1)
    qs, passages, cur, passage, mode, started = [], [], None, None, None, False
    for text, red, emph in L:
        t = text.strip()
        if not started:
            if t.startswith(marker): started = True
            continue
        if t.startswith("aswer the") or t.startswith("Piliin ang titik") or t.startswith("letter that corresponds") or t.startswith("sumusunod dito"):
            continue
        if passage_re.match(t) and mode != "stem":
            passage = {"id": len(passages) + 1, "lines": [t]}
            passages.append(passage); mode = "passage"; cur = None; continue
        m = Q_RE.match(t)
        if m and mode != "passage_sentences" or (m and int(m.group(1)) > 0 and mode == "choice"):
            cur = {"n": int(m.group(1)), "stem": m.group(2), "choices": [], "answer": None,
                   "passage": passage["id"] if passage else None}
            qs.append(cur); mode = "stem"; continue
        m = C_RE.match(t)
        if m and cur is not None:
            cur["choices"].append(m.group(2))
            if red: cur["answer"] = len(cur["choices"]) - 1
            mode = "choice"; continue
        if mode == "passage":
            passage["lines"].append(t)
        elif mode == "stem":
            cur["stem"] += " " + t
        elif mode == "choice":
            # A line after choices that isn't a choice: either a choice continuation or extra info
            if t.startswith("If the following sentence") or t.startswith("It should be"):
                passage = {"id": len(passages) + 1, "lines": [t], "addon": passage["id"] if passage else None}
                passages.append(passage); mode = "passage"; cur = None
            else:
                cur["choices"][-1] += " " + t
                if red and cur["answer"] is None: cur["answer"] = len(cur["choices"]) - 1
    for p in passages:
        p["text"] = join_passage(p.pop("lines"))
    add(id_, name, group, directions, qs, passages)

passage_section("paragraph", "Paragraph Development", "English",
                "Arrange the sentences into a well-organized paragraph, then answer the questions.",
                71, 74, re.compile(r"^(I|II|III|IV|V)\.\s"), "Directions")
simple("usage", "Correct Usage", "English",
       "Choose the word or phrase that correctly completes each sentence.", 75, 82)
passage_section("reading", "Reading Comprehension", "English",
                "Read each selection, then answer the questions that follow.",
                83, 98, re.compile(r"^([A-L]\.(\s|$)|Example:)"), "Directions")

simple("kasingkahulugan", "Kasingkahulugan", "Filipino",
       "Piliin ang salitang KASINGKAHULUGAN ng salitang nakahilig.", 99, 103)
simple("kasalungat", "Kasalungat", "Filipino",
       "Piliin ang salitang KASALUNGAT ng salitang nakahilig.", 104, 108)
simple("kawikaan", "Mga Kawikaan (Idyoma)", "Filipino",
       "Piliin ang kahulugan ng sawikain o idyomang nakahilig.", 109, 113)
simple("wastonggamit", "Wastong Gamit", "Filipino",
       "Piliin ang salitang angkop sa patlang.", 114, 119)

raw = underline_questions(120, 123, "salitang may salungguhit")
add("pagkilala", "Pagkilala sa Mali", "Filipino",
    "Hanapin ang salita o grupo ng mga salitang may salungguhit na DI WASTO ang gamit. Kung walang mali, piliin ang huling titik.",
    finalize_errors(raw), kind="segments")

passage_section("binasa", "Pag-unawa sa Binasa", "Filipino",
                "Basahing mabuti ang bawat seleksiyon at piliin ang wastong sagot.",
                124, 132, re.compile(r"^[A-G]\.(\s|$)"), "Panuto")
passage_section("pagtatalata", "Pagtatalata", "Filipino",
                "Basahing mabuti ang bawat pangungusap at sagutin ang mga tanong.",
                133, 136, re.compile(r"^(I|II|III|IV)\.\s*$"), "Panuto")

simple("constitution", "Philippine Constitution & General Info", "General Information",
       "Choose the answer that will make each statement correct.", 137, 142)
simple("inductive", "Inductive Reasoning (Number & Letter Series)", "Logic & Reasoning",
       "Discover the principle in each series and choose what comes next.", 143, 152)

# Abstract reasoning: render images, neutralize red answer labels
abstract = []
qnum = 0
for pno in range(153, 161):
    page = doc[pno - 1]
    # find question number positions and label rows
    d = page.get_text("dict")
    reds, qpos, label_rows = [], [], []
    for b in d["blocks"]:
        if b["type"] != 0: continue
        for l in b["lines"]:
            for s in l["spans"]:
                t = s["text"].strip()
                if is_red(s["color"]) and t:
                    reds.append((pymupdf.Rect(s["bbox"]), t, s["origin"], s["size"]))
                m = re.match(r"^(\d{1,2})\.$", t)
                if m and s["bbox"][0] < 110:
                    qpos.append((int(m.group(1)), s["bbox"][1]))
                if re.match(r"^[a-d]\.$", t):
                    label_rows.append(s["bbox"][3])
    # instructions text on the page (the "Which of ..." sentences)
    # redact red labels and rewrite them in black
    for r, t, origin, size in reds:
        page.add_redact_annot(r)
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    for r, t, origin, size in reds:
        page.insert_text(origin, t, fontsize=size, fontname="helv", color=(0, 0, 0))
    qpos.sort(key=lambda x: x[1])
    words = page.get_text("words")
    label_rows = sorted({round(w[3]) for w in words if re.match(r"^[a-d]\.$", w[4]) and w[0] > 100})
    text_bottoms = sorted(w[3] for w in words
                          if w[1] > 60 and not re.match(r"^([a-d]\.|\d{1,2}\.)$", w[4]))
    text_tops = sorted(w[1] for w in words
                       if w[1] > 60 and not re.match(r"^([a-d]\.|\d{1,2}\.)$", w[4]))
    img_bottom = max([im["bbox"][3] for im in page.get_image_info()] + [0])
    prev_end = None
    for i, (n, y) in enumerate(qpos):
        ybot = qpos[i + 1][1] if i + 1 < len(qpos) else 780
        rows = [ly for ly in label_rows if ly > y and ly < ybot]
        if pno <= 157:
            # figure may extend below the labels: run until next question / instructions
            later_text = [t for t in text_tops if t > max(rows)]
            y1 = min([ybot - 3] + [t - 3 for t in later_text] + [img_bottom + 2])
        else:
            y1 = max(rows) + 8
        above = [tb for tb in text_bottoms if tb < y - 2]
        if prev_end is not None: above.append(prev_end)
        y0 = (max(above) + 3) if above else 60
        prev_end = y1
        clip = pymupdf.Rect(45, y0, 570, y1)
        if pno <= 157:
            # cut at the first big blank band below the labels (drops slivers of the next figure)
            probe = page.get_pixmap(clip=clip, dpi=72, colorspace=pymupdf.csGRAY)
            w, h, s = probe.width, probe.height, probe.samples
            blank = [all(s[r * w + c] > 235 for c in range(0, w, 2)) for r in range(h)]
            start = int(max(rows) - clip.y0) + 2
            run = 0
            for r in range(max(start, 0), h):
                run = run + 1 if blank[r] else 0
                if run >= 14:
                    clip.y1 = clip.y0 + r - run + 6
                    break
        pix = page.get_pixmap(clip=clip, dpi=130)
        fn = f"abstract-{n:02d}.png"
        pix.save(os.path.join(IMGDIR, fn))
        ans = None
        for r, t, _, _ in reds:
            if r.y0 > y and (ybot is None or r.y0 < ybot):
                m = re.match(r"^([a-d])", t)
                if m: ans = "abcd".index(m.group(1))
        abstract.append({"n": n, "page": pno, "image": fn, "answer": ans, "choices": ["a", "b", "c", "d"]})

add("abstract", "Abstract Reasoning", "Logic & Reasoning",
    "Study each figure and pick the option that completes the pattern.", sorted(abstract, key=lambda q: q["n"]), kind="image")

# Chart images used by Filipino reading passages F and G
for pno, name in [(130, "chart-wage.png"), (131, "chart-military.png")]:
    page = doc[pno - 1]
    for img in page.get_image_info(xrefs=True):
        r = pymupdf.Rect(img["bbox"])
        if r.width > 200:
            page.get_pixmap(clip=r, dpi=130).save(os.path.join(IMGDIR, name))

json.dump(SECTIONS, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for s in SECTIONS:
    na = sum(1 for q in s["questions"] if q.get("answer") is None)
    print(f'{s["id"]:16s} {len(s["questions"]):3d} q  missing-answer={na}  passages={len(s["passages"])}')
