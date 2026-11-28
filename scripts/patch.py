"""Apply manual fixes to the parsed reviewer and write src/data/questions.json.

The parser (scripts/parse.py) recovers ~95% automatically. This file fixes:
- math formulas that are drawn as vector graphics in the PDF,
- error-identification labels the underline matcher could not resolve,
- passage formatting.
Answer-key corrections live in src/data/explanations/*.js (field `ans`).

Usage: python scripts/patch.py <raw.json> src/data/questions.json
"""
import json, re, sys

raw, out = sys.argv[1], sys.argv[2]
S = {s["id"]: s for s in json.load(open(raw, encoding="utf-8"))}

def q(sec, n):
    for x in S[sec]["questions"]:
        if x["n"] == n:
            return x
    raise KeyError((sec, n))

# ---- Math: vector-drawn formulas
q("math", 2)["stem"] = "Evaluate: {16 − (24 − 8) + 22 × 8 − 8}"
q("math", 17)["stem"] = "Find the value of x: x = [ (3/8)(72) + (5/7)(35) ]"
q("math", 25)["choices"] = ["8 / (6²)(8²)", "16 / (6²)(8³)", "1 / (6³)(8²)", "168 / (6⁴)(8³)"]
q("math", 31)["choices"] = ["{ x | x ≠ 1 }", "{ 1 }", "{ x | x ∈ ℝ }", "{ }  (empty set)"]
q("math", 13)["stem"] = "Simplify: ½ (128 – 84) + ½ (128 – 84)"
q("math", 71)["answer"] = 1

# ---- Identifying errors: label fixes
def relabel(sec, n, labels):
    x = q(sec, n)
    i = 0
    for s in x["segments"]:
        if "label" in s:
            s["label"] = labels[i]; i += 1

def set_segments(sec, n, segs, ans):
    x = q(sec, n)
    x["segments"] = segs
    x["answer"] = ans

# errors 1: "No error." was not underlined in the PDF
x = q("errors", 1)
last = x["segments"][-1]
if "label" not in last:
    t = last["t"]
    x["segments"][-1] = {"t": t.replace("No error.", "").strip()}
    if not x["segments"][-1]["t"]:
        x["segments"].pop()
    x["segments"].append({"t": "No error.", "label": "e"})
set_segments("errors", 23, [
    {"t": "For"}, {"t": "I,", "label": "a"}, {"t": "Reader’s Digest"}, {"t": "is", "label": "b"},
    {"t": "informative", "label": "c"}, {"t": "as well as"}, {"t": "entertaining.", "label": "d"},
    {"t": "No error.", "label": "e"}], 0)
relabel("errors", 40, list("abcde"))
relabel("pagkilala", 2, list("abcde"))
relabel("pagkilala", 13, list("abcde"))

for sec in ("errors", "pagkilala"):
    for x in S[sec]["questions"]:
        x["choices"] = [s["t"] for s in x["segments"] if "label" in s]
        x.pop("_check", None)
        x["stem"] = " ".join(s["t"] for s in x["segments"])

# ---- Abstract: question 13 only has three options
q("abstract", 13)["choices"] = ["a", "b", "c"]

# ---- Passages: put each lettered sentence on its own line
for sec in ("paragraph", "pagtatalata"):
    for p in S[sec]["passages"]:
        p["text"] = re.sub(r"\s+([A-F])\.\s", r"\n\1. ", p["text"])
        p["text"] = re.sub(r"^(I|II|III|IV|V)\.\s*\n?", "", p["text"]).strip()
# Paragraph Q3 adds sentence F to passage I
par = S["paragraph"]
p1, p2 = par["passages"][0], par["passages"][1]
p2["text"] = p1["text"] + "\n\nF. " + p2["text"].split("\n", 1)[1].replace("ntoed", "noted")
for p in S["reading"]["passages"] + S["binasa"]["passages"]:
    p["text"] = re.sub(r"^([A-L])\.\s*\n?", "", p["text"]).strip()
    p["text"] = p["text"].replace("Example: ", "")
    p["text"] = re.sub(r"\n- ?\n", "\n", p["text"])
S["binasa"]["passages"][5]["image"] = "chart-wage.png"
S["binasa"]["passages"][6]["image"] = "chart-military.png"
S["binasa"]["passages"][6]["text"] = "Pag-aralan ang talahanayan ng badyet at katayuang pangmilitar ng mga piling bansa."
# Reading comprehension: first item is the worked example
q("reading", 1)["n"] = 0  # first match is the example (n=1 duplicate)

# ---- Emphasis: the word to highlight in vocabulary items
for sec in ("synonyms", "antonyms", "kasingkahulugan", "kasalungat", "kawikaan"):
    for x in S[sec]["questions"]:
        em = " ".join(x.get("emph", [])).strip()
        x["highlight"] = em if em and em in x["stem"] else (x.get("emph") or [""])[0]
for s in S.values():
    for x in s["questions"]:
        x.pop("emph", None)

# Tidy common typos in the source that would distract learners
TYPO = {"discouragin": "discouraging", "fist class": "first class", "eagle-yed": "eagle-eyed",
        "searched thourgh": "searched through", "embarass": "embarrass", "stingingness": "stinginess",
        "wuild": "wild", "soil : groun": "soil : ground", "moon : planer": "moon : planet",
        "pud down": "put down", "settign back": "setting back", "foloowing": "following",
        "lenghts": "lengths", "Whic of": "Which of", "inceased": "increased", "monring": "morning",
        "lumiliit ang mgata": "lumiliit ang mata", "borth a and b": "both a and b",
        "witwh fancy": "with fancy", "caterpilla :": "caterpillar :", "alamanac": "almanac",
        "supeerfluous": "superfluous", "Docotr": "Doctor", "litereature": "literature",
        "myophic": "myopic", "runmaged": "rummaged", "chilld": "child", "behavious": "behavior",
        "appaled": "appalled", "policemen’s incom,": "policemen’s income,", "spreaed": "spread", "The stong ": "The strong ",
        "Iminungkuhi": "Iminungkahi", "nabanaggit sa tama": "nabanggit ay tama", "lungkok": "lungkot"}
def fix(t):
    for a, b in TYPO.items():
        t = t.replace(a, b)
    return t
for s in S.values():
    for x in s["questions"]:
        x["stem"] = fix(x["stem"])
        x["choices"] = [fix(c) for c in x["choices"]]
        if "highlight" in x: x["highlight"] = fix(x["highlight"])
        if "segments" in x:
            for sg in x["segments"]: sg["t"] = fix(sg["t"])
    for p in s["passages"]:
        p["text"] = fix(p["text"])

missing = [(s["id"], x["n"]) for s in S.values() for x in s["questions"] if x.get("answer") is None]
assert not missing, missing
json.dump(list(S.values()), open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("wrote", out, sum(len(s["questions"]) for s in S.values()), "questions")
