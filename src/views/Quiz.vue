<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  SECTION_BY_ID, ALL_QUESTIONS, QUESTION_BY_ID, GROUPS, groupOf, sectionsInGroup, shuffle, shuffleKeepingPassages,
} from '../data/bank'
import { state, recordAnswer, recordDrill, mistakes, checkBadges } from '../store'
import { makeDrill } from '../data/generators'
import { EXAM_PRESETS, buildExam } from '../data/exam'
import { sfx } from '../sound'
import { confetti } from '../confetti'
import QuestionCard from '../components/QuestionCard.vue'
import ProgressRing from '../components/ProgressRing.vue'

const route = useRoute()
const router = useRouter()
const query = route.query
const mode = query.mode || 'section'
const isExam = mode === 'exam'
const isLightning = mode === 'lightning'

// ---------------------------------------------------------------- build the question list
function buildList() {
  if (mode === 'section') {
    const s = SECTION_BY_ID[query.section]
    let qs = s.questions
    if (query.only === 'unseen') qs = qs.filter((q) => !state.answers[q.id])
    if (query.only === 'wrong') qs = qs.filter((q) => state.answers[q.id] && !state.answers[q.id].last)
    if (query.order === 'seq') qs = qs.slice(Number(query.startAt || 0))
    else qs = shuffleKeepingPassages(qs)
    return qs.slice(0, Number(query.count || 10))
  }
  if (mode === 'daily') {
    // up to 3 past mistakes, then new questions, then anything — from every category
    const pool = ALL_QUESTIONS.filter((q) => !q.passage)
    const wrong = shuffle(mistakes.value.filter((q) => !q.passage)).slice(0, 3)
    const unseen = shuffle(pool.filter((q) => !state.answers[q.id]))
    const picked = [...new Set([...wrong, ...unseen, ...shuffle(pool)])].slice(0, 10)
    return shuffle(picked)
  }
  if (mode === 'mistakes') return shuffleKeepingPassages(mistakes.value).slice(0, 25)
  if (mode === 'bookmarks') return state.bookmarks.map((id) => QUESTION_BY_ID[id]).filter(Boolean)
  if (mode === 'group') return shuffleKeepingPassages(sectionsInGroup(query.group).flatMap((s) => s.questions)).slice(0, Number(query.count || 20))
  if (mode === 'lightning') return shuffle(ALL_QUESTIONS.filter((q) => !q.passage && q.kind !== 'image' && q.section !== 'datasuff'))
  if (isExam) return buildExam(query.preset)
  if (mode === 'drill') return makeDrill(String(query.topics || '').split(',').filter(Boolean), Number(query.count || 10))
  return []
}
const list = ref(buildList())
const preset = isExam ? EXAM_PRESETS[query.preset] : null

const title = computed(() => {
  if (mode === 'section') return SECTION_BY_ID[query.section]?.name
  if (mode === 'group') return groupOf(query.group)?.label
  return { daily: 'Daily Mix', mistakes: 'Fix My Mistakes', bookmarks: 'Saved Questions', lightning: 'Lightning Round', exam: preset?.name, drill: 'Unlimited Math Drills' }[mode]
})
const titleIcon = computed(() => {
  if (mode === 'section') return SECTION_BY_ID[query.section]?.icon
  if (mode === 'group') return groupOf(query.group)?.icon
  return { daily: 'Zap', mistakes: 'Bandage', bookmarks: 'Bookmark', lightning: 'Timer', exam: 'GraduationCap', drill: 'Sparkles' }[mode]
})

// ---------------------------------------------------------------- shared state
const idx = ref(0)
const phase = ref(list.value.length ? 'play' : 'empty') // play | done | empty
const q = computed(() => list.value[idx.value])
const answers = ref(list.value.map(() => null)) // selected index per question
const revealed = ref(false)
const combo = ref(0)
const bestCombo = ref(0)
const xpGained = ref(0)
const floaters = ref([])
const hidden = ref([]) // 50/50
const hintShown = ref(false)
const flags = ref(new Set())

function floatXp(text, good = true) {
  const id = Math.random()
  floaters.value.push({ id, text, good })
  setTimeout(() => (floaters.value = floaters.value.filter((f) => f.id !== id)), 900)
}

