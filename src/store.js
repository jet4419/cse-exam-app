import { reactive, watch, computed } from 'vue'
import { ALL_QUESTIONS, SECTIONS } from './data/bank'
import { LESSON_LIST } from './data/learn/index.js'

const KEY = 'cse-reviewer-v1'

const fresh = () => ({
  xp: 0,
  answers: {}, // qid -> { c: timesCorrect, w: timesWrong, last: boolean }
  bookmarks: [],
  days: {}, // 'YYYY-MM-DD' -> answered count
  bestCombo: 0,
  badges: [],
  exams: [], // { date, mode, score, total }
  lightningBest: 0,
  dailyGoal: 20,
  settings: { sound: true, theme: 'light' },
  name: '',
  lessons: {}, // lessonId -> { date, score, total }
  drills: { done: 0, correct: 0, topics: {} }, // generated math drills (topics: id -> { done, correct })
})

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return saved ? { ...fresh(), ...saved, settings: { ...fresh().settings, ...saved.settings } } : fresh()
  } catch {
    return fresh()
  }
}

export const state = reactive(load())
watch(state, (s) => localStorage.setItem(KEY, JSON.stringify(s)), { deep: true })

export const today = () => new Date().toLocaleDateString('en-CA')

// ---------- levels
export const LEVELS = [
  'Aspiring Applicant', 'Reviewer', 'Diligent Examinee', 'Clerk I', 'Clerk II', 'Administrative Aide',
  'Administrative Officer', 'Section Chief', 'Division Chief', 'Director', 'Undersecretary', 'Secretary',
  'Civil Service Legend',
]
export const levelInfo = computed(() => {
  // level n requires 60 * n * (n + 1) / 2 xp
  let lvl = 0
  while (60 * ((lvl + 1) * (lvl + 2)) / 2 <= state.xp) lvl++
  const base = (60 * lvl * (lvl + 1)) / 2
  const next = (60 * (lvl + 1) * (lvl + 2)) / 2
  return {
    level: lvl + 1,
    title: LEVELS[Math.min(lvl, LEVELS.length - 1)],
    progress: (state.xp - base) / (next - base),
    toNext: next - state.xp,
  }
})

// ---------- streak
export const streak = computed(() => {
  let n = 0
  const d = new Date()
  if (!state.days[today()]) d.setDate(d.getDate() - 1) // today not yet studied: streak still alive from yesterday
  while (state.days[d.toLocaleDateString('en-CA')]) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
})
export const todayCount = computed(() => state.days[today()] || 0)

// ---------- mastery
export function sectionStats(section) {
  const qs = section.questions
  let seen = 0, mastered = 0
  for (const q of qs) {
    const a = state.answers[q.id]
    if (a) { seen++; if (a.last) mastered++ }
  }
  const pct = qs.length ? mastered / qs.length : 0
  const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct >= 0.3 ? 1 : 0
  return { total: qs.length, seen, mastered, pct, stars }
}
export const overall = computed(() => {
  let seen = 0, mastered = 0, correct = 0, wrong = 0
  for (const a of Object.values(state.answers)) {
    seen++; if (a.last) mastered++; correct += a.c; wrong += a.w
  }
  return { seen, mastered, total: ALL_QUESTIONS.length, accuracy: correct + wrong ? correct / (correct + wrong) : 0, correct, wrong }
})
export const mistakes = computed(() => ALL_QUESTIONS.filter((q) => state.answers[q.id] && !state.answers[q.id].last))

