import raw from './questions.json'
import logic from './extra/logic.js'
import datainterp from './extra/datainterp.js'
import peacehr from './extra/peacehr.js'
import numseries from './extra/numseries.js'

// Extra practice sets (src/data/extra): numseries comes from the Number Series PDF; the rest were written for this app. Explanations are inline.
const EXTRA = [numseries, datainterp, logic, peacehr].map((s) => ({ ...s, extra: true }))

const explanationModules = import.meta.glob('./explanations/*.js', { eager: true })
const EXPL = {}
for (const [path, mod] of Object.entries(explanationModules)) {
  EXPL[path.match(/\/(\w+)\.js$/)[1]] = mod.default
}

export const GROUPS = [
  { id: 'Mathematics', label: 'Numerical Ability', icon: 'Calculator', color: '#f97316',
    blurb: 'Word problems, operations and data sufficiency' },
  { id: 'English', label: 'Verbal Ability – English', icon: 'BookA', color: '#3b82f6',
    blurb: 'Vocabulary, analogy, grammar, reading and clerical' },
  { id: 'Filipino', label: 'Verbal Ability – Filipino', icon: 'BookType', color: '#e11d48',
    blurb: 'Talasalitaan, sawikain, gramatika at pag-unawa' },
  { id: 'General Information', label: 'General Information', icon: 'Landmark', color: '#16a34a',
    blurb: 'Philippine Constitution, government and taxation' },
  { id: 'Logic & Reasoning', label: 'Analytical Ability', icon: 'Puzzle', color: '#8b5cf6',
    blurb: 'Number & letter series and abstract reasoning' },
]

const ICONS = {
  math: 'Divide', datasuff: 'Scale', alpha: 'ArrowDownAZ', synonyms: 'Equal', antonyms: 'ArrowLeftRight',
  analogy1: 'Link2', analogy2: 'Link2', errors: 'SearchCheck', paragraph: 'ListOrdered', usage: 'PenLine',
  reading: 'BookOpen', kasingkahulugan: 'Equal', kasalungat: 'ArrowLeftRight', kawikaan: 'MessageSquareQuote',
  wastonggamit: 'SpellCheck', pagkilala: 'SearchCheck', binasa: 'BookOpen', pagtatalata: 'ListOrdered',
  constitution: 'ScrollText', inductive: 'Binary', abstract: 'Shapes',
  datainterp: 'ChartColumn', logic: 'Network', peacehr: 'Handshake', numseries: 'TrendingUp',
}

/** Sections with each question merged with its explanation and any answer-key correction. */
export const SECTIONS = [...raw, ...EXTRA].map((s) => {
  const ex = EXPL[s.id] || {}
  const passages = Object.fromEntries((s.passages || []).map((p) => [p.id, p]))
  const questions = s.questions.map((q, i) => {
    const e = ex[q.n] || {}
    const choices = e.choices || q.choices
    return {
      ...q,
      id: `${s.id}-${q.n}`,
      section: s.id,
      kind: s.kind,
      index: i,
      choices,
      answer: e.ans ?? q.answer,
      sourceAnswer: e.ans != null ? q.answer : null,
      explanation: e.x || q.x || '',
      tip: e.t || q.t || '',
      fix: e.fix || q.fix || '',
      passage: q.passage ? passages[q.passage] : null,
    }
  })
  return { ...s, icon: ICONS[s.id] || 'FileText', questions }
})

export const SECTION_BY_ID = Object.fromEntries(SECTIONS.map((s) => [s.id, s]))
export const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.questions)
export const QUESTION_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]))
export const sectionsInGroup = (gid) => SECTIONS.filter((s) => s.group === gid)
export const groupOf = (gid) => GROUPS.find((g) => g.id === gid)

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Questions that share a passage stay together and in order. */
export function shuffleKeepingPassages(questions) {
  const blocks = []
  const byPassage = {}
  for (const q of questions) {
    if (q.passage) {
      const key = q.section + q.passage.id
      if (!byPassage[key]) { byPassage[key] = []; blocks.push(byPassage[key]) }
      byPassage[key].push(q)
    } else blocks.push([q])
  }
  return shuffle(blocks).flat()
}

export const CORRECTED_COUNT = ALL_QUESTIONS.filter((q) => q.fix).length