// ---------------------------------------------------------------- practice / lightning answer
function select(i) {
  if (isExam) {
    answers.value[idx.value] = i
    return
  }
  if (revealed.value) return
  answers.value[idx.value] = i
  revealed.value = true
  const correct = i === q.value.answer
  combo.value = correct ? combo.value + 1 : 0
  bestCombo.value = Math.max(bestCombo.value, combo.value)
  const gained = q.value.generated ? recordDrill(q.value, correct, combo.value) : recordAnswer(q.value, correct, combo.value)
  xpGained.value += gained
  if (correct) {
    sfx.correct(combo.value)
    floatXp(`+${gained} XP`)
    if (combo.value > 0 && combo.value % 5 === 0) confetti({ count: 60 + combo.value * 4 })
    if (isLightning) lightning.score++
  } else {
    sfx.wrong()
    floatXp('+1 XP · keep going', false)
  }
  if (isLightning) setTimeout(next, correct ? 350 : 900)
}

function next() {
  hidden.value = []
  hintShown.value = false
  if (idx.value < list.value.length - 1) {
    idx.value++
    revealed.value = isExam ? false : answers.value[idx.value] !== null
  } else finish()
}
function prev() {
  if (idx.value > 0) { idx.value--; revealed.value = !isExam && answers.value[idx.value] !== null }
}
function goTo(i) { idx.value = i; revealed.value = !isExam && answers.value[i] !== null }

// ---------------------------------------------------------------- lifelines
function fiftyFifty() {
  if (revealed.value || hidden.value.length || state.xp < 5) return
  state.xp -= 5
  const wrong = shuffle(q.value.choices.map((_, i) => i).filter((i) => i !== q.value.answer))
  hidden.value = wrong.slice(0, q.value.choices.length - 2)
  floatXp('−5 XP', false)
}
function showHint() {
  if (revealed.value || hintShown.value || state.xp < 3) return
  state.xp -= 3
  hintShown.value = true
  floatXp('−3 XP', false)
}