// ---------- badges
export const BADGES = [
  { id: 'first', icon: 'Sprout', name: 'First Step', desc: 'Answer your first question', test: () => overall.value.seen >= 1 },
  { id: 'fifty', icon: 'BookOpen', name: 'Bookworm', desc: 'Answer 50 different questions', test: () => overall.value.seen >= 50 },
  { id: 'twohundred', icon: 'Dumbbell', name: 'Grinder', desc: 'Answer 200 different questions', test: () => overall.value.seen >= 200 },
  { id: 'all', icon: 'Map', name: 'Completionist', desc: 'See every question in the bank', test: () => overall.value.seen >= ALL_QUESTIONS.length },
  { id: 'combo5', icon: 'Flame', name: 'On Fire', desc: 'Get a 5-answer combo', test: () => state.bestCombo >= 5 },
  { id: 'combo15', icon: 'Rocket', name: 'Unstoppable', desc: 'Get a 15-answer combo', test: () => state.bestCombo >= 15 },
  { id: 'streak3', icon: 'CalendarCheck', name: 'Habit Forming', desc: 'Study 3 days in a row', test: () => streak.value >= 3 },
  { id: 'streak7', icon: 'CalendarDays', name: 'Week Warrior', desc: 'Study 7 days in a row', test: () => streak.value >= 7 },
  { id: 'goal', icon: 'Target', name: 'Goal Getter', desc: 'Hit your daily goal', test: () => todayCount.value >= state.dailyGoal },
  { id: 'star3', icon: 'Star', name: 'Category Master', desc: 'Earn 3 stars in any category', test: () => SECTIONS.some((s) => sectionStats(s).stars === 3) },
  { id: 'math', icon: 'Calculator', name: 'Number Cruncher', desc: '3 stars in Word Problems', test: () => sectionStats(SECTIONS.find((s) => s.id === 'math')).stars === 3 },
  { id: 'consti', icon: 'Landmark', name: 'Constitutionalist', desc: '3 stars in Philippine Constitution', test: () => sectionStats(SECTIONS.find((s) => s.id === 'constitution')).stars === 3 },
  { id: 'pass', icon: 'GraduationCap', name: 'Passer!', desc: 'Score 80%+ on a mock exam', test: () => state.exams.some((e) => e.score / e.total >= 0.8) },
  { id: 'lightning', icon: 'Zap', name: 'Lightning Fast', desc: 'Score 15+ in a Lightning Round', test: () => state.lightningBest >= 15 },
  { id: 'learner', icon: 'Backpack', name: 'Eager Learner', desc: 'Finish your first lesson', test: () => Object.keys(state.lessons).length >= 1 },
  { id: 'scholar', icon: 'ScrollText', name: 'Scholar', desc: 'Finish 10 lessons', test: () => Object.keys(state.lessons).length >= 10 },
  { id: 'professor', icon: 'School', name: 'Professor', desc: 'Finish every lesson', test: () => LESSON_LIST.every((l) => state.lessons[l.id]) },
  { id: 'fixer', icon: 'Bandage', name: 'Comeback Kid', desc: 'Fix 10 past mistakes', test: () => Object.values(state.answers).filter((a) => a.w > 0 && a.last).length >= 10 },
]

const listeners = []
export const onBadge = (fn) => listeners.push(fn)
export function checkBadges() {
  for (const b of BADGES) {
    if (!state.badges.includes(b.id) && b.test()) {
      state.badges.push(b.id)
      listeners.forEach((fn) => fn(b))
    }
  }
}

/** Record an answer; returns the XP gained. */
export function recordAnswer(q, correct, combo = 0) {
  const a = state.answers[q.id] || { c: 0, w: 0, last: false }
  const firstTimeRight = correct && a.c === 0
  if (correct) a.c++
  else a.w++
  a.last = correct
  state.answers[q.id] = a
  state.days[today()] = (state.days[today()] || 0) + 1
  let gained = 0
  if (correct) {
    gained = 10 + Math.min(combo, 10) * 2 + (firstTimeRight ? 5 : 0)
    state.xp += gained
  } else {
    state.xp += 1 // effort still counts
    gained = 1
  }
  if (combo > state.bestCombo) state.bestCombo = combo
  checkBadges()
  return gained
}

/** Mark a lesson finished; returns XP gained (only the first completion earns XP). */
export function completeLesson(lesson, score, total) {
  const first = !state.lessons[lesson.id]
  const prev = state.lessons[lesson.id]
  state.lessons[lesson.id] = { date: today(), score: Math.max(score, prev?.score ?? 0), total }
  const gained = first ? 20 + score * 5 : 0
  state.xp += gained
  checkBadges()
  return gained
}

/** Record a generated drill answer. Counts toward XP, streak and daily goal, not question mastery. */
export function recordDrill(q, correct, combo = 0) {
  const d = state.drills
  const t = (d.topics[q.topic] ||= { done: 0, correct: 0 })
  d.done++; t.done++
  if (correct) { d.correct++; t.correct++ }
  state.days[today()] = (state.days[today()] || 0) + 1
  const gained = correct ? 8 + Math.min(combo, 10) * 2 : 1
  state.xp += gained
  if (combo > state.bestCombo) state.bestCombo = combo
  checkBadges()
  return gained
}

export function toggleBookmark(id) {
  const i = state.bookmarks.indexOf(id)
  if (i >= 0) state.bookmarks.splice(i, 1)
  else state.bookmarks.push(id)
}

export function resetProgress() {
  Object.assign(state, fresh())
}
