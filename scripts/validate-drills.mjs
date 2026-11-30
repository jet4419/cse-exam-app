// Stress-tests the math drill generators: every question must have 4 unique choices,
// a valid answer index, and no NaN/undefined/Infinity in its text.
import { TOPICS, makeDrill } from '../src/data/generators.js'

const problems = []
for (const t of TOPICS) {
  for (let i = 0; i < 3000; i++) {
    let q
    try { q = t.gen() } catch (e) { problems.push(`${t.id}: threw ${e.message}`); break }
    const text = [q.stem, ...q.choices, q.x, q.t].join(' ')
    if (q.choices.length !== 4) problems.push(`${t.id}: ${q.choices.length} choices: ${q.stem}`)
    if (new Set(q.choices).size !== q.choices.length) problems.push(`${t.id}: duplicate choices ${q.choices}`)
    if (!(q.answer >= 0 && q.answer < q.choices.length)) problems.push(`${t.id}: bad answer index: ${q.stem}`)
    if (/NaN|undefined|Infinity|-?\b0\b%? hours/.test(text)) problems.push(`${t.id}: bad text: ${text.slice(0, 160)}`)
    if (problems.length > 20) break
  }
}
const d = makeDrill([], 20)
console.log({ topics: TOPICS.length, sample: d.slice(0, 3).map((q) => `${q.stem} → ${q.choices[q.answer]}`), problems: problems.slice(0, 20) })
if (problems.length) process.exit(1)