// ---------------------------------------------------------------- timers
const timeLeft = ref(isExam ? preset.minutes * 60 : isLightning ? 60 : 0)
const lightning = reactive({ score: 0 })
let timer
onMounted(() => {
  if (isExam || isLightning) {
    timer = setInterval(() => {
      if (phase.value !== 'play') return
      timeLeft.value--
      if (isLightning && timeLeft.value <= 5 && timeLeft.value > 0) sfx.tick()
      if (timeLeft.value <= 0) finish()
    }, 1000)
  }
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => { clearInterval(timer); window.removeEventListener('keydown', onKey) })
const clock = computed(() => {
  const t = Math.max(0, timeLeft.value)
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0')
})

function onKey(e) {
  if (phase.value !== 'play' || e.target.tagName === 'INPUT') return
  const k = e.key.toLowerCase()
  const n = '12345'.indexOf(k) >= 0 ? '12345'.indexOf(k) : 'abcde'.indexOf(k)
  if (n >= 0 && n < (q.value?.choices.length || 0)) { select(n); return }
  if ((k === 'enter' || k === 'arrowright') && (revealed.value || isExam)) { e.preventDefault(); next() }
  if (k === 'arrowleft' && isExam) prev()
}

// ---------------------------------------------------------------- finishing
const results = computed(() => list.value.map((qq, i) => ({ q: qq, selected: answers.value[i], correct: answers.value[i] === qq.answer })))
const answeredResults = computed(() => (isLightning ? results.value.filter((r) => r.selected !== null) : results.value))
const score = computed(() => answeredResults.value.filter((r) => r.correct).length)
const pct = computed(() => (answeredResults.value.length ? score.value / answeredResults.value.length : 0))
const unanswered = computed(() => answers.value.filter((a) => a === null).length)
const byGroup = computed(() => GROUPS.map((g) => {
  const rs = results.value.filter((r) => SECTION_BY_ID[r.q.section].group === g.id)
  return { ...g, total: rs.length, right: rs.filter((r) => r.correct).length }
}).filter((g) => g.total))

function finish() {
  if (phase.value === 'done') return
  if (isExam) {
    if (timeLeft.value > 0 && unanswered.value && !confirm(`You still have ${unanswered.value} unanswered item(s). Submit anyway?`)) return
    results.value.forEach((r) => recordAnswer(r.q, r.correct, 0))
    state.exams.push({ date: new Date().toISOString(), mode: query.preset, score: score.value, total: list.value.length })
  }
  if (isLightning) state.lightningBest = Math.max(state.lightningBest, lightning.score)
  checkBadges()
  phase.value = 'done'
  clearInterval(timer)
  if (pct.value >= 0.8) { sfx.fanfare(); confetti({ count: 200, spread: 1.6 }) }
}

const reviewOpen = ref(null)
const missed = computed(() => results.value.filter((r) => !r.correct && (r.selected !== null || isExam)))
function retryMissed() {
  list.value = missed.value.map((r) => r.q)
  answers.value = list.value.map(() => null)
  idx.value = 0; revealed.value = false; combo.value = 0; xpGained.value = 0
  phase.value = 'play'
}
const verdict = computed(() => {
  const p = pct.value
  if (p >= 0.9) return ['Trophy', 'Outstanding! You\'re exam-ready in this area.', '#f59e0b']
  if (p >= 0.8) return ['GraduationCap', 'Passing score! Keep it consistent.', '#059669']
  if (p >= 0.6) return ['Dumbbell', 'Almost there. Review the explanations below.', '#4f46e5']
  return ['Sprout', 'Good start! Every mistake reviewed is a point gained.', '#10b981']
})
</script>

<template>
  <div class="quiz">
    <!-- EMPTY -->
    <div v-if="phase === 'empty'" class="card center">
      <span class="tile xl solid big-tile" style="--c: #059669"><Icon :name="mode === 'bookmarks' ? 'Bookmark' : 'PartyPopper'" :size="32" /></span>
      <h2>Nothing here yet!</h2>
      <p class="muted">{{ mode === 'mistakes' ? 'No mistakes to fix. Great job!' : mode === 'bookmarks' ? 'Tap "Save" on any question to review it here.' : 'No questions match this filter.' }}</p>
      <RouterLink to="/" class="btn primary">Back home</RouterLink>
    </div>

    <!-- PLAY -->
    <template v-else-if="phase === 'play'">
      <div class="quiz-top card">
        <button class="icon-x" title="Quit" @click="router.back()"><Icon name="X" :size="18" /></button>
        <span class="tile sm"><Icon :name="titleIcon || 'FileText'" :size="17" /></span>
        <div class="qt-title">
          <b>{{ title }}</b>
          <div class="bar"><span :style="{ width: ((idx + (revealed ? 1 : 0)) / list.length) * 100 + '%' }" /></div>
        </div>
        <div v-if="isExam || isLightning" class="clock" :class="{ low: timeLeft < (isLightning ? 10 : 300) }"><Icon name="Clock" :size="16" /> {{ clock }}</div>
        <div v-if="isLightning" class="combo"><Icon name="Zap" :size="16" /> {{ lightning.score }}</div>
        <div v-else-if="!isExam" class="combo" :class="{ hot: combo >= 3 }" title="Combo: consecutive correct answers">
          <Icon name="Flame" :size="16" /> ×{{ combo }}
        </div>
      </div>

      <div class="play-layout" :class="{ exam: isExam }">
        <div class="play-main">
          <div class="floaters">
            <span v-for="f in floaters" :key="f.id" class="floater" :class="{ bad: !f.good }">{{ f.text }}</span>
          </div>
          <QuestionCard :q="q" :number="idx + 1" :selected="answers[idx]" :revealed="revealed"
                        :feedback="!isLightning" :hidden="hidden" :total="isLightning ? 0 : list.length" @select="select" />

          <div v-if="hintShown && !revealed" class="card hint"><Icon name="Lightbulb" :size="17" /> <b>Hint:</b> {{ q.tip || 'Eliminate the choices you know are wrong first.' }}</div>

          <div class="controls row">
            <template v-if="isExam">
              <button class="btn" :disabled="idx === 0" @click="prev"><Icon name="ArrowLeft" :size="16" /> Prev</button>
              <button class="btn" :class="{ flagged: flags.has(idx) }" @click="flags.has(idx) ? flags.delete(idx) : flags.add(idx)">
                <Icon name="Flag" :size="16" /> {{ flags.has(idx) ? 'Flagged' : 'Flag' }}
              </button>
              <span class="spacer" />
              <button v-if="idx < list.length - 1" class="btn primary" @click="next">Next <Icon name="ArrowRight" :size="16" /></button>
              <button v-else class="btn gold" @click="finish">Submit exam</button>
            </template>
            <template v-else-if="!isLightning">
              <button class="btn" :disabled="revealed || !!hidden.length || state.xp < 5" title="Remove wrong choices (costs 5 XP)" @click="fiftyFifty"><Icon name="Scissors" :size="16" /> 50/50 <small>−5 XP</small></button>
              <button class="btn" :disabled="revealed || hintShown || state.xp < 3" title="Show a technique hint (costs 3 XP)" @click="showHint"><Icon name="Lightbulb" :size="16" /> Hint <small>−3 XP</small></button>
              <span class="spacer" />
              <span class="small muted keys"><kbd>1</kbd>–<kbd>5</kbd> or <kbd>A</kbd>–<kbd>E</kbd> · <kbd>Enter</kbd></span>
              <button class="btn primary big" :disabled="!revealed" @click="next">{{ idx < list.length - 1 ? 'Next' : 'See results' }} <Icon name="ArrowRight" :size="17" /></button>
            </template>
          </div>
        </div>

        <aside v-if="isExam" class="card navigator">
          <b class="nav-title"><Icon name="LayoutGrid" :size="16" /> Questions</b>
          <div class="small muted">{{ list.length - unanswered }} / {{ list.length }} answered</div>
          <div class="nav-grid">
            <button v-for="(_, i) in list" :key="i" :class="{ cur: i === idx, done: answers[i] !== null, flag: flags.has(i) }" @click="goTo(i)">{{ i + 1 }}</button>
          </div>
          <button class="btn gold full" @click="finish">Submit exam</button>
        </aside>
      </div>
    </template>

    <!-- DONE -->
    <template v-else>
      <div class="card result">
        <span class="tile xl solid big-tile" :style="{ '--c': verdict[2] }"><Icon :name="verdict[0]" :size="34" /></span>
        <h1>{{ isLightning ? `${lightning.score} correct in 60 seconds!` : `${score} / ${list.length}` }}</h1>
        <p class="muted">{{ isLightning ? `Best: ${state.lightningBest}` : verdict[1] }}</p>
        <div class="row center-row">
          <ProgressRing :value="pct" :size="110" :stroke="11" :color="pct >= 0.8 ? 'var(--good)' : pct >= 0.6 ? 'var(--gold)' : 'var(--bad)'">
            <div>{{ Math.round(pct * 100) }}%<div class="small muted">accuracy</div></div>
          </ProgressRing>
          <div class="res-stats">
            <div v-if="isExam"><b :class="pct >= 0.8 ? 'pass' : 'fail'">{{ pct >= 0.8 ? 'PASSED' : 'NOT YET' }}</b><span>80% needed</span></div>
            <div v-if="!isExam"><b>+{{ xpGained }}</b><span>XP earned</span></div>
            <div v-if="!isExam"><b class="combo-n"><Icon name="Flame" :size="20" /> {{ bestCombo }}</b><span>best combo</span></div>
            <div v-if="isExam"><b>{{ unanswered }}</b><span>unanswered</span></div>
          </div>
        </div>
        <div v-if="isExam" class="breakdown">
          <div v-for="g in byGroup" :key="g.id" class="bd-row">
            <span class="bd-label"><Icon :name="g.icon" :size="16" :style="{ color: g.color }" /> {{ g.label }}</span>
            <div class="bar"><span :style="{ width: (g.right / g.total) * 100 + '%', background: g.color }" /></div>
            <b>{{ g.right }}/{{ g.total }}</b>
          </div>
        </div>
        <div class="row center-row">
          <button v-if="missed.length && !isLightning" class="btn primary" @click="retryMissed"><Icon name="RotateCcw" :size="16" /> Retry the {{ missed.length }} I missed</button>
          <button v-if="isLightning" class="btn primary" @click="router.go(0)"><Icon name="Zap" :size="16" /> Play again</button>
          <button v-if="mode === 'drill'" class="btn primary" @click="router.go(0)"><Icon name="Sparkles" :size="16" /> New set, fresh numbers</button>
          <RouterLink v-if="mode === 'drill'" to="/drills" class="btn">Change topics</RouterLink>
          <RouterLink v-if="mode === 'section'" :to="`/section/${query.section}`" class="btn">Back to category</RouterLink>
          <RouterLink to="/" class="btn">Home</RouterLink>
        </div>
      </div>

      <div v-if="missed.length" class="review">
        <h2 class="review-title"><Icon name="ListChecks" :size="22" /> Review: what to learn from your mistakes</h2>
        <div v-for="(r, i) in missed" :key="r.q.id" class="review-item card">
          <button class="review-head" @click="reviewOpen = reviewOpen === i ? null : i">
            <Icon name="CircleX" :size="18" class="x" />
            <span class="rq">{{ r.q.kind === 'image' ? `Abstract figure #${r.q.n}` : r.q.stem }}</span>
            <Icon :name="reviewOpen === i ? 'ChevronDown' : 'ChevronRight'" :size="18" class="muted" />
          </button>
          <QuestionCard v-if="reviewOpen === i" :q="r.q" :selected="r.selected" revealed feedback />
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.quiz { max-width: 980px; margin: 0 auto; }
.center { text-align: center; }
.big-tile { margin: 0 auto 10px; }
.quiz-top { display: flex; align-items: center; gap: 12px; padding: 10px 14px; margin-bottom: 18px; position: sticky; top: 70px; z-index: 10;
  background: color-mix(in srgb, var(--card) 85%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.icon-x { border: none; background: var(--bg-2); width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; color: var(--muted); }
.icon-x:hover { color: var(--text); }
.qt-title { flex: 1; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.qt-title b { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qt-title .bar { height: 6px; }
.clock, .combo { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-variant-numeric: tabular-nums; background: var(--bg-2); padding: 6px 12px; border-radius: 10px; white-space: nowrap; }
.clock.low { color: var(--bad); background: var(--bad-bg); animation: shake 0.6s infinite; }
.combo { transition: transform 0.2s; color: var(--muted); }
.combo.hot { background: linear-gradient(135deg, #f97316, #f59e0b); color: #fff; transform: scale(1.06); box-shadow: 0 6px 16px -6px #f97316; }
.hint { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.hint .icon { color: #d97706; }
kbd { font: inherit; font-size: 0.72rem; font-weight: 600; padding: 1px 6px; border-radius: 6px; border: 1px solid var(--line); background: var(--card); box-shadow: 0 1px 0 var(--line); }
.nav-title { display: flex; align-items: center; gap: 6px; }
.combo-n { display: inline-flex; align-items: center; gap: 4px; color: #ea580c; }
.bd-label { display: flex; align-items: center; gap: 8px; }
.review-title { display: flex; align-items: center; gap: 10px; }
.review-title .icon { color: var(--brand); }
.play-layout.exam { display: grid; grid-template-columns: 1fr 240px; gap: 16px; align-items: start; }
.play-main { position: relative; }
.floaters { position: absolute; right: 20px; top: 10px; z-index: 5; pointer-events: none; }
.floater { display: block; font-weight: 900; color: var(--good); font-size: 1.2rem; animation: floatUp 0.9s ease forwards; }
.floater.bad { color: var(--muted); font-size: 0.95rem; }
.hint { margin-top: 12px; background: var(--warn-bg); border-color: color-mix(in srgb, var(--gold) 45%, transparent); }
.controls { margin-top: 16px; }
.controls small { opacity: 0.7; font-size: 0.75rem; }
.keys { margin-right: 6px; }
.flagged { border-color: var(--bad); color: var(--bad); }
.navigator { position: sticky; top: 146px; display: flex; flex-direction: column; gap: 10px; }
.nav-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; max-height: 50vh; overflow: auto; padding: 2px; }
.nav-grid button { border: 1px solid var(--line); background: var(--bg-2); border-radius: 8px; padding: 6px 0; font-size: 0.78rem; font-weight: 700; }
.nav-grid button.done { background: color-mix(in srgb, var(--brand) 20%, var(--card)); border-color: var(--brand-2); }
.nav-grid button.flag { border-color: var(--bad); box-shadow: inset 0 0 0 1px var(--bad); }
.nav-grid button.cur { background: linear-gradient(135deg, var(--brand), var(--brand-2)); border-color: transparent; color: #fff; }
.full { width: 100%; }
.result { text-align: center; }
.result h1 { margin: 6px 0; }
.center-row { justify-content: center; margin: 18px 0 6px; gap: 28px; }
.res-stats { display: flex; gap: 24px; }
.res-stats b { display: block; font-size: 1.5rem; }
.res-stats span { font-size: 0.8rem; color: var(--muted); }
.pass { color: var(--good); } .fail { color: var(--bad); }
.breakdown { max-width: 560px; margin: 14px auto; text-align: left; }
.bd-row { display: grid; grid-template-columns: 210px 1fr 50px; gap: 10px; align-items: center; margin-bottom: 8px; font-size: 0.9rem; }
.review { margin-top: 26px; }
.review-item { padding: 0; margin-bottom: 10px; overflow: hidden; }
.review-item :deep(.qcard) { border: none; box-shadow: none; border-top: 1px solid var(--line); border-radius: 0; }
.review-head { display: flex; gap: 12px; width: 100%; text-align: left; border: none; background: none; padding: 14px 18px; align-items: center; }
.review-head .x { color: var(--bad); }
.review-head:hover { background: var(--bg-2); }
.rq { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
@media (max-width: 800px) {
  .play-layout.exam { grid-template-columns: 1fr; }
  .navigator { position: static; }
  .keys { display: none; }
  .bd-row { grid-template-columns: 1fr 1fr 44px; }
}
</style>
