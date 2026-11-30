import { SECTION_BY_ID, shuffle } from './bank'

// Approximate blueprints (share of items per category). The real exam's mix may differ.
const PRO = {
  math: 14, datasuff: 6, inductive: 8, numseries: 5, abstract: 6, paragraph: 3,
  synonyms: 6, antonyms: 5, analogy1: 4, analogy2: 4, errors: 7, usage: 5, reading: 8,
  kasingkahulugan: 3, kasalungat: 3, kawikaan: 3, wastonggamit: 3, pagkilala: 3, binasa: 3, pagtatalata: 2,
  constitution: 10, peacehr: 5, logic: 5, datainterp: 4,
}
const SUB = {
  math: 16, datasuff: 2, inductive: 4, alpha: 10,
  synonyms: 7, antonyms: 6, analogy1: 4, analogy2: 3, errors: 8, usage: 7, reading: 6,
  kasingkahulugan: 3, kasalungat: 3, kawikaan: 3, wastonggamit: 4, pagkilala: 3, binasa: 3, pagtatalata: 1,
  constitution: 10,
}

export const EXAM_PRESETS = {
  quick: { name: 'Quick Mock Exam', items: 40, minutes: 40, blueprint: PRO, icon: 'Zap',
           desc: 'A 40-minute taste of every subject. Great for a lunch-break check.' },
  pro: { name: 'Professional Level', items: 170, minutes: 190, blueprint: PRO, icon: 'GraduationCap',
         desc: 'Full-length simulation: 170 items in 3 hours 10 minutes, heavier on analytical ability.' },
  sub: { name: 'Sub-Professional Level', items: 165, minutes: 160, blueprint: SUB, icon: 'ClipboardList',
         desc: 'Full-length simulation: 165 items in 2 hours 40 minutes, includes clerical operations.' },
}

export function buildExam(key) {
  const p = EXAM_PRESETS[key] || EXAM_PRESETS.quick
  const totalWeight = Object.values(p.blueprint).reduce((a, b) => a + b, 0)
  const picked = []
  let remaining = p.items
  const entries = Object.entries(p.blueprint)
  entries.forEach(([sid, w], i) => {
    const n = i === entries.length - 1 ? remaining : Math.round((w / totalWeight) * p.items)
    const qs = SECTION_BY_ID[sid].questions
    const take = shuffle(qs).slice(0, Math.min(n, qs.length, remaining))
    // keep passage questions grouped and in reading order
    take.sort((a, b) => a.index - b.index)
    picked.push(...take)
    remaining -= take.length
  })
  return picked
}
