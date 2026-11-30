import fs from 'node:fs'
const raw = JSON.parse(fs.readFileSync('src/data/questions.json', 'utf8'))
let problems = 0, fixes = 0, total = 0
for (const s of raw) {
  const ex = (await import(`../src/data/explanations/${s.id}.js`)).default
  const nums = new Set(s.questions.map(q => q.n))
  for (const k of Object.keys(ex)) if (!nums.has(Number(k))) { console.log('orphan explanation', s.id, k); problems++ }
  for (const q of s.questions) {
    total++
    const e = ex[q.n]
    const choices = e?.choices || q.choices
    const ans = e?.ans ?? q.answer
    if (!e?.x) { console.log('missing explanation', s.id, q.n); problems++ }
    if (!(ans >= 0 && ans < choices.length)) { console.log('bad answer', s.id, q.n, ans, choices.length); problems++ }
    if (e?.ans != null) { fixes++; if (!e.fix) { console.log('ans override without fix note', s.id, q.n); problems++ } }
    if (q.kind === 'segments' && choices.length < 4) { console.log('few segments', s.id, q.n, choices); problems++ }
  }
}
// Extra practice sets written for the app (src/data/extra/*.js): explanations live inline.
let extra = 0
for (const f of fs.readdirSync('src/data/extra')) {
  const s = (await import(`../src/data/extra/${f}`)).default
  const passages = new Set((s.passages || []).map((p) => p.id))
  const nums = new Set()
  for (const q of s.questions) {
    extra++
    if (nums.has(q.n)) { console.log('duplicate n', s.id, q.n); problems++ }
    nums.add(q.n)
    if (!q.x || !q.t) { console.log('missing explanation/tip', s.id, q.n); problems++ }
    if (!(q.answer >= 0 && q.answer < q.choices.length)) { console.log('bad answer', s.id, q.n); problems++ }
    if (new Set(q.choices).size !== q.choices.length) { console.log('duplicate choices', s.id, q.n); problems++ }
    if (q.passage && !passages.has(q.passage)) { console.log('unknown passage', s.id, q.n, q.passage); problems++ }
  }
}
console.log({ total, fixes, extra, problems })
