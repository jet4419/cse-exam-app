# Pasado Ka! — CSE Reviewer (Vue 3)

An engaging reviewer for the Philippine Civil Service Exam (Professional & Sub-Professional),
built from `Civil-Service-Exam-Reviewer-for-Professional-and-Sub-Professional-Levels-v2.pdf`.

- **716 questions in 21 categories** (Numerical, Verbal–English, Verbal–Filipino, General Information, Analytical)
- An **explanation + speed technique** for every question; a study-guide cheat sheet for every category
- **Learn mode**: 27 step-by-step lessons (Numerical, Verbal, Analytical) with worked examples,
  shortcuts, common traps and quick checks, linked to the matching practice categories
- **Unlimited Math Drills**: 14 question generators (percent, interest, ratio, work, age, series…) that make
  fresh numbers every time, each with a step-by-step solution and shortcut
- **Extra practice sets** written for the Professional level (`src/data/extra/`): Data Interpretation,
  Logical Reasoning, and Peace, Human Rights, Environment & Ethics (60 questions)
- **Number Series Drill**: 96 problems from `exam-source/Number Series - 98 Problems With Solutions.pdf`,
  each re-solved with a written rule and technique (`src/data/extra/numseries.js`)
- **Answer-key corrections**: where the source key is wrong, the app uses the correct answer and says why
- Practice mode (instant feedback, combos, XP, 50/50 & hint lifelines), **timed mock exams**
  (Quick / Professional / Sub-Professional), **Lightning Round**, mistake review, bookmarks
- Levels, daily streaks, daily goal, badges, sounds, confetti, dark mode. Progress is saved in `localStorage`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Editing lessons

Lessons live in `src/data/learn/` (`numerical.js`, `verbal.js`, `analytical.js`); the block format is
described at the top of `numerical.js`. After editing, run `node scripts/validate-learn.mjs`.
After changing the drill generators (`src/data/generators.js`), run `node scripts/validate-drills.mjs`.

## Regenerating the question bank (optional)

The bank in `src/data/questions.json` and the figures in `public/img/` were extracted from the PDF
(answers are detected from the PDF's red text). Requires Python 3 with `pymupdf`:

```bash
python scripts/parse.py <the-pdf> raw.json public/img
python scripts/patch.py raw.json src/data/questions.json
node scripts/validate.mjs
```

Explanations, techniques and answer-key overrides live in `src/data/explanations/<category>.js`
(`x` = explanation, `t` = technique, `ans` = corrected answer index, `fix` = reason, `choices` = corrected options).
