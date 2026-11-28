// Study-guide "cheat sheets" shown before practicing each category.
export const LESSONS = {
  math: {
    title: 'Speed Math Toolkit',
    points: [
      ['Percent ↔ fraction', '50% = ½ · 25% = ¼ · 20% = ⅕ · 12½% = ⅛ · 33⅓% = ⅓ · 66⅔% = ⅔ · 37½% = ⅜ · 62½% = ⅝ · 87½% = ⅞'],
      ['Three percent questions', 'What is P% of N? → N × P%.  A is P% of what? → A ÷ P%.  A is what % of B? → A ÷ B × 100.'],
      ['Increase / decrease', 'Increase by p% → × (1 + p). Decrease by p% → × (1 − p). Percent change = change ÷ ORIGINAL.'],
      ['Multiply by 25 / 125', '× 25 = × 100 ÷ 4.  × 125 = × 1000 ÷ 8.  ÷ 125 = × 8 ÷ 1000.'],
      ['Sum of a series', '(first + last) × number of terms ÷ 2. 1 to 10 = 55; 1 to 100 = 5 050.'],
      ['Divisibility', '2: even · 3: digit sum ÷ 3 · 4: last 2 digits · 5: ends 0/5 · 6: by 2 and 3 · 8: last 3 digits · 9: digit sum ÷ 9 · 11: alternating sum.'],
      ['Word → equation', '"is" → = · "of" → × · "less than" flips order (16 less than 2000 = 2000 − 16) · "difference of A and B" = A − B.'],
      ['Work backwards', 'On multiple choice, plug the answer choices back into the problem. Start with the middle value.'],
      ['Geometry', 'Perimeter: border/fence. Area: cover a floor. Surface area: wrap a box = 2(lw + lh + wh). Volume: fill.'],
      ['Units', '1 kWh = 1 000 W for 1 hour. 1 m = 100 cm. Convert BEFORE calculating.'],
    ],
  },
  datasuff: {
    title: 'The AD/BCE Method',
    points: [
      ['Answer choices never change', 'a = (1) only · b = (2) only · c = both together, neither alone · d = each alone · e = not even together.'],
      ['Step 1: Test statement (1) alone', 'If sufficient → answer is a or d. If not → b, c or e.'],
      ['Step 2: Test statement (2) alone', 'Forget statement (1) completely while doing this!'],
      ['Step 3: Combine only if needed', 'Only when neither works alone, put them together → c or e.'],
      ['Don\'t solve!', 'You only need to know that ONE unique answer exists, not what it is.'],
      ['n unknowns need n equations', 'Count variables vs. independent equations. Ratios alone never give actual amounts.'],
    ],
  },
  alpha: {
    title: 'Filing Rules (Clerical)',
    points: [
      ['Word by word', 'Compare the first word; only when it ties, move to the next word.'],
      ['Nothing before something', '"Ana" files before "Anita"; "A" before "AA"; "Olive" before "Oliver".'],
      ['Names of people', 'Surname first, then first name: "Abad, Jason" before "Abad, Joseph".'],
      ['Numbers & symbols', 'Items beginning with numbers (A-1) come before letters.'],
      ['Small words count', 'for < of < on < the < to — compare them like any other word.'],
      ['Speed tip', 'Find the FIRST item, then eliminate choices that don\'t start with it. Usually only 1–2 remain.'],
    ],
  },
  synonyms: {
    title: 'Cracking Vocabulary',
    points: [
      ['Context clues first', 'Read the whole sentence. Words like "because", "so", "as if" explain the hard word.'],
      ['Word roots', 'bene = good · mal = bad · omni = all · scient = knowing · chron = time · pathos = feeling · ver = truth · ped = foot.'],
      ['Positive or negative?', 'Decide if the word is good or bad. Eliminate choices with the wrong "charge".'],
      ['Replace and read', 'Substitute each choice into the sentence. The right one keeps the meaning.'],
      ['Beware look-alikes', '"Hideous" ≠ hidden. "Piquant" ≠ pique. Sound can trick you.'],
    ],
  },
  antonyms: {
    title: 'Finding Opposites',
    points: [
      ['Eliminate synonyms', 'Usually 2–3 choices MEAN THE SAME as the word — cross them out.'],
      ['Define it first', 'Say the meaning in your own words, then think of its opposite before reading choices.'],
      ['Degree matters', 'The opposite of "excruciating pain" is "painless", not "mild pain".'],
      ['Prefixes', 'un-, in-, im-, dis-, non-, a- often signal opposites: ordinary ↔ uncanny.'],
    ],
  },
  analogy1: {
    title: 'Analogy Relationships',
    points: [
      ['Build a bridge sentence', '"Moby Dick WAS WRITTEN BY Herman Melville" → "The Old Man and the Sea was written by ___".'],
      ['Common relationships', 'Author : work · inventor : invention · country : capital · animal : young · part : whole · word : synonym · word : antonym · cause : effect · worker : tool.'],
      ['Order matters', 'If the first pair is (product : maker), the answer must also be (product : maker).'],
      ['General knowledge helps', 'Many items test world facts — capitals, inventors, painters, Philippine ethnic groups.'],
    ],
  },
  analogy2: {
    title: 'Double-Word Analogies',
    points: [
      ['Name the relationship precisely', 'Not just "related" — synonyms? degree? adult : young? container : contents?'],
      ['Test every choice with your sentence', 'Only ONE choice fits the exact bridge sentence.'],
      ['Watch reversed pairs', 'count : countess is male : female; duchess : duke is female : male. Reversed = wrong.'],
      ['Grammar analogies', 'he : him = subject : object pronoun · lie : recline = word : definition.'],
    ],
  },
  errors: {
    title: 'Grammar Error Hunting',
    points: [
      ['Subject–verb agreement (#1 rule)', 'Find the real subject. Ignore phrases like "of the books", "together with", "as well as", "in addition to".'],
      ['Singular pronouns', 'each, every, either, neither, everyone, no one, somebody → singular verb.'],
      ['Or / nor', 'The verb agrees with the NEARER subject: Neither Pol nor his friends THINK.'],
      ['A number vs. the number', 'A number of books ARE… · The number of books IS…'],
      ['Pronoun case', 'After prepositions/verbs: me, him, her, them. After "to be": I, he, she, they.'],
      ['Verb forms', 'has/have/had + past participle: has drawn, has drunk, have sung.'],
      ['Between / among', 'Between = two; among = three or more.'],
      ['"No error" is real', 'About 1 in 6 items have no error. Don\'t force one.'],
    ],
  },
  paragraph: {
    title: 'Ordering Sentences',
    points: [
      ['Find the opener', 'The first sentence is general and stands alone — no "this", "he", "also", "however".'],
      ['Follow the signals', 'First → Second/Also/Furthermore → Lastly → Hence/So/Therefore.'],
      ['Pronouns point back', '"It", "they", "this" must come AFTER the noun they refer to.'],
      ['Use the choices', 'Once you know the first sentence, eliminate every option that starts differently.'],
    ],
  },
  usage: {
    title: 'Word Usage Traps',
    points: [
      ['Homophones', 'their/they\'re/there · to/too/two · vain/vane/vein · desert/dessert · course/coarse · ascent/assent.'],
      ['Borrow vs. lend', 'Borrow FROM (take) · lend TO (give).'],
      ['Less vs. fewer', 'Less sauce (uncountable) · fewer sandwiches (countable).'],
      ['Rise vs. raise', 'The sun rises (no object) · We raise the flag (object).'],
      ['Phrasal verbs', 'called off = cancelled · laid off = fired · look down on = despise · put forth = exert · broke down = collapsed.'],
      ['Migrate / immigrate / emigrate', 'Move around · come INTO a country · EXIT a country.'],
    ],
  },
  reading: {
    title: 'Reading Comprehension Strategy',
    points: [
      ['Questions first', 'Skim the questions before reading so you know what to look for.'],
      ['Main idea', 'Usually in the first or last sentence. Titles must cover the WHOLE passage — not too broad, not too narrow.'],
      ['"NOT" questions', 'Three choices are in the passage; the answer is the one that contradicts or is missing.'],
      ['Stay in the passage', 'Answer from what the text says, not from outside knowledge.'],
      ['Figures of speech', 'Simile: like/as · Metaphor: is · Personification: human traits · Hyperbole: exaggeration.'],
    ],
  },
  kasingkahulugan: {
    title: 'Talasalitaan: Kasingkahulugan',
    points: [
      ['Basahin ang buong pangungusap', 'Ang konteksto ay nagbibigay ng pahiwatig sa kahulugan.'],
      ['Hanapin ang salitang-ugat', 'Hal. "nagugulumihanan" → gulo; "mag-aaruga" → aruga (alaga).'],
      ['Palitan at subukan', 'Ipalit ang bawat pagpipilian sa pangungusap; ang tama ay hindi nagbabago ng diwa.'],
    ],
  },
  kasalungat: {
    title: 'Talasalitaan: Kasalungat',
    points: [
      ['Alisin ang kasingkahulugan', 'Kadalasan 2–3 pagpipilian ay KAHAWIG ng salita — iyan ay mga bitag.'],
      ['Alamin muna ang kahulugan', 'Saka isipin ang kabaligtaran bago tumingin sa pagpipilian.'],
      ['Mga karaniwang pares', 'lumbay ↔ galak · palasak ↔ pambihira · hidhid ↔ waldas · hungkag ↔ puno · mabalasik ↔ maamo.'],
    ],
  },
  kawikaan: {
    title: 'Mga Sawikain at Idyoma',
    points: [
      ['Larawan ang susi', 'Isipin ang literal na larawan: "butas ang bulsa" → nahuhulog ang pera → walang pera.'],
      ['Mga madalas lumabas', 'bahag ang buntot = duwag · kumukulo ang dugo = galit · naniningalang-pugad = nanliligaw · nagtataingang-kawali = nagbibingi-bingihan · di-maliparang uwak = napakalawak · pabalat-bunga = pakunwari.'],
      ['Gamitin ang konteksto', 'Ang ibang bahagi ng pangungusap ay nagpapaliwanag ng idyoma.'],
    ],
  },
  wastonggamit: {
    title: 'Wastong Gamit ng Salita',
    points: [
      ['NG vs. NANG', 'NG: bago ang pangngalan (kumain ng mangga). NANG: = noong/upang, o bago ang pang-abay (tumakbo nang mabilis), at sa pag-uulit (takbo nang takbo).'],
      ['MAY vs. MAYROON', 'MAY + pangngalan/pandiwa/pang-uri (may pera). MAYROON + kataga/panghalip (mayroon bang…, mayroon siya).'],
      ['DIN/RIN, DAW/RAW', 'din/daw pagkatapos ng katinig (iniisip din); rin/raw pagkatapos ng patinig o w/y (tiyaga rin).'],
      ['KAY/KINA, SA', 'kay (isang tao), kina (dalawa o higit), sa (hindi tao).'],
      ['-AN vs. -IN', 'Hanapan/abutan si (tao) — para sa tao. Hanapin/abutin/kunin ang (bagay).'],
      ['Pang-ugnay', 'kaya (bunga) · kung (kondisyon) · kahit (salungat) · bagaman (although) · hanggang (until).'],
    ],
  },
  pagkilala: {
    title: 'Pagkilala sa Mali',
    points: [
      ['Suriin ang ng/nang', 'Pinakamadalas na mali sa pagsusulit.'],
      ['Si / sina, ni / nina', 'Kapag dalawa o higit ang tao, gamitin ang sina/nina.'],
      ['Aspekto ng pandiwa', 'Tingnan ang pananda ng panahon (noon, ngayon, bukas) at piliin ang tamang aspekto.'],
      ['Dapat + pawatas', '"Dapat nating iwasan", hindi "iiwasan".'],
      ['Walang mali', 'Huwag piliting may mali — may mga tanong na tama ang lahat.'],
    ],
  },
  binasa: {
    title: 'Pag-unawa sa Binasa',
    points: [
      ['Basahin muna ang tanong', 'Para alam mo ang hahanapin sa seleksiyon.'],
      ['Paksang pangungusap', 'Maaaring nasa simula, gitna o hulihan ng talata.'],
      ['Grapo at talahanayan', 'Basahing mabuti ang pamagat, label ng axis at yunit bago magkuwenta.'],
      ['Tayutay', 'Pagtutulad (simile – tulad/parang) · Pagwawangis (metaphor) · Pagmamalabis (hyperbole) · Pagbibigay-katauhan (personification).'],
    ],
  },
  pagtatalata: {
    title: 'Pagbuo ng Talata',
    points: [
      ['Hanapin ang panimula', 'Pangkalahatang pahayag o tanong na hindi tumutukoy sa nauna.'],
      ['Sundan ang pananda', 'Una/Isa sa → Ikalawa → Isa pa → Sa huli / Kaya.'],
      ['Panghalip', 'Ang "ito", "sila", "ang mga ito" ay laging nasa hulihan ng tinutukoy na pangngalan.'],
    ],
  },
  constitution: {
    title: '1987 Constitution Must-Knows',
    points: [
      ['Ages', 'Representative 25 · Senator 35 · President/VP 40 · SC Justice 40.'],
      ['Terms', 'President 6 yrs (no re-election) · VP 6 yrs (max 2 terms) · Senator 6 yrs (max 2) · House 3 yrs (max 3) · Local officials 3 yrs (max 3).'],
      ['Numbers', '24 Senators · SC = 1 Chief Justice + 14 Associates · Party-list = 20% of House.'],
      ['Constitutional Commissions', 'Civil Service Commission · COMELEC · Commission on Audit.'],
      ['Impeachable officers', 'President, VP, SC Justices, Constitutional Commission members, Ombudsman. House initiates; Senate tries.'],
      ['Succession', 'President → VP → Senate President → Speaker of the House.'],
      ['Inherent powers of the State', 'Police power · Eminent domain · Taxation.'],
      ['Key lines', 'PH is a democratic and republican State · Family = foundation of the nation · National language = Filipino · 60/40 rule on natural resources.'],
      ['Also on the exam', 'RA 6713 (Code of Conduct & Ethical Standards for Public Officials), peace & human rights, environment management.'],
    ],
  },
  inductive: {
    title: 'Series Solving Checklist',
    points: [
      ['1. Differences', 'Subtract consecutive terms. If differences change, take differences again.'],
      ['2. Ratios', 'Fast growth → try ×2, ×3, or alternating multipliers.'],
      ['3. Squares & cubes', '1 4 9 16 25 36 49 64 81 100 · 1 8 27 64 125. Watch for n² ± 1.'],
      ['4. Interleaved series', 'If it jumps around, split odd and even positions into two series.'],
      ['5. Letters → numbers', 'A1 B2 C3 D4 E5 F6 G7 H8 I9 J10 K11 L12 M13 N14 O15 P16 Q17 R18 S19 T20 U21 V22 W23 X24 Y25 Z26. "EJOTY" marks 5, 10, 15, 20, 25.'],
      ['6. Opposite letters', 'A↔Z, B↔Y, C↔X … each pair adds to 27.'],
    ],
  },
  abstract: {
    title: 'Abstract Reasoning Tactics',
    points: [
      ['Pyramids', 'Each shape combines the two shapes directly below it. Test your rule on the middle row first.'],
      ['3×3 grids', 'Check rows AND columns: combining, subtracting, rotating, or counting elements.'],
      ['Embedded figures', 'Find one distinctive angle of the small shape and trace it in each option — same size and orientation.'],
      ['Symmetry', 'Mirror the visible half into the missing piece.'],
      ['Eliminate', 'Compare options against each other — the odd difference is often the key.'],
    ],
  },
}

export const EXAM_FACTS = [
  { label: 'Professional', value: '170 items · 3 h 10 min' },
  { label: 'Sub-Professional', value: '165 items · 2 h 40 min' },
  { label: 'Passing rate', value: '80%' },
  { label: 'Format', value: 'Paper-and-pencil (PPT), English & Filipino' },
]
