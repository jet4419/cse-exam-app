// Sanity-checks the Learn lessons: ids, practice links, and quick-check answer indexes.
import fs from 'fs'
import { LESSON_LIST, countChecks } from '../src/data/learn/index.js'

const sections = new Set(JSON.parse(fs.readFileSync(new URL('../src/data/questions.json', import.meta.url))).map((s) => s.id))
for (const f of fs.readdirSync(new URL('../src/data/extra/', import.meta.url))) sections.add((await import(`../src/data/extra/${f}`)).default.id)
const problems = []
const ids = new Set()
let checks = 0
for (const l of LESSON_LIST) {
  if (ids.has(l.id)) problems.push(`duplicate id ${l.id}`)
  ids.add(l.id)
  for (const p of l.practice) if (!sections.has(p)) problems.push(`${l.id}: unknown section ${p}`)
  l.parts.forEach((part, i) => part.b.forEach((b, j) => {
    if (b == null) problems.push(`${l.id} part ${i} block ${j} is empty`)
    else if (b.check) {
      const { c, a, q, why } = b.check
      if (!q || !why || !Array.isArray(c) || !(a >= 0 && a < c.length)) problems.push(`${l.id} part ${i} block ${j}: bad check`)
      if (new Set(c).size !== c.length) problems.push(`${l.id} part ${i} block ${j}: duplicate choices`)
    } else if (b.ex && (!b.ex.q || !b.ex.steps?.length || !b.ex.a)) problems.push(`${l.id} part ${i} block ${j}: bad example`)
  }))
  checks += countChecks(l)
}
console.log({ lessons: LESSON_LIST.length, checks, problems })
if (problems.length) process.exit(1)
