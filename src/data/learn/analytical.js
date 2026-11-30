// Analytical Ability lessons. See numerical.js for the block format.

export default [
  {
    id: 'number-series',
    title: 'Number Series',
    icon: 'Binary',
    minutes: 10,
    summary: 'A 4-step checklist that cracks almost every number series.',
    practice: ['inductive', 'numseries'],
    parts: [
      {
        h: 'Step 1: Write the differences',
        b: [
          `Write the gap between each pair of numbers **underneath** them. Most series reveal themselves right away.`,
          { ex: { q: '3, 7, 11, 15, ?', steps: ['Differences: +4, +4, +4.', 'Constant difference → keep adding 4.'], a: '19' } },
          { ex: { q: '1, 2, 4, 7, 11, ?', steps: ['Differences: +1, +2, +3, +4.', 'The differences themselves go up by 1 → next difference is +5.'], a: '16' } },
          { tip: `If the first row of differences isn't constant, take the differences **of the differences**. For 10, 17, 26, 37: differences 7, 9, 11 → those go up by 2 → next is +13 → **50**.` },
          { check: { q: '4, 9, 16, 25, 36, ?', c: ['42', '47', '49', '64'], a: 2, why: 'Differences: 5, 7, 9, 11 → next +13 → 49. (These are also the squares 2², 3², 4²… → 7² = 49.)' } },
        ],
      },
      {
        h: 'Step 2: Fast growth? Try multiplying',
        b: [
          `If the numbers grow very quickly, check for a **ratio** (× or ÷) instead of a difference.`,
          { ex: { q: '2, 6, 18, 54, ?', steps: ['6 ÷ 2 = 3, 18 ÷ 6 = 3, 54 ÷ 18 = 3.', 'Each term is × 3.'], a: '162' } },
          { ex: { q: '1, 3, 7, 15, 31, ?', steps: ['Differences 2, 4, 8, 16 double each time. That hints at × 2.', 'Test: 1 × 2 + 1 = 3, 3 × 2 + 1 = 7, 7 × 2 + 1 = 15 ✔', 'Rule: × 2 + 1.'], a: '63' } },
          { check: { q: '5, 10, 8, 16, 14, ?', c: ['12', '28', '24', '30'], a: 1, why: 'Two operations take turns: × 2, − 2, × 2, − 2 … → 14 × 2 = 28.' } },
        ],
      },
      {
        h: 'Step 3: Two series in one',
        b: [
          `If the numbers go up and down, split them into **odd positions** (1st, 3rd, 5th…) and **even positions** (2nd, 4th…). Often two separate series are interleaved.`,
          { ex: { q: '3, 20, 6, 18, 9, 16, ?', steps: ['Odd positions: 3, 6, 9 → +3.', 'Even positions: 20, 18, 16 → −2.', 'The next term is in an odd position (7th): 9 + 3.'], a: '12' } },
          { check: { q: '7, 10, 9, 12, 11, ?', c: ['13', '14', '10', '15'], a: 1, why: 'Alternating +3, −1: 7 → 10 → 9 → 12 → 11 → 14. (Or split: 7, 9, 11 and 10, 12, ?)' } },
        ],
      },
      {
        h: 'Step 4: Special sequences',
        b: [
          { table: [['Sequence', 'Terms', 'Tell-tale sign'], ['Squares', '1, 4, 9, 16, 25, 36, 49, 64, 81, 100', 'Differences 3, 5, 7, 9 (odd numbers)'], ['Cubes', '1, 8, 27, 64, 125', 'Grows very fast'], ['Primes', '2, 3, 5, 7, 11, 13, 17, 19, 23', 'Irregular gaps, no even numbers after 2'], ['Fibonacci', '1, 1, 2, 3, 5, 8, 13, 21', 'Each term = sum of the two before it'], ['Square + 1', '2, 5, 10, 17, 26', 'Just above the squares']] },
          { check: { q: '2, 3, 5, 8, 13, ?', c: ['18', '21', '20', '26'], a: 1, why: 'Fibonacci: each term is the sum of the previous two → 8 + 13 = 21.' } },
          { tip: `**Order of attack**: differences → ratios → split into two series → special sequences. Check each choice against your rule, and if nothing fits, go back one step.` },
        ],
      },
    ],
  },

  {
    id: 'letter-series',
    title: 'Letter Series',
    icon: 'CaseSensitive',
    minutes: 8,
    summary: 'Turn letters into numbers and letter series become number series.',
    practice: ['inductive'],
    parts: [
      {
        h: 'Letters are numbers in disguise',
        b: [
          `Give each letter its position: A = 1, B = 2 … Z = 26.`,
          { table: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'], ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'], ['N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'], ['14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26']] },
          { tip: `Memorize the anchors **E-J-O-T-Y** = 5, 10, 15, 20, 25. To find any letter, jump to the nearest anchor: R = T − 2 = 18.
**Opposite letters** add up to 27: A↔Z, B↔Y, C↔X, M↔N.` },
          { ex: { q: 'B, E, H, K, ?', steps: ['Convert: 2, 5, 8, 11.', 'Differences: +3 each time → 14.', '14 = N.'], a: 'N' } },
          { check: { q: 'D, H, L, P, ?', c: ['R', 'S', 'T', 'U'], a: 2, why: '4, 8, 12, 16 → +4 → 20 = T (an anchor letter!).' } },
        ],
      },
      {
        h: 'Letter groups and mixed series',
        b: [
          `For groups like AB, DE, GH, track **each position** separately: the first letters (A, D, G) and the second letters (B, E, H).`,
          { ex: { q: 'AZ, BY, CX, ?', steps: ['First letters: A, B, C → D.', 'Second letters: Z, Y, X → W (going backwards).', 'Note each pair are opposites (A↔Z, B↔Y), adding to 27.'], a: 'DW' } },
          { ex: { q: 'A1, C3, E5, ?', steps: ['Letters: A, C, E → skip one → G.', 'Numbers: 1, 3, 5 → 7. The number is just the letter\'s position!'], a: 'G7' } },
          { check: { q: 'AB, DE, GH, ?', c: ['IJ', 'JK', 'HI', 'KL'], a: 1, why: 'First letters A, D, G (+3) → J; second letters B, E, H (+3) → K. So JK.' } },
          { check: { q: 'Z, X, V, T, ?', c: ['S', 'Q', 'R', 'P'], a: 2, why: '26, 24, 22, 20 → −2 → 18 = R.' } },
        ],
      },
    ],
  },

  {
    id: 'abstract-reasoning',
    title: 'Abstract Reasoning (Figure Series)',
    icon: 'Shapes',
    minutes: 8,
    summary: 'Check one feature at a time: count, rotation, position, shading.',
    practice: ['abstract'],
    parts: [
      {
        h: 'The feature checklist',
        b: [
          `Figure series look scary, but each figure changes by a simple rule. Check these features **one at a time**, comparing figure 1 → 2 → 3:`,
          { table: [['Feature', 'What to look for'], ['Count', 'Number of sides, dots, lines or shapes going up or down'], ['Rotation', 'Turning 45° or 90° each step, clockwise or counter-clockwise'], ['Position', 'An element moving around the corners or along the edge'], ['Shading', 'Black/white/striped alternating or moving'], ['Size', 'Growing or shrinking'], ['Add / remove', 'A part appearing or disappearing each step'], ['Alternation', 'Two figures taking turns (1st = 3rd = 5th)']] },
          { tip: `**Predict, then match.** Decide what the next figure must look like BEFORE looking at the choices. Then eliminate any choice that breaks even one rule.` },
        ],
      },
      {
        h: 'Try it',
        b: [
          { ex: { q: '↑  →  ↓  ←  ?', steps: ['Feature: rotation.', 'Each arrow turns 90° clockwise: up → right → down → left.', 'After left, 90° clockwise points up again.'], a: '↑' } },
          { check: { q: '↖  ↑  ↗  →  ?', c: ['↙', '↘', '↓', '←'], a: 1, why: 'Each arrow turns 45° clockwise: ↖ ↑ ↗ → … then ↘.' } },
          { check: { q: 'Triangle, square, pentagon, ?', c: ['circle', 'hexagon', 'octagon', 'triangle'], a: 1, why: 'Count the sides: 3, 4, 5 → 6 = hexagon.' } },
          { check: { q: '●○○  ○●○  ○○●  ?', c: ['●○○', '○○●', '●●○', '○●●'], a: 0, why: 'Position: the black dot moves one step right, then wraps back to the start → ●○○.' } },
        ],
      },
    ],
  },

  {
    id: 'logic',
    title: 'Logical Reasoning: Syllogisms & If-Then',
    icon: 'Network',
    minutes: 9,
    summary: 'Decide what MUST be true, and what only might be.',
    practice: ['logic'],
    parts: [
      {
        h: 'Syllogisms: what must follow',
        b: [
          `A **syllogism** gives you statements (premises) and asks what conclusion **must** be true. Draw circles in your head (or on scratch paper): "All A are B" puts circle A inside circle B.`,
          { table: [['Premises', 'Valid conclusion?'], ['All A are B. All B are C.', '✔ All A are C'], ['All A are B. Some C are A.', '✔ Some C are B'], ['All A are B.', '✘ All B are A (can\'t reverse it!)'], ['Some A are B. Some B are C.', '✘ No conclusion about A and C'], ['No A are B. All C are A.', '✔ No C are B']] },
          { ex: { q: 'All managers are employees. All employees have ID cards. What follows?', steps: ['Managers sit inside Employees, and Employees sit inside ID-card holders.', 'So Managers sit inside ID-card holders.'], a: 'All managers have ID cards.' } },
          { check: { q: 'All managers are employees. Some employees work part-time. Therefore…', c: ['Some managers work part-time.', 'No manager works part-time.', 'All part-timers are managers.', 'No definite conclusion about managers working part-time.'], a: 3, why: 'The part-time employees might or might not include managers. "Some… some…" chains never force a conclusion.' } },
        ],
      },
      {
        h: 'If-then statements',
        b: [
          `"If P, then Q." Only two conclusions are always safe:
✔ P happened → Q happened.
✔ Q did NOT happen → P did NOT happen (the **contrapositive**).`,
          { trap: `These look tempting but are **invalid**:
✘ Q happened → P happened. ("If it rains, the road is wet. The road is wet." Maybe someone washed it!)
✘ P did not happen → Q did not happen.` },
          { check: { q: 'If a person passes the CSE, they receive civil service eligibility. Mark did not receive eligibility. Therefore…', c: ['Mark passed the CSE.', 'Mark did not pass the CSE.', 'Mark did not take the CSE.', 'Nothing can be concluded.'], a: 1, why: 'Q (eligibility) did not happen → P (passing) did not happen. (c) goes too far: he may have taken the exam and failed.' } },
          { check: { q: 'If the generator fails, the office closes early. The office closed early. Therefore…', c: ['The generator failed.', 'The generator did not fail.', 'We cannot be sure why the office closed early.', 'The office will close early tomorrow.'], a: 2, why: 'Q happened (closed early), but something else could have caused it. Reasoning backwards from Q to P is invalid.' } },
        ],
      },
    ],
  },
]
