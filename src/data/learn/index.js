import numerical from './numerical.js'
import verbal from './verbal.js'
import analytical from './analytical.js'
import general from './general.js'

export const AREAS = [
  { id: 'numerical', label: 'Numerical Ability', icon: 'Calculator', color: '#f97316',
    blurb: 'Operations, fractions, percents, word problems and data sufficiency', lessons: numerical },
  { id: 'verbal', label: 'Verbal Ability', icon: 'BookA', color: '#3b82f6',
    blurb: 'Vocabulary, analogies, grammar, reading and Filipino', lessons: verbal },
  { id: 'analytical', label: 'Analytical Ability', icon: 'Puzzle', color: '#8b5cf6',
    blurb: 'Number & letter series, figure series and logic', lessons: analytical },
  { id: 'general', label: 'General Information', icon: 'Landmark', color: '#16a34a',
    blurb: 'The 1987 Constitution, public accountability, taxation and the economy', lessons: general },
]

export const LESSON_LIST = AREAS.flatMap((a) => a.lessons.map((l) => ({ ...l, area: a.id })))
export const LESSON_BY_ID = Object.fromEntries(LESSON_LIST.map((l) => [l.id, l]))
export const areaOf = (id) => AREAS.find((a) => a.id === id)
export const lessonsForSection = (sectionId) => LESSON_LIST.filter((l) => l.practice.includes(sectionId))
export const countChecks = (lesson) =>
  lesson.parts.reduce((n, p) => n + p.b.filter((b) => b && b.check).length, 0)

/** Minimal, safe inline formatting: **bold**, ==highlight==, ~~strike~~. Newlines are kept by CSS. */
export function fmt(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/==(.+?)==/gs, '<mark>$1</mark>')
    .replace(/~~(.+?)~~/g, '<s>$1</s>')
}

/** A random permutation of 0..n-1. */
export function shuffleIdx(n) {
  const a = [...Array(n).keys()]
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
