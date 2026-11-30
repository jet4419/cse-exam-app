// Generated math drills: every call produces a fresh question with new numbers,
// a step-by-step explanation (x) and a shortcut (t). Used by the "Unlimited Drills" mode.

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
const f = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })
const peso = (n) => '₱' + f(n)
const pct = (n) => f(n) + '%'

function shuffle(a) {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

/** Build 4 unique choices from the correct value plus distractor candidates. */
function choices(correct, candidates, fmt = f) {
  const right = fmt(correct)
  const set = new Set([right])
  for (const c of candidates) {
    if (set.size >= 4) break
    if (c == null || !Number.isFinite(c) || c <= 0) continue
    set.add(fmt(Math.round(c * 100) / 100))
  }
  let k = 1
  while (set.size < 4) { set.add(fmt(correct + k * (Number.isInteger(correct) ? Math.max(1, Math.round(correct * 0.1)) : 0.5))); k = k > 0 ? -k : -k + 1 }
  const list = shuffle([...set])
  return { choices: list, answer: list.indexOf(right) }
}

/** Retry a builder until it returns a value (lets generators reject awkward numbers). */
function until(build) {
  for (let i = 0; i < 200; i++) { const r = build(); if (r) return r }
  throw new Error('generator failed')
}

export const TOPICS = [
  {
    id: 'operations', label: 'Order of operations', icon: 'Sigma', lesson: 'order-of-operations',
    gen: () => until(() => {
      const a = ri(2, 30), b = ri(2, 12), c = ri(2, 12), e = ri(2, 9), d = e * ri(2, 12)
      const ans = a + b * c - d / e
      if (ans <= 0) return null
      const leftToRight = ((a + b) * c - d) / e
      return {
        stem: `Evaluate: ${a} + ${b} × ${c} − ${d} ÷ ${e}`,
        ...choices(ans, [leftToRight, (a + b) * c - d / e, a + b * c - d, a + b * (c - d / e)]),
        x: `Multiplication and division come before addition and subtraction.
• ${b} × ${c} = ${b * c}
• ${d} ÷ ${e} = ${d / e}
Now left to right: ${a} + ${b * c} − ${d / e} = ${ans}.`,
        t: 'GEMDAS: Grouping → Exponents → × and ÷ (left to right) → + and − (left to right). Never just go left to right.',
      }
    }),
  },
  {
    id: 'percent-of', label: 'Percent of a number', icon: 'Percent', lesson: 'percent-problems',
    gen: () => until(() => {
      const p = pick([5, 10, 12.5, 15, 20, 25, 30, 35, 40, 45, 60, 75])
      const w = ri(4, 60) * 20
      const ans = (w * p) / 100
      if (!Number.isInteger(ans)) return null
      return {
        stem: `What is ${pct(p)} of ${f(w)}?`,
        ...choices(ans, [(w * p) / 10, (w * (p + 5)) / 100, (w * (p - 5)) / 100, ans * 2]),
        x: `"Of" means multiply: ${f(w)} × ${p / 100} = ${f(ans)}.
Shortcut: 10% of ${f(w)} = ${f(w / 10)}. ${p === 12.5 ? `12.5% is 1/8, so ${f(w)} ÷ 8 = ${f(ans)}.` : p % 10 === 5 ? `${p}% = ${p - 5}% + 5% = ${f((w * (p - 5)) / 100)} + ${f(w / 20)} = ${f(ans)}.` : `${p}% = ${p / 10} × 10% = ${p / 10} × ${f(w / 10)} = ${f(ans)}.`}`,
        t: 'Build any percent from 10% (move the decimal one place) and 5% (half of 10%). 12½% = 1/8, 25% = 1/4, 75% = 3/4.',
      }
    }),
  },
  {
    id: 'percent-change', label: 'Percent increase / decrease', icon: 'TrendingUp', lesson: 'percent-problems',
    gen: () => until(() => {
      const old = ri(4, 40) * 50, p = pick([10, 15, 20, 25, 30, 40, 50]), up = Math.random() < 0.5
      const now = up ? old * (1 + p / 100) : old * (1 - p / 100)
      if (!Number.isInteger(now)) return null
      const change = Math.abs(now - old)
      const wrongBase = Math.round((change / now) * 10000) / 100
      return {
        stem: `A price ${up ? 'rose' : 'dropped'} from ${peso(old)} to ${peso(now)}. What is the percent ${up ? 'increase' : 'decrease'}?`,
        ...choices(p, [wrongBase, p + 5, p - 5, p * 2], pct),
        x: `Change = ${peso(Math.max(old, now))} − ${peso(Math.min(old, now))} = ${peso(change)}.
Divide by the ORIGINAL price (${peso(old)}): ${f(change)} ÷ ${f(old)} = ${p / 100} = ${p}%.`,
        t: `Percent change = change ÷ ORIGINAL × 100. Dividing by the new price (${f(wrongBase)}%) is the classic trap.`,
      }
    }),
  },
  {
    id: 'discount-original', label: 'Find the original price', icon: 'Receipt', lesson: 'percent-problems',
    gen: () => until(() => {
      const orig = ri(4, 60) * 100, d = pick([10, 20, 25, 30, 40, 50])
      const paid = orig * (1 - d / 100)
      return {
        stem: `After a ${d}% discount, a bag costs ${peso(paid)}. What was its original price?`,
        ...choices(orig, [paid * (1 + d / 100), paid + d * 10, orig + 100, orig - 100], peso),
        x: `After ${d}% off you pay ${100 - d}% of the original: original × ${(100 - d) / 100} = ${f(paid)}.
Divide to undo it: ${f(paid)} ÷ ${(100 - d) / 100} = ${peso(orig)}.
Check: ${d}% of ${f(orig)} = ${f((orig * d) / 100)}, and ${f(orig)} − ${f((orig * d) / 100)} = ${f(paid)} ✔`,
        t: `Don't add ${d}% back to the sale price (${peso(paid * (1 + d / 100))}): the discount was ${d}% of the ORIGINAL, not of ${peso(paid)}.`,
      }
    }),
  },
  {
    id: 'profit', label: 'Profit percent', icon: 'Coins', lesson: 'money-math',
    gen: () => until(() => {
      const cost = ri(4, 100) * 50, p = pick([10, 20, 25, 30, 40, 50, 60])
      const sell = cost * (1 + p / 100)
      if (!Number.isInteger(sell)) return null
      const profit = sell - cost
      const wrongBase = Math.round((profit / sell) * 10000) / 100
      return {
        stem: `A vendor buys an item for ${peso(cost)} and sells it for ${peso(sell)}. What is the percent profit?`,
        ...choices(p, [wrongBase, p + 5, p - 5, p + 10], pct),
        x: `Profit = ${peso(sell)} − ${peso(cost)} = ${peso(profit)}.
Profit % is based on COST: ${f(profit)} ÷ ${f(cost)} = ${p / 100} = ${p}%.`,
        t: 'Profit percent = profit ÷ cost × 100 (unless the problem says "based on selling price").',
      }
    }),
  },
  {
    id: 'interest', label: 'Simple interest', icon: 'Coins', lesson: 'money-math',
    gen: () => until(() => {
      const P = ri(1, 20) * 5000, r = ri(2, 12), m = pick([6, 9, 12, 18, 24, 36])
      const I = (P * r * m) / 1200
      if (!Number.isInteger(I)) return null
      const time = m % 12 === 0 ? `${m / 12} year${m > 12 ? 's' : ''}` : `${m} months`
      return {
        stem: `What is the simple interest on ${peso(P)} at ${r}% per year for ${time}?`,
        ...choices(I, [(P * r * m) / 100, (P * r) / 100, I * 2, I + (P * r) / 200], peso),
        x: `I = P × r × t, with t in YEARS.
${m % 12 ? `• ${time} = ${m}/12 = ${m / 12} year\n` : ''}• I = ${f(P)} × ${r / 100} × ${m / 12}
• ${f(P)} × ${r / 100} = ${f((P * r) / 100)} per year → × ${m / 12} = ${peso(I)}`,
        t: 'Convert months to years first (6 months = 0.5, 9 months = 0.75, 18 months = 1.5).',
      }
    }),
  },
  {
    id: 'ratio', label: 'Dividing in a ratio', icon: 'Scale', lesson: 'ratio-proportion',
    gen: () => until(() => {
      const a = ri(1, 7), b = ri(2, 9)
      if (a === b || gcd(a, b) !== 1) return null
      const k = ri(5, 30) * 10, total = (a + b) * k
      const names = shuffle(['Ana', 'Ben', 'Carlo', 'Dina', 'Ella', 'Fe'])
      const askFirst = Math.random() < 0.5
      const ans = (askFirst ? a : b) * k
      return {
        stem: `${peso(total)} is divided between ${names[0]} and ${names[1]} in the ratio ${a} : ${b}. How much does ${askFirst ? names[0] : names[1]} get?`,
        ...choices(ans, [(askFirst ? b : a) * k, total / 2, ans + k, k], peso),
        x: `Total parts = ${a} + ${b} = ${a + b}.
One part = ${f(total)} ÷ ${a + b} = ${peso(k)}.
${askFirst ? names[0] : names[1]} gets ${askFirst ? a : b} × ${f(k)} = ${peso(ans)}. (The other gets ${peso((askFirst ? b : a) * k)}; together ${peso(total)} ✔)`,
        t: 'Ratio problems: total ÷ (sum of the ratio numbers) = one part. Then multiply.',
      }
    }),
  },
  {
    id: 'average', label: 'Averages', icon: 'ChartColumn', lesson: 'averages',
    gen: () => until(() => {
      const n = ri(3, 5), A = ri(72, 88), D = A + ri(2, 5)
      const need = D * (n + 1) - A * n
      if (need > 100 || need <= D) return null
      return {
        stem: `Your average on ${n} tests is ${A}. What score do you need on the next test to raise your average to ${D}?`,
        ...choices(need, [D, D + (D - A), need - (D - A), A + 2 * (D - A) + 1]),
        x: `Think in totals: average × count = total.
• Total so far: ${A} × ${n} = ${A * n}
• Total needed: ${D} × ${n + 1} = ${D * (n + 1)}
• Needed score: ${D * (n + 1)} − ${A * n} = ${need}`,
        t: `Shortcut: the new test must cover the target (${D}) plus lift every earlier test by ${D - A}: ${D} + ${n} × ${D - A} = ${need}.`,
      }
    }),
  },
  {
    id: 'work', label: 'Working together', icon: 'Users', lesson: 'work-motion',
    gen: () => {
      const [a, b] = pick([[6, 3], [4, 12], [10, 15], [12, 6], [20, 30], [8, 24], [5, 20], [12, 24], [18, 9], [30, 15], [6, 12], [14, 35], [21, 28], [12, 4], [10, 40]])
      const t = (a * b) / (a + b)
      const [w1, w2] = shuffle(['Ana', 'Ben', 'Carlo', 'Dina']).slice(0, 2)
      return {
        stem: `${w1} can finish a job in ${a} hours and ${w2} in ${b} hours. How many hours will it take them working together?`,
        ...choices(t, [(a + b) / 2, Math.abs(a - b), Math.min(a, b) + 1, a + b]),
        x: `Rates per hour: ${w1} does 1/${a} of the job, ${w2} does 1/${b}.
Together: 1/${a} + 1/${b} = ${b + a}/${a * b} per hour → time = ${a * b}/${a + b} = ${f(t)} hours.`,
        t: `Two-worker shortcut: (a × b) ÷ (a + b) = ${a * b} ÷ ${a + b} = ${f(t)}. Together must be FASTER than the fastest alone (${Math.min(a, b)} h).`,
      }
    },
  },
  {
    id: 'distance', label: 'Distance, rate & time', icon: 'Car', lesson: 'work-motion',
    gen: () => {
      const s1 = ri(6, 14) * 5, s2 = s1 + ri(1, 6) * 5, t = ri(2, 6), D = (s1 + s2) * t
      return {
        stem: `Two buses leave the same terminal at the same time, going in opposite directions at ${s1} km/h and ${s2} km/h. After how many hours will they be ${f(D)} km apart?`,
        ...choices(t, [D / s1, D / s2, t + 1, t * 2].map((v) => Math.round(v * 10) / 10)),
        x: `Opposite directions → ADD the speeds: ${s1} + ${s2} = ${s1 + s2} km/h.
They separate by ${s1 + s2} km every hour, so time = ${f(D)} ÷ ${s1 + s2} = ${t} hours.`,
        t: 'Apart or toward each other → add speeds. Same direction (catching up) → subtract speeds.',
      }
    },
  },
  {
    id: 'consecutive', label: 'Consecutive integers', icon: 'Hash', lesson: 'word-problems',
    gen: () => {
      const kind = pick(['even', 'odd', ''])
      const step = kind ? 2 : 1
      const count = pick([3, 5])
      let mid = ri(8, 60)
      if (kind === 'even' && mid % 2) mid++
      if (kind === 'odd' && mid % 2 === 0) mid++
      const half = ((count - 1) / 2) * step
      const S = mid * count, askLargest = Math.random() < 0.5
      const ans = askLargest ? mid + half : mid - half
      return {
        stem: `The sum of ${count} consecutive ${kind ? kind + ' ' : ''}integers is ${S}. What is the ${askLargest ? 'largest' : 'smallest'}?`,
        ...choices(ans, [mid, askLargest ? mid - half : mid + half, ans + step, ans - step]),
        x: `For an odd count of evenly spaced numbers, the middle one is the average: ${S} ÷ ${count} = ${mid}.
Step by ${step}: ${Array.from({ length: count }, (_, i) => mid - half + i * step).join(', ')}.
The ${askLargest ? 'largest' : 'smallest'} is ${ans}.`,
        t: `Sum of consecutive numbers = count × middle. Consecutive ${kind || 'integers'} step by ${step}.`,
      }
    },
  },
  {
    id: 'age', label: 'Age problems', icon: 'Users', lesson: 'word-problems',
    gen: () => until(() => {
      const B = ri(4, 18), k = ri(3, 5), A = k * B
      // every n where (A + n) is an exact multiple m (2 ≤ m < k) of (B + n)
      const ns = []
      for (let n = 2; n <= 30; n++) { const m = (A + n) / (B + n); if (Number.isInteger(m) && m >= 2 && m < k) ns.push(n) }
      if (!ns.length) return null
      const n = pick(ns), m = (A + n) / (B + n)
      const [p1, p2, pron, kid] = pick([['A mother', 'her daughter', 'she', 'the daughter'], ['A father', 'his son', 'he', 'the son'],
        ['Lola Rosa', 'her grandson', 'she', 'the grandson'], ['Mang Jose', 'his nephew', 'he', 'the nephew']])
      return {
        stem: `${p1} is ${k} times as old as ${p2}. In ${n} years, ${pron} will be ${m} times as old as ${kid}. How old is ${kid} now?`,
        ...choices(B, [A, B + n, B + 2, Math.round((A + n) / m)]),
        x: `Let the younger be x now, so the older is ${k}x.
In ${n} years: ${k}x + ${n} = ${m}(x + ${n}) = ${m}x + ${m * n}
→ ${k - m}x = ${m * n - n} → x = ${B}.
Check: now ${A} and ${B}; in ${n} years ${A + n} and ${B + n}, and ${A + n} = ${m} × ${B + n} ✔`,
        t: 'Short on time? Plug each choice into the story: the one that makes both sentences true is the answer.',
      }
    }),
  },
  {
    id: 'lcm', label: 'LCM: "together again"', icon: 'Clock', lesson: 'divisibility-primes',
    gen: () => until(() => {
      const a = pick([6, 8, 9, 10, 12, 15, 18, 20, 24, 30]), b = pick([6, 8, 9, 10, 12, 15, 18, 20, 24, 30])
      if (a === b || a % b === 0 || b % a === 0) return null
      const L = (a * b) / gcd(a, b)
      if (L > 180) return null
      const time = (mins) => { const h = 8 + Math.floor(mins / 60), mm = mins % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}` }
      const set = new Set([time(L)])
      for (const v of [a * b <= 300 ? a * b : L + a, a + b, L + Math.min(a, b), L + Math.max(a, b), L * 2]) if (set.size < 4) set.add(time(v))
      for (let k = 1; set.size < 4; k++) set.add(time(L + 5 * k))
      const list = shuffle([...set])
      return {
        stem: `Two bells ring every ${a} and ${b} minutes. They ring together at 8:00 AM. When will they next ring together?`,
        choices: list, answer: list.indexOf(time(L)),
        x: `"Together again" → Least Common Multiple.
Multiples of ${Math.max(a, b)}: ${Array.from({ length: L / Math.max(a, b) }, (_, i) => (i + 1) * Math.max(a, b)).join(', ')} ← the first one divisible by ${Math.min(a, b)} is ${L}.
8:00 AM + ${L} minutes = ${time(L)}.`,
        t: 'LCM = "meet / happen together again". GCF = "largest equal pieces / groups".',
      }
    }),
  },
  {
    id: 'series', label: 'Number series', icon: 'Binary', lesson: 'number-series',
    gen: () => {
      const type = pick(['arith', 'geo', 'second', 'alt', 'mixed'])
      let seq, next, rule
      if (type === 'arith') {
        const s = ri(2, 40), d = pick([3, 4, 6, 7, 8, 9, 11, 12, -3, -4, -6, -7])
        seq = Array.from({ length: 5 }, (_, i) => s + 50 + i * d); next = seq[4] + d
        rule = `The difference is always ${d > 0 ? '+' : ''}${d}.`
      } else if (type === 'geo') {
        const s = ri(1, 5), r = pick([2, 3]); seq = Array.from({ length: 5 }, (_, i) => s * r ** i); next = seq[4] * r
        rule = `Each term is × ${r}.`
      } else if (type === 'second') {
        const s = ri(1, 20), d0 = ri(1, 5), dd = ri(1, 3)
        seq = [s]; for (let i = 0; i < 4; i++) seq.push(seq[i] + d0 + i * dd); next = seq[4] + d0 + 4 * dd
        rule = `Differences: ${seq.slice(1).map((v, i) => '+' + (v - seq[i])).join(', ')} grow by ${dd}, so the next difference is +${d0 + 4 * dd}.`
      } else if (type === 'alt') {
        const a = ri(2, 20), da = ri(2, 6), b = ri(30, 60), db = -ri(1, 4)
        seq = [a, b, a + da, b + db, a + 2 * da, b + 2 * db]; next = a + 3 * da
        rule = `Two series take turns: ${a}, ${a + da}, ${a + 2 * da} (+${da}) and ${b}, ${b + db}, ${b + 2 * db} (${db}). The next term continues the first one.`
      } else {
        const s = ri(2, 9), m = 2, c = pick([1, -1, 2, 3])
        seq = [s]; for (let i = 0; i < 4; i++) seq.push(seq[i] * m + c); next = seq[4] * m + c
        rule = `Each term is × ${m} then ${c > 0 ? '+' : '−'} ${Math.abs(c)}.`
      }
      const d = next - seq[seq.length - 1]
      return {
        stem: `What comes next?  ${seq.join(', ')}, ?`,
        ...choices(next, [next + 1, next - 1, next + Math.abs(d), seq[seq.length - 1] + (seq[1] - seq[0])].filter((v) => v !== next)),
        x: `${rule}
So the next term is ${next}.`,
        t: 'Attack order: write the differences → try ratios (×) → split into two alternating series → check squares, cubes and Fibonacci.',
      }
    },
  },
]

function gcd(a, b) { return b ? gcd(b, a % b) : a }

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]))

/** Make `count` drill questions from the chosen topic ids (all topics if empty). */
export function makeDrill(topicIds = [], count = 10) {
  const pool = topicIds.length ? topicIds.map((id) => TOPIC_BY_ID[id]).filter(Boolean) : TOPICS
  const order = []
  while (order.length < count) order.push(...shuffle(pool)) // even mix of the chosen topics
  return Array.from({ length: count }, (_, i) => {
    const topic = order[i]
    const q = topic.gen()
    return {
      ...q,
      id: `drill-${Date.now()}-${i}`,
      n: i + 1,
      section: 'drills',
      kind: 'mcq',
      generated: true,
      topic: topic.id,
      topicLabel: topic.label,
      topicIcon: topic.icon,
      explanation: q.x,
      tip: q.t,
      fix: '',
      passage: null,
    }
  })
}
