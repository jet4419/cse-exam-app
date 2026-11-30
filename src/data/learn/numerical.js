// Numerical Ability lessons.
// Block types: 'string' paragraph · { tip } · { trap } · { table: [head, ...rows] }
// { ex: { q, steps: [], a } } worked example · { check: { q, c: [], a: index, why } } quick check
// Inline markup: **bold**, ==highlight==, new lines are kept.

export default [
  {
    id: 'order-of-operations',
    title: 'Order of Operations & Mental Math',
    icon: 'Sigma',
    minutes: 8,
    summary: 'Solve expressions in the right order, then multiply faster than a calculator.',
    practice: ['math'],
    parts: [
      {
        h: 'GEMDAS: the order you MUST follow',
        b: [
          `When an expression has several operations, always solve them in this order:
**G**rouping symbols ( ) [ ] → **E**xponents → **M**ultiplication / **D**ivision → **A**ddition / **S**ubtraction`,
          { table: [['Step', 'What', 'Example'], ['1', 'Grouping ( )', '(3 + 2) × 4 = 5 × 4'], ['2', 'Exponents', '2³ = 8'], ['3', '× and ÷, left to right', '24 ÷ 4 × 2 = 6 × 2 = 12'], ['4', '+ and −, left to right', '10 − 4 + 3 = 6 + 3 = 9']] },
          { trap: `M does NOT always come before D. Multiplication and division are a team: do whichever comes first from left to right. Same for addition and subtraction.
24 ÷ 4 × 2 = **12**, not 3.` },
          { ex: { q: 'Solve: 8 + 2 × 5 − 6 ÷ 3', steps: ['No grouping or exponents. Do × and ÷ first: 2 × 5 = 10 and 6 ÷ 3 = 2.', 'The expression becomes 8 + 10 − 2.', 'Now left to right: 8 + 10 = 18, then 18 − 2 = 16.'], a: '16' } },
          { check: { q: 'What is 10 − 4 ÷ 2 + 3?', c: ['6', '11', '9', '5'], a: 1, why: 'Divide first: 4 ÷ 2 = 2. Then left to right: 10 − 2 + 3 = 11. (Getting 6 means you did 10 − 4 first.)' } },
        ],
      },
      {
        h: 'Mental math shortcuts',
        b: [
          `The exam has no calculator, so these tricks save minutes:`,
          { table: [['Multiply by', 'Shortcut', 'Example'], ['× 5', '× 10, then ÷ 2', '48 × 5 = 480 ÷ 2 = 240'], ['× 25', '× 100, then ÷ 4', '36 × 25 = 3 600 ÷ 4 = 900'], ['× 125', '× 1 000, then ÷ 8', '24 × 125 = 24 000 ÷ 8 = 3 000'], ['× 9', '× 10, minus the number', '47 × 9 = 470 − 47 = 423'], ['× 11', 'Split the digits, put their sum in the middle', '43 × 11 = 4 (4+3) 3 = 473'], ['× 99', '× 100, minus the number', '23 × 99 = 2 300 − 23 = 2 277']] },
          { tip: `×11 with a carry: 78 × 11 → 7 (7+8) 8 = 7 (15) 8. Carry the 1 into the 7 → **858**.` },
          { tip: `Squaring a number ending in 5: take the front digit, multiply by the next number, then attach 25.
35² → 3 × 4 = 12 → **1 225**.  65² → 6 × 7 = 42 → **4 225**.` },
          { check: { q: 'What is 64 × 25?', c: ['1 500', '1 620', '1 600', '1 250'], a: 2, why: '64 × 100 = 6 400, then ÷ 4 = 1 600.' } },
          { check: { q: 'What is 56 × 11?', c: ['616', '561', '506', '660'], a: 0, why: '5 (5+6) 6 = 5 (11) 6 → carry the 1 → 616.' } },
        ],
      },
      {
        h: 'Rounding & estimating to eliminate choices',
        b: [
          `To round, underline the place you're rounding to, then look at **one digit to the right**:
• 5 or more → round up
• 4 or less → keep it, and turn everything after into zeros`,
          { ex: { q: 'Round 4 651 to the nearest hundred.', steps: ['The hundreds digit is 6 (4 ==6==51).', 'The digit to its right is 5 → round up.', '6 becomes 7, the rest become zeros.'], a: '4 700' } },
          { tip: `Estimate before you compute. If the choices are far apart, a rough answer is enough.
Example: 398 × 21 ≈ 400 × 20 = 8 000. If only one choice is near 8 000, you're done.` },
          { check: { q: 'Which is the best estimate of 612 + 289 + 403?', c: ['1 100', '1 300', '1 500', '1 700'], a: 1, why: '600 + 300 + 400 = 1 300. (Exact: 1 304.)' } },
        ],
      },
    ],
  },

  {
    id: 'divisibility-primes',
    title: 'Divisibility, Primes, GCF & LCM',
    icon: 'Hash',
    minutes: 10,
    summary: 'Know instantly what divides a number, spot primes, and solve "equal groups" and "meet again" problems.',
    practice: ['math'],
    parts: [
      {
        h: 'Divisibility rules',
        b: [
          `A number is **divisible** by another if dividing leaves no remainder. These rules let you check without dividing:`,
          { table: [['By', 'Rule', 'Example'], ['2', 'Last digit is even (0, 2, 4, 6, 8)', '358 ✔'], ['3', 'Sum of digits is divisible by 3', '471 → 4+7+1 = 12 ✔'], ['4', 'Last two digits divisible by 4', '7 316 → 16 ✔'], ['5', 'Ends in 0 or 5', '895 ✔'], ['6', 'Divisible by 2 AND by 3', '312 → even, 3+1+2 = 6 ✔'], ['8', 'Last three digits divisible by 8', '5 888 → 888 ÷ 8 = 111 ✔'], ['9', 'Sum of digits is divisible by 9', '738 → 18 ✔'], ['10', 'Ends in 0', '1 250 ✔'], ['11', 'Alternating sum (+ − + −) is 0 or divisible by 11', '2 728 → 2−7+2−8 = −11 ✔']] },
          { tip: `Why the digit sum works for 3 and 9: 10 = 9 + 1, 100 = 99 + 1, and so on. The 9s and 99s are always divisible by 3 and 9, so only the leftover (the digit sum) decides.
Divisible by 9 → always divisible by 3 too (9 = 3 × 3), but not the other way around: 12 is divisible by 3, not by 9.` },
          { check: { q: 'Which number is divisible by 9?', c: ['3 421', '5 602', '7 214', '4 518'], a: 3, why: '4 + 5 + 1 + 8 = 18, which is divisible by 9. The others sum to 10, 13 and 14.' } },
        ],
      },
      {
        h: 'Prime numbers',
        b: [
          `A **prime number** is a whole number greater than 1 whose only factors are **1 and itself**.
• 7 is prime (only 1 × 7)
• 6 is not (2 × 3 also makes 6). Non-primes above 1 are called **composite**.`,
          `Primes up to 50 (memorize these):
==2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47==`,
          { trap: `• **1 is NOT prime** (it has only one factor).
• **2 is the only even prime.** Many "cannot" questions hinge on this.
• Odd doesn't mean prime: 9, 15, 21, 27, 33, 39, 49, 51, 57 and 91 are all composite.` },
          { ex: { q: 'Is 91 prime?', steps: ['Try the small primes in order. You can stop once prime × prime is bigger than 91 (10 × 10 = 100, so check primes up to 7).', 'By 2? No, 91 is odd. By 3? 9 + 1 = 10, not a multiple of 3. By 5? Doesn\'t end in 0 or 5.', 'By 7? 7 × 13 = 91. Yes!'], a: '91 is NOT prime (7 × 13).' } },
          { check: { q: 'Which of these is a prime number?', c: ['51', '57', '59', '91'], a: 2, why: '51 = 3 × 17, 57 = 3 × 19, 91 = 7 × 13. Only 59 has no factor among 2, 3, 5, 7.' } },
        ],
      },
      {
        h: 'GCF and LCM',
        b: [
          `**GCF (Greatest Common Factor)**: the biggest number that divides both. Use it for "cut into the **largest** equal pieces" or "biggest equal groups".
**LCM (Least Common Multiple)**: the smallest number both divide into. Use it for "when will they happen **together again**".`,
          { ex: { q: 'Find the GCF and LCM of 12 and 18.', steps: ['Break into primes: 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3.', 'GCF = what they share: one 2 and one 3 → 2 × 3 = 6.', 'LCM = everything needed to build both: two 2s and two 3s → 2 × 2 × 3 × 3 = 36.', 'Check: GCF × LCM = 6 × 36 = 216 = 12 × 18 ✔ (this always works for two numbers).'], a: 'GCF = 6, LCM = 36' } },
          { ex: { q: 'Two bells ring every 12 and 18 minutes. They ring together at 8:00 AM. When do they next ring together?', steps: ['"Together again" → LCM.', 'LCM of 12 and 18 = 36 minutes.', '8:00 + 36 minutes.'], a: '8:36 AM' } },
          { tip: `Quick LCM: list multiples of the bigger number until the smaller one divides it. 18, 36 → 36 ÷ 12 = 3 ✔ → LCM = 36.` },
          { check: { q: 'Ribbons of 24 m and 36 m are cut into pieces of equal length, as long as possible, with nothing left over. How long is each piece?', c: ['6 m', '12 m', '72 m', '8 m'], a: 1, why: '"Largest equal pieces" → GCF of 24 and 36 = 12.' } },
        ],
      },
    ],
  },

  {
    id: 'fractions-decimals',
    title: 'Fractions, Decimals & Percents',
    icon: 'ChartPie',
    minutes: 10,
    summary: 'Switch between the three forms in a second and compute with fractions confidently.',
    practice: ['math'],
    parts: [
      {
        h: 'Three ways to write the same amount',
        b: [
          `½ = 0.5 = 50%. They're the same amount written differently.
• Fraction → decimal: divide top by bottom (3 ÷ 4 = 0.75)
• Decimal → percent: move the point 2 places right (0.75 → 75%)
• Percent → decimal: move the point 2 places left (8% → 0.08)`,
          { table: [['Fraction', 'Decimal', 'Percent'], ['1/2', '0.5', '50%'], ['1/3', '0.333…', '33⅓%'], ['2/3', '0.666…', '66⅔%'], ['1/4', '0.25', '25%'], ['3/4', '0.75', '75%'], ['1/5', '0.2', '20%'], ['1/6', '0.1666…', '16⅔%'], ['1/8', '0.125', '12½%'], ['3/8', '0.375', '37½%'], ['5/8', '0.625', '62½%'], ['1/10', '0.1', '10%'], ['1/20', '0.05', '5%']] },
          { tip: `Memorize the 1/8 family. It appears in percent problems constantly: 12½% of 640 = 640 ÷ 8 = 80.` },
          { check: { q: 'What is 37½% as a fraction?', c: ['3/7', '3/8', '5/8', '3/5'], a: 1, why: '37½% = 0.375 = 3/8 (three times 12½%).' } },
        ],
      },
      {
        h: 'Computing with fractions',
        b: [
          { table: [['Operation', 'Rule', 'Example'], ['Add / subtract', 'Make the bottoms the same first', '1/3 + 1/4 = 4/12 + 3/12 = 7/12'], ['Multiply', 'Top × top, bottom × bottom (cancel first!)', '2/3 × 3/4 = 6/12 = 1/2'], ['Divide', 'Keep, change, flip', '3/4 ÷ 1/2 = 3/4 × 2/1 = 3/2 = 1½'], ['Mixed number', 'Convert to improper first', '2⅓ = (2×3 + 1)/3 = 7/3']] },
          { ex: { q: 'Compute 1⅔ × 3/10.', steps: ['Convert: 1⅔ = 5/3.', 'Cancel before multiplying: 5/3 × 3/10. The 3s cancel; 5 and 10 simplify to 1 and 2.', 'Left with 1/1 × 1/2.'], a: '1/2' } },
          { trap: `Never add the bottoms: 1/3 + 1/4 is NOT 2/7. Sanity check: 2/7 is smaller than 1/3, but you added something!` },
          { check: { q: '2/5 + 1/2 = ?', c: ['3/7', '3/10', '9/10', '1'], a: 2, why: 'Common bottom 10: 4/10 + 5/10 = 9/10.' } },
        ],
      },
      {
        h: 'Which fraction is bigger?',
        b: [
          `**Cross-multiply.** To compare a/b with c/d, compare a × d with c × b. The bigger product is on the side of the bigger fraction.`,
          { ex: { q: 'Which is bigger: 5/8 or 3/5?', steps: ['5/8 side: 5 × 5 = 25.', '3/5 side: 3 × 8 = 24.', '25 > 24.'], a: '5/8 is bigger' } },
          { tip: `Or compare each to ½, or turn them into decimals. 7/10 = 0.7 and 2/3 ≈ 0.67, so 7/10 wins.` },
          { check: { q: 'Which is the largest?', c: ['5/7', '3/4', '7/10', '2/3'], a: 1, why: 'As decimals: 5/7 ≈ 0.714, 3/4 = 0.75, 7/10 = 0.7, 2/3 ≈ 0.667. The largest is 3/4.' } },
        ],
      },
    ],
  },

  {
    id: 'percent-problems',
    title: 'Percent Word Problems',
    icon: 'Percent',
    minutes: 10,
    summary: 'Discounts, increases and "what percent" questions, all with one formula.',
    practice: ['math'],
    parts: [
      {
        h: 'One formula, three questions',
        b: [
          `**Part = Percent × Whole.** "Of" means ×, and "is" means =.`,
          { table: [['Question', 'Do this', 'Example'], ['What is P% of W?', 'W × P%', '15% of 80 = 0.15 × 80 = 12'], ['A is P% of what?', 'A ÷ P%', '12 is 30% of ? → 12 ÷ 0.30 = 40'], ['A is what % of B?', 'A ÷ B × 100', '18 of 72 → 18 ÷ 72 = 0.25 = 25%']] },
          { tip: `Build any percent from 10%:
10% → move the decimal one place left (10% of 260 = 26)
5% → half of 10% (13)
1% → move two places (2.6)
35% of 260 = 30% + 5% = 78 + 13 = **91**` },
          { check: { q: '35% of 260 is…', c: ['81', '91', '96', '78'], a: 1, why: '10% = 26, so 30% = 78 and 5% = 13. 78 + 13 = 91.' } },
          { check: { q: '45 is what percent of 180?', c: ['25%', '40%', '45%', '4%'], a: 0, why: '45 ÷ 180 = 1/4 = 25%.' } },
        ],
      },
      {
        h: 'Increase, decrease and discounts',
        b: [
          `• Increase by p% → multiply by (1 + p): ₱800 up 15% → 800 × 1.15 = **₱920**
• Decrease by p% → multiply by (1 − p): ₱1 250 with 20% off → 1 250 × 0.80 = **₱1 000**
• Percent change = **change ÷ ORIGINAL** × 100`,
          { trap: `Up 20% then down 20% is NOT back where you started:
100 → 120 → 120 × 0.8 = 96 (a 4% net loss).
Successive discounts don't add either: 20% then 10% off = 0.8 × 0.9 = 0.72 → **28%** off, not 30%.` },
          { ex: { q: 'A shirt drops from ₱500 to ₱400. What is the percent decrease?', steps: ['Change = 500 − 400 = 100.', 'Divide by the ORIGINAL price (500), not the new one.', '100 ÷ 500 = 0.20.'], a: '20% decrease (25% would be wrong: that divides by 400)' } },
          { check: { q: 'A price went from ₱400 up to ₱500. What is the percent increase?', c: ['20%', '25%', '100%', '80%'], a: 1, why: 'Change 100 ÷ original 400 = 25%. The same ₱100 is a 20% decrease going the other way, because the original is different.' } },
        ],
      },
      {
        h: 'Working backwards to the original',
        b: [
          `If you know the price AFTER the change, **divide** by the multiplier to find the original.`,
          { ex: { q: 'After a 25% discount, a bag costs ₱600. What was the original price?', steps: ['After 25% off you pay 75% of the original: original × 0.75 = 600.', 'Undo the multiplication: 600 ÷ 0.75.', '600 ÷ ¾ = 600 × 4/3 = 800.'], a: '₱800' } },
          { trap: `Don't add 25% to ₱600 (₱750). The discount was 25% of the ORIGINAL, not of ₱600.` },
          { check: { q: 'After a 10% raise, Liza earns ₱22 000. What was her salary before?', c: ['₱19 800', '₱20 000', '₱24 200', '₱21 000'], a: 1, why: 'Original × 1.10 = 22 000 → 22 000 ÷ 1.1 = 20 000.' } },
        ],
      },
    ],
  },

  {
    id: 'ratio-proportion',
    title: 'Ratio, Proportion & Variation',
    icon: 'Scale',
    minutes: 8,
    summary: 'Share amounts in a ratio and scale recipes, prices and work crews up or down.',
    practice: ['math'],
    parts: [
      {
        h: 'Ratios are "parts"',
        b: [
          `A ratio of 3 : 5 means for every 3 of one thing there are 5 of the other, so **8 parts in total**.
Method: total ÷ number of parts = size of 1 part.`,
          { ex: { q: 'Divide ₱1 200 between Ana and Ben in the ratio 3 : 5.', steps: ['Total parts = 3 + 5 = 8.', 'One part = 1 200 ÷ 8 = ₱150.', 'Ana = 3 × 150 = ₱450, Ben = 5 × 150 = ₱750. Check: 450 + 750 = 1 200 ✔'], a: 'Ana ₱450, Ben ₱750' } },
          { check: { q: 'The ratio of boys to girls in a class of 36 is 4 : 5. How many girls?', c: ['16', '20', '18', '25'], a: 1, why: '9 parts → 36 ÷ 9 = 4 per part → girls = 5 × 4 = 20.' } },
        ],
      },
      {
        h: 'Direct and inverse proportion',
        b: [
          `**Direct**: both go up together (more pens → more cost). Use the unit rate or cross-multiply.
**Inverse**: one goes up, the other goes down (more workers → fewer days). Multiply to get the fixed total.`,
          { ex: { q: '3 pens cost ₱45. How much do 7 pens cost?', steps: ['Direct proportion: find the cost of 1 pen.', '45 ÷ 3 = ₱15 each.', '7 × 15.'], a: '₱105' } },
          { ex: { q: '6 workers finish a job in 10 days. How long would 4 workers take?', steps: ['Fewer workers → MORE days (inverse).', 'Total work = 6 workers × 10 days = 60 worker-days.', '60 ÷ 4 workers.'], a: '15 days' } },
          { tip: `Sanity check the direction: fewer workers must take longer. If your answer went down, you used the wrong kind of proportion.` },
          { check: { q: '8 workers can paint a building in 15 days. How many days would 12 workers take?', c: ['22½', '10', '12', '20'], a: 1, why: '8 × 15 = 120 worker-days. 120 ÷ 12 = 10 days.' } },
        ],
      },
    ],
  },

  {
    id: 'averages',
    title: 'Averages',
    icon: 'ChartColumn',
    minutes: 7,
    summary: 'The most useful trick: average × count = total.',
    practice: ['math'],
    parts: [
      {
        h: 'Think in totals',
        b: [
          `**Average = Sum ÷ Count**, so **Sum = Average × Count**. Most average problems become easy once you convert to totals.`,
          { ex: { q: 'Your average on 4 tests is 85. What score do you need on the 5th test to average 88?', steps: ['Total so far: 85 × 4 = 340.', 'Total needed: 88 × 5 = 440.', '440 − 340.'], a: '100' } },
          { check: { q: 'The average of 5 numbers is 20. One number is removed, and the average of the remaining 4 is 18. What number was removed?', c: ['2', '28', '20', '38'], a: 1, why: 'Total before: 5 × 20 = 100. Total after: 4 × 18 = 72. Removed: 100 − 72 = 28.' } },
          { tip: `Consecutive or evenly spaced numbers: the average is simply the **middle** number. Average of 15, 16, 17, 18, 19 = 17.` },
        ],
      },
      {
        h: 'Weighted averages',
        b: [
          `When groups have different sizes, you can't just average the averages.`,
          { ex: { q: '20 students averaged 80 and 30 students averaged 90. What is the overall average?', steps: ['Totals: 20 × 80 = 1 600 and 30 × 90 = 2 700.', 'Combined: 4 300 points from 50 students.', '4 300 ÷ 50.'], a: '86 (not 85: the bigger group pulls it toward 90)' } },
          { tip: `Guess-and-adjust method for averaging: 82, 85, 88, 91. Guess 85. Differences: −3, 0, +3, +6 → total +6 ÷ 4 = +1.5 → average **86.5**.` },
          { check: { q: 'What is the average of 47, 52, 49, 56?', c: ['50', '51', '52', '51.5'], a: 1, why: 'Guess 50: differences −3, +2, −1, +6 = +4 → 4 ÷ 4 = +1 → 51.' } },
        ],
      },
    ],
  },

  {
    id: 'word-problems',
    title: 'Translating Word Problems',
    icon: 'FileText',
    minutes: 10,
    summary: 'Turn English into equations: number, age and consecutive-integer problems.',
    practice: ['math'],
    parts: [
      {
        h: 'English → math dictionary',
        b: [
          { table: [['Words', 'Math', 'Example'], ['is, was, will be, equals', '=', '"x is 5" → x = 5'], ['of, times, product', '×', '"half of x" → x/2'], ['more than, increased by, sum', '+', '"3 more than x" → x + 3'], ['less than (flips the order!)', '−', '"3 less than x" → x − 3'], ['decreased by, difference', '−', '"x decreased by 3" → x − 3'], ['twice, double / thrice', '2× / 3×', '"twice x" → 2x'], ['quotient, per, ratio of', '÷', '"x per 4" → x ÷ 4']] },
          { trap: `"5 less than x" is **x − 5**, not 5 − x. "Less than" reverses the order of the words.` },
          { ex: { q: 'Five less than twice a number is 17. Find the number.', steps: ['"twice a number" → 2x; "five less than" that → 2x − 5.', '2x − 5 = 17.', '2x = 22 → x = 11.', 'Check: 2 × 11 − 5 = 17 ✔'], a: '11' } },
          { check: { q: 'A number increased by 8 equals three times the number. What is the number?', c: ['2', '4', '8', '24'], a: 1, why: 'x + 8 = 3x → 8 = 2x → x = 4. Check: 4 + 8 = 12 = 3 × 4 ✔' } },
        ],
      },
      {
        h: 'Age problems',
        b: [
          `Make a small table: **Now | In n years | n years ago**. Everyone ages by the same number of years.`,
          { ex: { q: 'Ana is 3 times as old as Ben. In 10 years, she will be twice as old as Ben. How old is Ben now?', steps: ['Now: Ben = B, Ana = 3B.', 'In 10 years: Ben = B + 10, Ana = 3B + 10.', 'Then Ana is twice Ben: 3B + 10 = 2(B + 10) = 2B + 20.', 'B = 10. Check: Ana 30, Ben 10 → in 10 years 40 and 20 ✔'], a: 'Ben is 10' } },
          { tip: `Short on time? **Plug in the choices.** Try each one in the story. The one that makes every sentence true is the answer. Start with a middle value.` },
          { check: { q: 'A father is 4 times as old as his son. The sum of their ages is 50. How old is the son?', c: ['10', '12', '40', '8'], a: 0, why: 'Son = s, father = 4s → 5s = 50 → s = 10.' } },
        ],
      },
      {
        h: 'Consecutive integers',
        b: [
          `• Consecutive integers: x, x + 1, x + 2 …
• Consecutive EVEN or ODD integers: x, x + 2, x + 4 … (both step by 2!)`,
          { tip: `For an odd count of consecutive numbers, **sum = count × middle**. Three consecutive numbers summing to 78 → middle = 78 ÷ 3 = 26.` },
          { ex: { q: 'The sum of three consecutive even integers is 78. Find them.', steps: ['Middle = 78 ÷ 3 = 26.', 'Even numbers step by 2: 24, 26, 28.', 'Check: 24 + 26 + 28 = 78 ✔'], a: '24, 26, 28' } },
          { check: { q: 'The sum of three consecutive odd integers is 57. What is the largest?', c: ['19', '21', '23', '17'], a: 1, why: 'Middle = 57 ÷ 3 = 19 → 17, 19, 21. Largest = 21.' } },
        ],
      },
    ],
  },

  {
    id: 'work-motion',
    title: 'Distance, Speed & Work Problems',
    icon: 'Car',
    minutes: 10,
    summary: 'Distance = rate × time, and "working together" in one line.',
    practice: ['math'],
    parts: [
      {
        h: 'Distance = Rate × Time',
        b: [
          `D = R × T, so R = D ÷ T and T = D ÷ R. Cover the one you want: what remains tells you what to do.`,
          { table: [['Situation', 'What to do'], ['Moving apart (opposite directions)', 'ADD the speeds'], ['Moving toward each other', 'ADD the speeds'], ['Catching up (same direction)', 'SUBTRACT the speeds'], ['Units mixed (km/h with minutes)', 'Convert first: 30 min = 0.5 h']] },
          { ex: { q: 'Two cars leave the same place in opposite directions at 50 km/h and 70 km/h. After how many hours are they 360 km apart?', steps: ['Opposite directions → add the speeds: 50 + 70 = 120 km/h.', 'They separate by 120 km every hour.', 'T = 360 ÷ 120.'], a: '3 hours' } },
          { trap: `Average speed for a round trip is NOT the average of the two speeds. Going at 60 and returning at 40 over the same distance averages **48** km/h, not 50, because you spend longer at the slower speed.
Shortcut for equal distances: 2 × a × b ÷ (a + b) = 2 × 60 × 40 ÷ 100 = 48.` },
          { check: { q: 'A bus travels 150 km in 2 hours 30 minutes. What is its average speed?', c: ['75 km/h', '60 km/h', '50 km/h', '65 km/h'], a: 1, why: '2 h 30 min = 2.5 h. 150 ÷ 2.5 = 60 km/h.' } },
        ],
      },
      {
        h: 'Working together',
        b: [
          `Think about how much of the job each person does **in one hour**. If A takes 6 hours, A does 1/6 of the job per hour. Working together, **add the rates**.`,
          { ex: { q: 'Ana can paint a room in 6 hours, Ben in 3 hours. How long together?', steps: ['Ana: 1/6 per hour. Ben: 1/3 = 2/6 per hour.', 'Together: 1/6 + 2/6 = 3/6 = 1/2 of the room per hour.', 'Half a room per hour → the whole room takes 2 hours.'], a: '2 hours' } },
          { tip: `Two workers shortcut: **(a × b) ÷ (a + b)**. For 6 and 3: 18 ÷ 9 = 2 hours.
Sanity check: together must be FASTER than the fastest person alone.` },
          { check: { q: 'Pipe A fills a tank in 4 hours and pipe B in 12 hours. How long do both pipes take together?', c: ['8 hours', '3 hours', '16 hours', '6 hours'], a: 1, why: '(4 × 12) ÷ (4 + 12) = 48 ÷ 16 = 3 hours. And 3 < 4 (faster than A alone) ✔' } },
        ],
      },
    ],
  },

  {
    id: 'money-math',
    title: 'Money Math: Interest, Profit & Commission',
    icon: 'Coins',
    minutes: 8,
    summary: 'Simple interest, profit or loss, and commissions, the money questions the CSE loves.',
    practice: ['math'],
    parts: [
      {
        h: 'Simple interest',
        b: [
          `**I = P × r × t**
P = principal (amount borrowed or saved), r = yearly rate as a decimal, t = time in **years**.
Amount to pay back = P + I.`,
          { ex: { q: '₱10 000 is borrowed at 6% simple interest for 3 years. How much interest? How much is paid back?', steps: ['I = 10 000 × 0.06 × 3.', '10 000 × 0.06 = 600 per year; × 3 years = 1 800.', 'Total paid back = 10 000 + 1 800.'], a: 'Interest ₱1 800, total ₱11 800' } },
          { trap: `Time in months? Divide by 12 first: 6 months = 0.5 year, 9 months = 0.75 year.` },
          { check: { q: 'What is the simple interest on ₱5 000 at 8% for 6 months?', c: ['₱400', '₱200', '₱2 400', '₱240'], a: 1, why: '5 000 × 0.08 = 400 per year; half a year → ₱200.' } },
        ],
      },
      {
        h: 'Profit, loss and commission',
        b: [
          `• Profit = Selling price − Cost
• Profit % = Profit ÷ **COST** × 100 (unless told otherwise)
• Commission = Sales × commission rate`,
          { ex: { q: 'A vendor buys a fan for ₱400 and sells it for ₱500. What is the percent profit?', steps: ['Profit = 500 − 400 = ₱100.', 'Divide by the COST: 100 ÷ 400 = 0.25.'], a: '25% (not 20%, which would divide by the selling price)' } },
          { check: { q: 'An item bought for ₱1 200 is sold at a 15% profit. What is the selling price?', c: ['₱1 380', '₱1 350', '₱1 215', '₱1 800'], a: 0, why: '15% of 1 200 = 180. 1 200 + 180 = ₱1 380 (or 1 200 × 1.15).' } },
          { check: { q: 'An agent earns 5% commission. How much does she earn on ₱84 000 of sales?', c: ['₱420', '₱4 200', '₱8 400', '₱1 680'], a: 1, why: '10% of 84 000 = 8 400; 5% is half → ₱4 200.' } },
        ],
      },
    ],
  },

  {
    id: 'geometry',
    title: 'Geometry & Measurement',
    icon: 'Ruler',
    minutes: 10,
    summary: 'The formulas you actually need, plus the Pythagorean shortcut.',
    practice: ['math'],
    parts: [
      {
        h: 'Perimeter, area and volume',
        b: [
          `• **Perimeter** = the distance around (fencing, frame, border)
• **Area** = the space covered (tiles, paint, carpet) in square units
• **Volume** = the space inside (water, sand) in cubic units`,
          { table: [['Shape', 'Perimeter', 'Area / Volume'], ['Rectangle', '2(l + w)', 'l × w'], ['Square', '4s', 's²'], ['Triangle', 'a + b + c', '½ × base × height'], ['Circle', '2πr (or πd)', 'πr²'], ['Trapezoid', 'add the sides', '½ × (b₁ + b₂) × h'], ['Box', '', 'l × w × h'], ['Cube', '', 's³'], ['Cylinder', '', 'πr²h']] },
          { ex: { q: 'A room is 5 m by 4 m. How many 50 cm × 50 cm tiles cover the floor?', steps: ['Convert first: 50 cm = 0.5 m.', 'Room area = 5 × 4 = 20 m². Tile area = 0.5 × 0.5 = 0.25 m².', '20 ÷ 0.25 = 80. (Or: 10 tiles fit along 5 m, 8 tiles along 4 m → 10 × 8 = 80.)'], a: '80 tiles' } },
          { check: { q: 'A rectangle has a perimeter of 30 cm and a length of 9 cm. What is its area?', c: ['54 cm²', '27 cm²', '63 cm²', '45 cm²'], a: 0, why: '2(9 + w) = 30 → 9 + w = 15 → w = 6. Area = 9 × 6 = 54 cm².' } },
        ],
      },
      {
        h: 'Right triangles and scaling',
        b: [
          `**Pythagorean theorem**: in a right triangle, a² + b² = c², where c is the longest side (opposite the right angle).
Memorize the common triples so you never have to compute: ==3-4-5, 5-12-13, 8-15-17, 7-24-25==, and their multiples (6-8-10, 9-12-15).`,
          { check: { q: 'A 13 m ladder leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?', c: ['8 m', '12 m', '18 m', '10 m'], a: 1, why: '5-12-13 triple → 12 m. (169 − 25 = 144, √144 = 12.)' } },
          { tip: `• Angles in a triangle add up to 180°, in a quadrilateral to 360°.
• Double every side: perimeter ×2, area ×4, volume ×8. Scale by k: area × k², volume × k³.` },
          { check: { q: 'A square\'s sides are tripled. Its area becomes how many times larger?', c: ['3', '6', '9', '27'], a: 2, why: 'Area scales by k² = 3² = 9. (27 would be for volume.)' } },
        ],
      },
    ],
  },

  {
    id: 'data-interpretation',
    title: 'Reading Tables & Graphs',
    icon: 'ChartLine',
    minutes: 7,
    summary: 'Read the chart correctly first, then compute only what is asked.',
    practice: ['datainterp', 'math'],
    parts: [
      {
        h: 'Read before you compute',
        b: [
          `Before touching any number, check:
1. **Title**: what is being measured?
2. **Units**: pesos? thousands of pesos? percent?
3. **Labels / legend**: which bar or line is which?`,
          { table: [['Month', 'Sales (₱ thousands)'], ['January', '120'], ['February', '150'], ['March', '135'], ['April', '180']] },
          { ex: { q: 'Using the table: in which month was the increase from the previous month the biggest?', steps: ['Feb − Jan = +30. Mar − Feb = −15 (a decrease). Apr − Mar = +45.', 'Compare the increases: 45 > 30.'], a: 'April (+₱45 000)' } },
          { trap: `"Biggest increase" (in pesos) and "biggest percent increase" can be different months. Read which one is asked.` },
          { check: { q: 'From the table, what was the percent decrease from February to March?', c: ['15%', '10%', '11%', '20%'], a: 1, why: 'Change = 15; divide by the original (February = 150): 15 ÷ 150 = 10%.' } },
          { check: { q: 'What were the total sales for the four months?', c: ['₱585', '₱585 000', '₱565 000', '₱146 250'], a: 1, why: '120 + 150 + 135 + 180 = 585, and the table is in thousands → ₱585 000.' } },
        ],
      },
    ],
  },

  {
    id: 'data-sufficiency',
    title: 'Data Sufficiency',
    icon: 'Brain',
    minutes: 9,
    summary: 'Decide whether you have ENOUGH information, without solving.',
    practice: ['datasuff'],
    parts: [
      {
        h: 'The five fixed answers',
        b: [
          `Each question gives two statements. You decide which are **enough** to answer it. The choices are always the same:`,
          { table: [['Choice', 'Meaning'], ['a', 'Statement (1) alone is enough, (2) alone is not'], ['b', 'Statement (2) alone is enough, (1) alone is not'], ['c', 'Both together are enough, but neither alone'], ['d', 'Each statement alone is enough'], ['e', 'Even both together are not enough']] },
          { tip: `**The AD / BCE flow**
1. Test (1) alone. Enough? → the answer is **a or d**. Not enough? → **b, c or e**.
2. Test (2) alone, and completely forget (1) while you do.
3. Combine them only if neither works alone → **c or e**.` },
          { ex: { q: 'What is x?  (1) 2x + 3 = 11   (2) x² = 16', steps: ['(1) alone: 2x = 8 → x = 4. One value → sufficient. So a or d.', '(2) alone: x could be 4 OR −4. Two values → not sufficient.', 'Only (1) works.'], a: 'a' } },
          { check: { q: 'Is n an even number?  (1) 3n is even.  (2) n + 2 is even.', c: ['a', 'b', 'c', 'd', 'e'], a: 3, why: '(1): 3 is odd, so 3n is even only when n is even → enough. (2): n + 2 even → n is even → enough. Each alone works → d.' } },
        ],
      },
      {
        h: 'Common traps',
        b: [
          { trap: `• **Don't solve all the way.** You only need to know that ONE answer exists.
• **Ratios alone never give actual amounts.** "Boys : girls = 2 : 3" can't tell you how many boys.
• **Yes/no questions**: a statement is sufficient if it always gives "yes" OR always gives "no".
• **Count unknowns**: 2 unknowns usually need 2 different equations.` },
          { check: { q: 'How old is Ana?  (1) Ana is twice as old as Ben.  (2) Ben is 5 years older than Cara.', c: ['a', 'b', 'c', 'd', 'e'], a: 4, why: 'Even together, A = 2B and B = C + 5 still leave three unknowns and only two equations. Cara\'s age is never given → e.' } },
          { check: { q: 'How many boys are in the class?  (1) There are 40 students.  (2) The ratio of boys to girls is 3 : 5.', c: ['a', 'b', 'c', 'd', 'e'], a: 2, why: '(1) alone: no split. (2) alone: a ratio, no total. Together: 40 ÷ 8 = 5 per part → 15 boys → c.' } },
        ],
      },
    ],
  },
]
