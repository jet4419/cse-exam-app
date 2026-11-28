import raw from './questions.json'

const explanationModules = import.meta.glob('./explanations/*.js', { eager: true })
const EXPL = {}
for (const [path, mod] of Object.entries(explanationModules)) {
  EXPL[path.match(/\/(\w+)\.js$/)[1]] = mod.default
}

export const GROUPS = [
  { id: 'Mathematics', label: 'Numerical Ability', icon: '🧮', color: '#f97316',
    blurb: 'Word problems, operations and data sufficiency' },
  { id: 'English', label: 'Verbal Ability – English', icon: '📘', color: '#3b82f6',
    blurb: 'Vocabulary, analogy, grammar, reading and clerical' },
  { id: 'Filipino', label: 'Verbal Ability – Filipino', icon: '📗', color: '#e11d48',
    blurb: 'Talasalitaan, sawikain, gramatika at pag-unawa' },
  { id: 'General Information', label: 'General Information', icon: '🏛️', color: '#16a34a',
    blurb: 'Philippine Constitution, government and taxation' },
  { id: 'Logic & Reasoning', label: 'Analytical Ability', icon: '🧩', color: '#8b5cf6',
    blurb: 'Number & letter series and abstract reasoning' },
]

const ICONS = {
  math: '➗', datasuff: '⚖️', alpha: '🔤', synonyms: '🟰', antonyms: '↔️', analogy1: '🔗', analogy2: '🔗',
  errors: '🔍', paragraph: '🧱', usage: '✍️', reading: '📖', kasingkahulugan: '🟰', kasalungat: '↔️',
  kawikaan: '💬', wastonggamit: '✍️', pagkilala: '🔍', binasa: '📖', pagtatalata: '🧱',
  constitution: '⚖️', inductive: '🔢', abstract: '🔷',
}

/** Sections with each question merged with its explanation and any answer-key correction. */
export const SECTIONS = raw.map((s) => {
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
      explanation: e.x || '',
      tip: e.t || '',
      fix: e.fix || '',
      passage: q.passage ? passages[q.passage] : null,
    }
  })
  return { ...s, icon: ICONS[s.id] || '📝', questions }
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
