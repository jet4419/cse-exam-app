// Verbal Ability lessons (English & Filipino). See numerical.js for the block format.

export default [
  {
    id: 'context-clues',
    title: 'Vocabulary: Context Clues & Word Parts',
    icon: 'Search',
    minutes: 9,
    summary: 'Figure out words you have never seen, using the sentence and the word\'s parts.',
    practice: ['synonyms', 'antonyms'],
    parts: [
      {
        h: 'Let the sentence tell you',
        b: [
          `You don't need to know every word. The sentence around it usually gives it away. Look for these clue types:`,
          { table: [['Clue type', 'Signal words', 'Example'], ['Definition', 'is, means, that is, or', 'She was **frugal**, or careful with money.'], ['Synonym', 'also, like, similarly', 'He was **jubilant**; his sister was also overjoyed.'], ['Contrast', 'but, unlike, although, however', 'Unlike his **timid** brother, Leo was bold.'], ['Example', 'such as, for instance', '**Citrus** fruits such as oranges and calamansi…'], ['General sense', '(the whole situation)', 'The **arid** land had not seen rain for months.']] },
          { ex: { q: '"The professor\'s lecture was so verbose that the students wished he would get to the point." What does verbose mean?', steps: ['Look at the result: students wanted him to "get to the point".', 'So he was using too many words.'], a: 'Verbose = wordy, long-winded' } },
          { check: { q: '"Unlike his gregarious brother, Paolo preferred to stay home alone." Gregarious means…', c: ['shy', 'sociable', 'angry', 'intelligent'], a: 1, why: '"Unlike" signals contrast. Paolo likes being alone, so his brother likes being with people → sociable.' } },
        ],
      },
      {
        h: 'Break the word into parts',
        b: [
          `Many English words are built from Latin and Greek pieces. Learn the pieces and you can decode hundreds of words.`,
          { table: [['Prefix', 'Meaning', 'Example'], ['un-, in-, im-, il-, ir-', 'not', 'illegal, irregular'], ['dis-, mis-', 'opposite / wrongly', 'distrust, misjudge'], ['pre- / post-', 'before / after', 'preview, postwar'], ['re-', 'again / back', 'rebuild'], ['sub- / super-', 'under / above', 'submarine, superior'], ['anti-, contra-', 'against', 'antiwar, contradict'], ['bene- / mal-', 'good / bad', 'benefit, malfunction'], ['omni-', 'all', 'omnipresent'], ['circum-', 'around', 'circumference'], ['inter-', 'between', 'international']] },
          { table: [['Root', 'Meaning', 'Example'], ['bio', 'life', 'biology'], ['chron', 'time', 'chronic'], ['dict', 'say', 'predict'], ['cred', 'believe', 'credible'], ['spec / vid / vis', 'look / see', 'inspect, visible'], ['port', 'carry', 'transport'], ['loqu / locu', 'speak', 'eloquent'], ['mort', 'death', 'mortal'], ['ambul', 'walk', 'ambulant'], ['phil / phob', 'love / fear', 'philosophy, phobia'], ['voc / vok', 'call, voice', 'vocal, revoke']] },
          { ex: { q: 'What does incredulous mean?', steps: ['in- = not', 'cred = believe', '-ulous = full of / tending to'], a: 'Not believing; skeptical' } },
          { check: { q: 'Using word parts, malediction most likely means…', c: ['a blessing', 'a curse', 'a long speech', 'an illness'], a: 1, why: 'male = bad + dict = say → "saying bad things" → a curse. (The opposite, benediction, is a blessing.)' } },
        ],
      },
    ],
  },

  {
    id: 'synonyms-antonyms',
    title: 'Synonyms & Antonyms Strategy',
    icon: 'ArrowLeftRight',
    minutes: 8,
    summary: 'A 4-step routine and a list of commonly tested words.',
    practice: ['synonyms', 'antonyms', 'kasingkahulugan', 'kasalungat'],
    parts: [
      {
        h: 'The 4-step routine',
        b: [
          `1. **Define it yourself first**, before reading the choices, so they don't confuse you.
2. **Use it in a sentence** if you only "sort of" know it.
3. **Check the charge**: is the word positive (+) or negative (−)? Cross out choices with the wrong charge.
4. **Match the part of speech**: an adjective's synonym is an adjective.`,
          { trap: `• **Related ≠ same.** Frugal (thrifty) is related to "poor", but not the same thing.
• **Antonym questions often include a synonym** as bait. If a choice means the SAME thing, it's a trap.` },
          { check: { q: 'Synonym of CANDID:', c: ['sweet', 'careful', 'frank', 'shy'], a: 2, why: 'Candid = honest and direct, like a "candid photo" (not posed) → frank.' } },
          { check: { q: 'Antonym of OBSOLETE:', c: ['ancient', 'modern', 'useless', 'broken'], a: 1, why: 'Obsolete = out of date. "Ancient" and "useless" are close to the same meaning (traps); the opposite is modern.' } },
        ],
      },
      {
        h: 'High-frequency exam words',
        b: [
          `These come up again and again in reviewers. Cover the meaning column and quiz yourself.`,
          { table: [['Word', 'Meaning', 'Opposite'], ['adamant', 'firm, unyielding', 'flexible'], ['aloof', 'distant, cold', 'friendly'], ['ameliorate', 'improve', 'worsen'], ['austere', 'plain, strict', 'lavish'], ['benign', 'harmless, kind', 'harmful'], ['diligent', 'hardworking', 'lazy'], ['ephemeral', 'short-lived', 'permanent'], ['frugal', 'thrifty', 'wasteful'], ['impeccable', 'flawless', 'faulty'], ['lethargic', 'sluggish', 'energetic'], ['meticulous', 'very careful', 'careless'], ['mitigate', 'lessen', 'worsen'], ['obstinate', 'stubborn', 'yielding'], ['pragmatic', 'practical', 'idealistic'], ['prudent', 'wise, cautious', 'reckless'], ['reticent', 'reserved, quiet', 'talkative'], ['tenacious', 'persistent', 'weak-willed'], ['ubiquitous', 'everywhere', 'rare'], ['zealous', 'passionate', 'indifferent']] },
          { check: { q: 'Antonym of EPHEMERAL:', c: ['brief', 'permanent', 'beautiful', 'fragile'], a: 1, why: 'Ephemeral = lasting a very short time. "Brief" is a synonym trap; the opposite is permanent.' } },
          { check: { q: 'Synonym of PRUDENT:', c: ['proud', 'careful', 'rude', 'quick'], a: 1, why: 'Prudent = acting with care and good judgment. Don\'t be fooled by the sound-alike "proud".' } },
        ],
      },
    ],
  },

  {
    id: 'analogies',
    title: 'Word Analogies',
    icon: 'Link2',
    minutes: 9,
    summary: 'Build a "bridge sentence" and test it on every choice.',
    practice: ['analogy1', 'analogy2'],
    parts: [
      {
        h: 'The bridge sentence',
        b: [
          `Read A : B :: C : D as "A is to B as C is to D". Make a short sentence linking A and B, then find the pair that fits the **same sentence**.`,
          { ex: { q: 'BIRD : FLOCK :: fish : ?', steps: ['Bridge: "A group of birds is called a flock."', 'Apply it: "A group of fish is called a ___."'], a: 'school' } },
          { table: [['Relationship', 'Example'], ['Synonym', 'happy : glad'], ['Antonym', 'hot : cold'], ['Part → whole', 'petal : flower'], ['Worker → tool', 'carpenter : hammer'], ['Worker → product', 'baker : bread'], ['Worker → workplace', 'teacher : school'], ['Cause → effect', 'fire : smoke'], ['Object → function', 'knife : cut'], ['Type → category', 'rose : flower'], ['Degree (less → more)', 'warm : hot'], ['Young → adult', 'puppy : dog'], ['Symbol → idea', 'dove : peace']] },
          { check: { q: 'PEN : WRITE :: knife : ?', c: ['sharp', 'cut', 'kitchen', 'fork'], a: 1, why: 'Bridge: "A pen is used to write." → "A knife is used to cut." (function)' } },
        ],
      },
      {
        h: 'Making the bridge precise',
        b: [
          { trap: `**Order matters.** If the pair is part : whole, the answer must also be part : whole, not whole : part.
TOE : FOOT :: finger : hand ✔. But hand : finger ✘ (reversed).` },
          { tip: `If two choices fit, your bridge is too vague. Make it more specific.
"A doctor works in a hospital" fits teacher : school. "A doctor TREATS patients" would point to a different pair. Pick the bridge that leaves only one answer.` },
          { check: { q: 'DOCTOR : HOSPITAL ::', c: ['student : book', 'teacher : school', 'patient : medicine', 'lawyer : judge'], a: 1, why: 'Bridge: "A doctor works in a hospital." Only "a teacher works in a school" fits.' } },
          { check: { q: 'WARM : HOT ::', c: ['hot : cold', 'summer : winter', 'chilly : freezing', 'fire : ice'], a: 2, why: 'Degree: hot is a stronger warm. Freezing is a stronger chilly. The other pairs are opposites.' } },
        ],
      },
    ],
  },

  {
    id: 'subject-verb',
    title: 'Grammar: Subject–Verb Agreement',
    icon: 'Handshake',
    minutes: 10,
    summary: 'The #1 tested grammar rule, and its tricky cases.',
    practice: ['errors', 'usage'],
    parts: [
      {
        h: 'The core rule',
        b: [
          `A singular subject takes a singular verb; a plural subject takes a plural verb.
Careful: in the present tense, the **singular verb ends in -s**: The dog bark**s**. The dogs bark.`,
          { tip: `**Cross out the words between the subject and the verb.** Prepositional phrases ("of the…", "in the…") never contain the subject.
The box ~~of chocolates~~ **is** on the table.
The quality ~~of the mangoes~~ **was** poor.` },
          { trap: `"As well as", "together with", "along with" and "including" do NOT make the subject plural.
The mayor, along with his aides, **is** arriving.` },
          { check: { q: 'The list of applicants ___ posted outside.', c: ['are', 'were', 'is', 'have been'], a: 2, why: 'Cross out "of applicants" → "The list is posted." List is singular.' } },
        ],
      },
      {
        h: 'Tricky subjects',
        b: [
          { table: [['Subject', 'Verb', 'Example'], ['A and B', 'plural', 'Ana and Ben **are** here.'], ['A or / nor B', 'agrees with the NEARER one', 'Neither the manager nor the clerks **are**… / Neither the clerks nor the manager **is**…'], ['each, every, everyone, someone, nobody, either, neither', 'singular', 'Each of the boys **has** a pen.'], ['both, few, many, several', 'plural', 'Many **were** absent.'], ['some, any, none, all, most', 'depends on the noun after "of"', 'Some of the water **is**… / Some of the pens **are**…'], ['Collective noun (team, family, jury) acting as one', 'singular', 'The committee **has** decided.'], ['Amounts of money, time, distance', 'singular', 'Five hundred pesos **is** enough.'], ['The number of…', 'singular', 'The number of cases **is** rising.'], ['A number of…', 'plural', 'A number of cases **are** pending.'], ['news, mathematics, physics, measles', 'singular', 'The news **is** good.']] },
          { tip: `"There is / There are": the subject comes AFTER the verb. There **are** many reasons. There **is** a reason.` },
          { check: { q: 'Each of the employees ___ a laptop.', c: ['have', 'has', 'are having', 'were given'], a: 1, why: '"Each" is singular → has.' } },
          { check: { q: 'Neither the teacher nor the students ___ aware of the change.', c: ['was', 'is', 'were', 'has been'], a: 2, why: 'With "nor", the verb agrees with the nearer subject, "students" (plural) → were.' } },
          { check: { q: 'A number of applicants ___ waiting outside.', c: ['is', 'are', 'was', 'has been'], a: 1, why: '"A number of" = many → plural → are. ("THE number of" would be singular.)' } },
        ],
      },
    ],
  },

  {
    id: 'tenses-pronouns',
    title: 'Grammar: Tenses, Pronouns & Common Errors',
    icon: 'Hourglass',
    minutes: 12,
    summary: 'Pick the right tense from time clues, the right pronoun case, and spot classic errors.',
    practice: ['errors', 'usage'],
    parts: [
      {
        h: 'Let the time words choose the tense',
        b: [
          { table: [['Time clue', 'Tense', 'Example'], ['yesterday, ago, last year, in 2019', 'simple past', 'She **worked** there in 2019.'], ['since, for (still true now)', 'present perfect: has/have + V3', 'She **has worked** there since 2019.'], ['by the time / before + past event', 'past perfect: had + V3', 'The bus **had left** by the time we arrived.'], ['tomorrow, next week', 'future', 'She **will start** next week.'], ['every day, always, usually', 'simple present', 'He **jogs** every morning.']] },
          { tip: `**Conditionals**
• Unreal present: If I **were** you, I **would**… ("were" for all subjects)
• Unreal past: If she **had studied**, she **would have passed**.
Never "If she would have studied…"` },
          { check: { q: 'She ___ in that company since 2019.', c: ['works', 'worked', 'has worked', 'had work'], a: 2, why: '"Since 2019" means it started in the past and is still true → present perfect: has worked.' } },
          { check: { q: 'If I ___ the answer, I would have told you.', c: ['knew', 'had known', 'have known', 'would know'], a: 1, why: '"would have told" → unreal past → if + had + V3: had known.' } },
        ],
      },
      {
        h: 'Pronoun case: I or me? Who or whom?',
        b: [
          { table: [['Subject (does the action)', 'Object (receives it, or after a preposition)'], ['I, he, she, we, they, who', 'me, him, her, us, them, whom']] },
          { tip: `**Drop the other person.** "Ana and (I / me) went." → "I went" ✔.  "Give it to Ana and (I / me)." → "Give it to me" ✔.
**Who vs whom**: answer the question with he/him. "He" → who. "Him" → whom.` },
          { trap: `• "Between you and **me**" (never "and I"): between is a preposition.
• Comparisons: "He is taller than **I** (am)". Finish the sentence in your head.` },
          { check: { q: 'The prize was given to Maria and ___.', c: ['I', 'me', 'myself', 'mine'], a: 1, why: 'Drop Maria: "given to me". After the preposition "to", use the object form.' } },
        ],
      },
      {
        h: 'Classic error checklist',
        b: [
          { table: [['Wrong', 'Right', 'Rule'], ['less people', 'fewer people', 'fewer for things you can count, less for amounts'], ['between the three of them', 'among the three of them', 'between for 2, among for 3+'], ['return back, revert back', 'return, revert', 'redundant: "re-" already means back'], ['the best of the two', 'the better of the two', 'comparative (-er) for 2, superlative (-est) for 3+'], ['She sings good.', 'She sings well.', 'adverb (well) describes a verb'], ['can\'t hardly', 'can hardly', 'no double negatives'], ['its / it\'s mixed up', 'it\'s = it is; its = belongs to it', ''], ['I like reading, to swim and hiking.', 'reading, swimming and hiking', 'parallel structure']] },
          { tip: `**For "Identifying Errors" items**: read the whole sentence first, then test each underlined part against this checklist: agreement → tense → pronoun → preposition → word form → parallelism. If all pass, choose **No error**, which is sometimes the right answer!` },
          { check: { q: 'Which part is wrong? "There are (a) less people (b) in the office today (c) because of (d) the holiday."', c: ['a', 'b', 'c', 'd'], a: 0, why: 'People can be counted → "fewer people".' } },
        ],
      },
    ],
  },

  {
    id: 'prepositions-usage',
    title: 'Correct Usage: Prepositions & Confusing Words',
    icon: 'PenLine',
    minutes: 9,
    summary: 'In, on or at? Affect or effect? The word choices exams love to test.',
    practice: ['usage', 'errors'],
    parts: [
      {
        h: 'In, on, at',
        b: [
          `Think of it as going from big to small: **IN** (largest), **ON** (medium), **AT** (exact point).`,
          { table: [['', 'Time', 'Place'], ['IN', 'months, years, seasons, long periods: in June, in 2025, in the morning', 'cities, countries, enclosed spaces: in Cebu, in the box'], ['ON', 'days and dates: on Monday, on May 1', 'surfaces, streets: on the table, on Rizal Avenue'], ['AT', 'exact times: at 5 PM, at noon, at night', 'specific points and addresses: at the door, at 12 Mabini St.']] },
          { table: [['Fixed pairs (memorize)', ''], ['interested in', 'good at'], ['afraid of', 'capable of'], ['depend on / rely on', 'insist on'], ['responsible for', 'apply for (a job) / to (a company)'], ['angry with (a person) / at (a thing)', 'agree with (a person) / to (a plan)'], ['different from', 'comply with'], ['prefer A to B', 'consist of']] },
          { check: { q: 'She is very good ___ mathematics.', c: ['in', 'at', 'on', 'with'], a: 1, why: 'The fixed pair is "good at".' } },
          { check: { q: 'The seminar starts ___ Monday ___ 9 AM.', c: ['in / on', 'on / at', 'at / in', 'on / in'], a: 1, why: 'Days → on. Exact times → at.' } },
        ],
      },
      {
        h: 'Commonly confused words',
        b: [
          { table: [['Word', 'Meaning', 'Example'], ['affect (verb)', 'to influence', 'The rain affected traffic.'], ['effect (noun)', 'a result', 'The effect was heavy traffic.'], ['accept / except', 'receive / excluding', 'All except Ana accepted.'], ['advice / advise', 'noun / verb', 'I advise you to take my advice.'], ['principal / principle', 'main, head of school / a rule or belief', 'The principal explained the principle.'], ['stationary / stationery', 'not moving / paper and pens', 'stationAry = stAnding still'], ['complement / compliment', 'completes / praise', 'The tie complements the suit.'], ['lose / loose', 'misplace / not tight', 'Don\'t lose your loose ring.'], ['than / then', 'comparison / time', 'Bigger than; then we left.'], ['rise / raise', 'goes up by itself / lifts something', 'Prices rise. They raise prices.'], ['lie / lay', 'recline / put something down', 'Lie down. Lay the book down.']] },
          { tip: `Affect vs effect memory trick: **A**ffect is the **A**ction (verb); **E**ffect is the **E**nd result (noun).` },
          { check: { q: 'The new law will ___ thousands of workers.', c: ['effect', 'affect', 'effects', 'affection'], a: 1, why: 'A verb ("will ___") meaning "influence" → affect.' } },
          { check: { q: 'The office ran out of ___ , so we could not print the letters.', c: ['stationary', 'stationery', 'stationed', 'station'], a: 1, why: 'Paper and office supplies = stationEry (E for envelopes).' } },
        ],
      },
    ],
  },

  {
    id: 'paragraph-organization',
    title: 'Paragraph Organization',
    icon: 'ListOrdered',
    minutes: 8,
    summary: 'Put jumbled sentences in order using openers, pronouns and transitions.',
    practice: ['paragraph', 'pagtatalata'],
    parts: [
      {
        h: 'Find the opener, then follow the links',
        b: [
          `1. **The first sentence** introduces the topic. It can stand alone and makes sense without anything before it.
2. A sentence **cannot** be first if it starts with a pronoun (He, It, This, They) or a linking word (However, Therefore, As a result, Also).
3. **Follow the links**: pronouns point back to a noun; transitions show order (first, then, finally) or cause and effect (because, so, as a result).
4. **Use the choices.** Once you know the opener, cross out every choice that starts differently.`,
          { ex: { q: 'Arrange: (A) As a result, many farmers lost their harvest. (B) Last year, a strong typhoon hit the province. (C) The government then provided seeds and loans to help them recover. (D) Its winds and floods destroyed thousands of hectares of rice fields.', steps: ['A starts with "As a result" and D starts with "Its", so neither can be first. B introduces the event → B first.', '"Its" in D refers to the typhoon → B, D.', 'Destroyed fields → "as a result" farmers lost harvest → A.', '"Then" the government helped "them" (the farmers) → C last.'], a: 'B – D – A – C' } },
          { check: { q: 'Which sentence is most likely the FIRST in a paragraph?', c: ['However, not everyone agreed with the plan.', 'This led to a long debate in the council.', 'The city council proposed a ban on plastic bags.', 'They finally approved it after three months.'], a: 2, why: 'It introduces the topic and has no pronoun or connector pointing back. The others start with However, This or They.' } },
        ],
      },
      {
        h: 'Common paragraph patterns',
        b: [
          { table: [['Pattern', 'Order', 'Clues'], ['Chronological', 'first → next → last', 'dates, first, then, later, finally'], ['General → specific', 'big idea → examples', 'for example, such as, in particular'], ['Cause → effect', 'reason → result', 'because, so, as a result, therefore'], ['Problem → solution', 'issue → fix', 'to solve this, one way, the answer'], ['Contrast', 'one side → the other', 'however, on the other hand, but']] },
          { tip: `Look for **pairs that must stay together**, like a sentence that introduces "two reasons" followed by the sentence starting "The first…". Fixing one pair often eliminates most choices.` },
          { check: { q: '(A) First, mix the flour and sugar. (B) Making pancakes is easy. (C) Finally, cook the batter on a hot pan. (D) Then, add eggs and milk.', c: ['B-A-C-D', 'A-D-C-B', 'B-A-D-C', 'B-D-A-C'], a: 2, why: 'B introduces the topic, then the sequence words: First (A) → Then (D) → Finally (C).' } },
        ],
      },
    ],
  },

  {
    id: 'reading-comprehension',
    title: 'Reading Comprehension',
    icon: 'BookOpen',
    minutes: 10,
    summary: 'Know the question types and the traps in the wrong choices.',
    practice: ['reading', 'binasa'],
    parts: [
      {
        h: 'The question types',
        b: [
          { table: [['Type', 'Looks like', 'How to answer'], ['Main idea / title', '"mainly about", "best title"', 'Covers the WHOLE passage, not too narrow or too broad'], ['Detail', '"according to the passage"', 'Find the keyword, re-read that sentence'], ['Inference', '"implies", "suggests", "can be concluded"', 'Not stated, but must be strongly supported'], ['Vocabulary in context', '"the word X means"', 'Replace the word with each choice; read the sentence'], ['Tone / purpose', '"the author\'s attitude"', 'Look at word choice: positive, negative, neutral'], ['NOT / EXCEPT', '"which is NOT true"', 'Check every choice; three are true']] },
          { tip: `**Read the questions first**, then the passage. You'll know what to look for and won't need to re-read everything.` },
          { trap: `• **Extreme words** (always, never, all, only, completely) are usually wrong.
• **True but not in the passage**: answer only from the text, not from your own knowledge.
• **Half right**: one part of the choice matches, the other doesn't. The whole choice must be true.` },
        ],
      },
      {
        h: 'Practice passage',
        b: [
          { passage: `Mangroves are often called the "rainforests of the sea." Their tangled roots shelter young fish, crabs and shrimp, and they protect coastal villages by weakening storm waves before these reach the shore. Yet many mangrove forests have been cut down to make way for fishponds and coastal development. Planting mangroves is now part of many communities' disaster-preparedness plans.` },
          { check: { q: 'What is the passage mainly about?', c: ['How fishponds are built', 'The value of mangroves and the threats they face', 'Why typhoons are getting stronger', 'The life cycle of crabs'], a: 1, why: 'The passage covers what mangroves do (shelter, protection) and that they are being cleared. The other choices are too narrow or not discussed.' } },
          { check: { q: 'It can be inferred from the passage that…', c: ['all fishponds should be banned', 'mangroves are found only in the Philippines', 'clearing mangroves can leave coastal villages more exposed to storms', 'mangroves grow faster than rainforests'], a: 2, why: 'Mangroves weaken storm waves, so losing them means less protection. (a) is extreme; (b) and (d) are never mentioned.' } },
          { check: { q: 'Why are mangroves called "rainforests of the sea"?', c: ['They grow in rainy places', 'They shelter many kinds of sea life', 'They are very tall', 'They produce rain'], a: 1, why: 'A detail question. The very next sentence explains it: their roots shelter young fish, crabs and shrimp, like a rainforest full of life.' } },
        ],
      },
    ],
  },

  {
    id: 'wastong-gamit',
    title: 'Wastong Gamit ng Salita (Filipino)',
    icon: 'SpellCheck',
    minutes: 12,
    summary: 'Nang o ng? May o mayroon? Din o rin? -in o -an? Ang mga madalas lumabas sa exam.',
    practice: ['wastonggamit', 'pagkilala'],
    parts: [
      {
        h: 'NG vs NANG',
        b: [
          `**NG**: bago ang pangngalan (noun). Sumasagot sa "ano?" o "kanino?"
• Kumain ng **mangga**. • Aklat ng **bata**. • Pinatay ng **mga Hapones**.

**NANG**: gamitin kapag:
1. Kahulugan ay "**noong**" (when): **Nang** dumating siya, umalis kami.
2. Kahulugan ay "**upang / para**" (so that): Mag-aral ka **nang** pumasa ka.
3. Naglalarawan ng **paraan** (sumasagot sa "paano?"), bago ang pang-abay/pang-uri: Tumakbo **nang mabilis**.
4. Sa pagitan ng **inuulit na pandiwa**: Tawa **nang** tawa, takbo **nang** takbo.`,
          { tip: `**Pagsubok (test):** Palitan ng "noong", "upang", o itanong ang "paano?". Kung tama ang dating, **nang** ang gamitin. Kung ang kasunod ay pangngalan (bagay, tao), **ng**.
English hint: ng ≈ "of / a"; nang ≈ "when / so that / -ly".` },
          { check: { q: 'Tumakbo ___ mabilis ang bata.', c: ['ng', 'nang', 'noong', 'na'], a: 1, why: '"Mabilis" ay naglalarawan kung PAANO tumakbo → nang.' } },
          { check: { q: 'Nagulat ang mga tao ___ mabalitaan ang kaguluhan.', c: ['ng', 'nang', 'kung', 'datapwat'], a: 1, why: 'Mapapalitan ng "noong" (noong mabalitaan) → nang.' } },
          { check: { q: 'Bumili si Ana ___ bagong sapatos.', c: ['ng', 'nang', 'noong', 'kay'], a: 0, why: 'Kasunod ay pangngalan (sapatos) → ng.' } },
        ],
      },
      {
        h: 'MAY vs MAYROON',
        b: [
          `**MAY**: sinusundan agad ng pangngalan, pandiwa, pang-uri, o panghalip paari.
• **May** pera ako. • **May** sasabihin ako. • **May** magandang balita.

**MAYROON**: sinusundan ng **kataga** (ba, pa, din, nga, kaya) o **panghalip panao** (siya, ako, kami, sila), o kapag sagot na mag-isa.
• **Mayroon** ba kayong tanong? • **Mayroon** siyang bagong kotse. • "May tanong ka?" "**Mayroon**."`,
          { check: { q: '___ bang suliranin na hindi kayang lutasin?', c: ['May', 'Mayroon', 'Sino', 'Anong'], a: 1, why: 'Sinusundan ng katagang "bang" → Mayroon.' } },
          { check: { q: '___ patimpalak sa Balagtasan na gaganapin sa plasa.', c: ['May', 'Mayroon', 'Anong', 'Bakit'], a: 0, why: 'Sinusundan agad ng pangngalan (patimpalak) → May.' } },
        ],
      },
      {
        h: 'DIN/RIN, DAW/RAW, DITO/RITO',
        b: [
          `Tingnan ang **huling titik ng salitang nauuna**:
• Nagtatapos sa **katinig** (consonant) → **D**: masipag **din**, malakas **daw**
• Nagtatapos sa **patinig** (a, e, i, o, u) o **w / y** → **R**: masaya **rin**, siya **raw**, ikaw **rin**`,
          { check: { q: 'Masipag ___ si Liza.', c: ['rin', 'din', 'raw', 'dito'], a: 1, why: '"Masipag" ends in the consonant g → din.' } },
          { check: { q: 'Uuwi ___ siya bukas.', c: ['daw', 'raw', 'din', 'doon'], a: 1, why: '"Uuwi" ends in the vowel i → raw.' } },
        ],
      },
      {
        h: '-IN vs -AN, at SA / KAY / KINA',
        b: [
          `**-IN**: ang bagay mismo ang tinatanggap ng kilos.
**-AN**: ang tao o lugar na pinupuntahan, binibigyan, o kinukunan.`,
          { table: [['-IN (the thing itself)', '-AN (the person / place)'], ['**Kunin** ang aklat (take the book)', '**Kunan** ng larawan ang bata (take a picture of)'], ['**Abutin** ang pangarap (reach the dream)', '**Abutan** ng tulong ang kapwa (hand help to)'], ['**Walisin** ang kalat (sweep the dirt)', '**Walisan** ang sahig (sweep the floor)'], ['**Pahirin** ang luha (wipe away tears)', '**Pahiran** ng mantikilya ang tinapay (spread butter on)'], ['**Subukin** ang bagong gamot (test it)', '**Subukan** ang kilos ng kaaway (spy on)']] },
          { table: [['Ginagamit sa', 'Isa', 'Marami'], ['Karaniwang pangngalan (common noun)', 'sa / ng', 'sa mga / ng mga'], ['Pangalan ng tao', 'kay / ni', 'kina / nina']] },
          { tip: `• Ayon **sa** batas · Ayon **kay** Rizal · Ayon **kina** G. at Gng. Reyes
• **KUNG** = if (hindi tiyak): Kung uulan bukas, hindi tayo aalis.
• **KAPAG** = when/whenever (tiyak, nakagawian): Kapag umuulan, bumabaha.` },
          { check: { q: '___ natin ang ating kapwang nangangailangan ng tulong.', c: ['Abutan', 'Kunin', 'Abutin', 'Kunan'], a: 0, why: 'Ang "kapwa" ay TAO na binibigyan ng tulong → -an: Abutan.' } },
          { check: { q: '___ G. at Gng. Reyes, matagal na nilang pinag-iipunan ito.', c: ['Ayon sa', 'Ayon kay', 'Ayon kina', 'Ayon ni'], a: 2, why: 'Dalawang tao (pangalan) → kina.' } },
        ],
      },
    ],
  },

  {
    id: 'sawikain',
    title: 'Mga Sawikain at Kawikaan',
    icon: 'MessageSquareQuote',
    minutes: 8,
    summary: 'Idioms are not literal. Picture the image, then find the hidden meaning.',
    practice: ['kawikaan'],
    parts: [
      {
        h: 'Paano unawain ang sawikain',
        b: [
          `Ang **sawikain** (idyoma) ay pahayag na hindi literal ang kahulugan. Strategy:
1. **I-picture ang larawan.** "Butas ang bulsa": a pocket with a hole, so money falls out → walang pera.
2. **Basahin ang buong pangungusap.** Madalas may clue sa dahilan o resulta.
3. **Tanggalin ang literal na sagot.** Kung ang pagpipilian ay tungkol sa totoong bulsa o pantalon, iyon ay patibong (trap).`,
          { table: [['Sawikain', 'Kahulugan'], ['balat-sibuyas', 'maramdamin, madaling masaktan'], ['bukas-palad', 'matulungin, mapagbigay'], ['butas ang bulsa', 'walang pera'], ['bahag ang buntot', 'duwag'], ['kapit-tuko', 'mahigpit kumapit (sa posisyon o tao)'], ['ilaw ng tahanan', 'ina'], ['haligi ng tahanan', 'ama'], ['itaga sa bato', 'tandaan / tiyak na pangako'], ['mababaw ang luha', 'iyakin'], ['makapal ang mukha', 'walang hiya'], ['nagbibilang ng poste', 'walang trabaho'], ['tulog-mantika', 'mahimbing matulog'], ['kumukulo ang dugo', 'galit na galit'], ['nagtataingang-kawali', 'nagbibingi-bingihan'], ['naniningalang-pugad', 'nanliligaw'], ['maanghang ang dila', 'masakit magsalita'], ['di-maliparang uwak', 'napakalawak'], ['pantay ang paa', 'patay na']] },
          { check: { q: 'Hindi nakasama si Ana sa sine dahil butas ang kanyang bulsa.', c: ['sira ang pantalon', 'walang pera', 'nagtitipid', 'walang panahon'], a: 1, why: 'A pocket with a hole can\'t hold money → walang pera. "Sira ang pantalon" is the literal trap.' } },
          { check: { q: 'Huwag mo siyang biruin; balat-sibuyas siya.', c: ['maputi', 'maramdamin', 'mabaho', 'matapang'], a: 1, why: 'Onion skin is very thin, easily torn → madaling masaktan ang damdamin.' } },
        ],
      },
      {
        h: 'Mga kawikaan (salawikain)',
        b: [
          `Ang **kawikaan / salawikain** ay maikling pahayag na nagtuturo ng aral.`,
          { table: [['Kawikaan', 'Aral'], ['Kapag may tiyaga, may nilaga.', 'Perseverance pays off.'], ['Ang hindi lumingon sa pinanggalingan ay hindi makararating sa paroroonan.', 'Never forget your roots.'], ['Kung may isinuksok, may madudukot.', 'Save for the future.'], ['Nasa Diyos ang awa, nasa tao ang gawa.', 'Pray, but also work.'], ['Ang lumalakad nang matulin, kung matinik ay malalim.', 'Haste leads to bigger mistakes.'], ['Walang matimtimang birhen sa matiyagang manalangin.', 'Persistence wins anyone over.']] },
          { check: { q: '"Kapag may tiyaga, may nilaga" ay nangangahulugang…', c: ['Masarap ang nilagang baka.', 'May gantimpala ang pagsisikap.', 'Huwag magluto nang madalian.', 'Magtipid sa pagkain.'], a: 1, why: 'Nilaga stands for the reward; tiyaga (patience and perseverance) earns it.' } },
        ],
      },
    ],
  },

  {
    id: 'alphabetizing',
    title: 'Clerical: Alphabetical Filing',
    icon: 'ArrowDownAZ',
    minutes: 6,
    summary: 'The filing rules that decide close calls, and a 2-step speed method.',
    practice: ['alpha'],
    parts: [
      {
        h: 'Filing rules',
        b: [
          { table: [['Rule', 'Example'], ['Compare word by word, letter by letter', 'Santos, Ana → Santos, Anita'], ['"Nothing comes before something"', 'Ana before Anabel; Olive before Oliver'], ['People: surname first, then given name', 'Abad, Jason before Abad, Joseph'], ['Numbers come before letters', '3M Company before ABC Corp'], ['Ignore punctuation', 'O\'Brien files as OBrien']] },
          { tip: `**Speed method**: (1) Find which item comes FIRST. (2) Cross out every choice that doesn't start with it. Usually only 1 or 2 remain, so compare just those.` },
          { check: { q: 'Which comes first alphabetically?', c: ['Reyes, Maria', 'Reyes, Mario', 'Reyes, Mar', 'Reyes, Marian'], a: 2, why: 'All start "Mar". "Mar" has nothing after it, and nothing comes before something, so Mar comes first.' } },
          { check: { q: 'Which name is filed FIRST?', c: ['Santos, Ana', 'Santiago, Ben', 'Sanchez, Carlo', 'Santos, Abel'], a: 2, why: 'Compare letter by letter: S-A-N then C (Sanchez) vs T (Santiago, Santos). C comes before T, so Sanchez is first.' } },
        ],
      },
    ],
  },
]
