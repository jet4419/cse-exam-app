<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { LESSON_BY_ID, LESSON_LIST, areaOf, countChecks } from '../data/learn/index.js'
import { SECTION_BY_ID } from '../data/bank'
import { state, completeLesson } from '../store'
import { sfx } from '../sound'
import { confetti } from '../confetti'
import LessonBlock from '../components/LessonBlock.vue'
import { TOPICS } from '../data/generators'

const props = defineProps({ id: String })
const lesson = computed(() => LESSON_BY_ID[props.id])
const area = computed(() => lesson.value && areaOf(lesson.value.area))
const total = computed(() => (lesson.value ? countChecks(lesson.value) : 0))

const step = ref(0) // part index; === parts.length means the finish screen
const picks = reactive({}) // "part-block" -> chosen index
const gained = ref(0)

const part = computed(() => lesson.value.parts[step.value])
const finished = computed(() => lesson.value && step.value >= lesson.value.parts.length)
const checksIn = (pi) => lesson.value.parts[pi].b.map((b, bi) => [b, bi]).filter(([b]) => b.check)
const partReady = computed(() => finished.value || checksIn(step.value).every(([, bi]) => picks[`${step.value}-${bi}`] != null))
const score = computed(() => lesson.value.parts.reduce((n, p, pi) =>
  n + p.b.filter((b, bi) => b.check && picks[`${pi}-${bi}`] === b.check.a).length, 0))
const pending = computed(() => finished.value ? 0 : checksIn(step.value).filter(([, bi]) => picks[`${step.value}-${bi}`] == null).length)
const finishIcon = computed(() => (score.value === total.value ? ['Trophy', '#f59e0b'] : score.value >= total.value / 2 ? ['PartyPopper', '#4f46e5'] : ['Dumbbell', '#059669']))

const siblings = computed(() => area.value.lessons)
const nextLesson = computed(() => {
  const i = LESSON_LIST.findIndex((l) => l.id === props.id)
  return LESSON_LIST.slice(i + 1).find((l) => !state.lessons[l.id]) || LESSON_LIST[i + 1]
})
const drillTopics = computed(() => TOPICS.filter((t) => t.lesson === props.id).map((t) => t.id))
const practice = computed(() => lesson.value.practice.map((id) => SECTION_BY_ID[id]).filter(Boolean))

function next() {
  if (!partReady.value) return
  step.value++
  window.scrollTo({ top: 0, behavior: 'smooth' })
  if (finished.value) {
    gained.value = completeLesson(lesson.value, score.value, total.value)
    try { sfx.fanfare(); confetti({ count: score.value === total.value ? 140 : 70 }) } catch { /* no audio/canvas */ }
  }
}
function back() {
  if (step.value > 0) { step.value--; window.scrollTo({ top: 0, behavior: 'smooth' }) }
}
function restart() {
  for (const k of Object.keys(picks)) delete picks[k]
  step.value = 0
  gained.value = 0
}
const onKey = (e) => {
  if (e.key === 'Enter' && !e.target.closest('button, input, select, textarea')) next()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div v-if="lesson" class="lesson" :style="{ '--accent': area.color }">
    <div class="row top">
      <RouterLink to="/learn" class="back"><Icon name="ChevronLeft" :size="16" /> All lessons</RouterLink>
      <span class="spacer" />
      <span class="chip"><Icon :name="area.icon" :size="13" /> {{ area.label }}</span>
    </div>

    <header class="head">
      <span class="tile xl solid" :style="{ '--c': area.color }"><Icon :name="lesson.icon" :size="32" /></span>
      <div>
        <h1>{{ lesson.title }}</h1>
        <div class="meta">
          <span><Icon name="Clock" :size="14" /> {{ lesson.minutes }} min</span>
          <span><Icon name="Layers" :size="14" /> {{ lesson.parts.length }} parts</span>
          <span><Icon name="CircleHelp" :size="14" /> {{ total }} quick checks</span>
          <span v-if="state.lessons[lesson.id]" class="done"><Icon name="CircleCheck" :size="14" /> Completed</span>
        </div>
      </div>
    </header>

    <div class="progress">
      <button v-for="(p, i) in lesson.parts" :key="i" class="seg"
              :class="{ on: i < step || finished, cur: i === step && !finished }"
              :disabled="i > step" :title="p.h" @click="step = i" />
    </div>

    <Transition name="fade" mode="out-in">
      <article v-if="!finished" :key="step" class="card body">
        <div class="part-n">Part {{ step + 1 }} of {{ lesson.parts.length }}</div>
        <h2>{{ part.h }}</h2>
        <LessonBlock v-for="(b, bi) in part.b" :key="`${step}-${bi}`" :block="b"
                     :picked="picks[`${step}-${bi}`] ?? null" @answer="(i) => (picks[`${step}-${bi}`] = i)" />
      </article>

      <article v-else class="card body finish">
        <span class="tile xl solid trophy" :style="{ '--c': finishIcon[1] }"><Icon :name="finishIcon[0]" :size="34" /></span>
        <h2>Lesson complete!</h2>
        <p class="muted">You got <b>{{ score }} / {{ total }}</b> quick checks right.
          <template v-if="gained"> <b class="xp">+{{ gained }} XP</b></template>
          <template v-else> (XP is earned on the first completion.)</template>
        </p>
        <div v-if="practice.length" class="practice">
          <h3><Icon name="Target" :size="18" /> Now practice with real exam questions</h3>
          <div class="row">
            <RouterLink v-for="s in practice" :key="s.id" :to="`/section/${s.id}`" class="btn primary"><Icon :name="s.icon" :size="16" /> {{ s.name }}</RouterLink>
            <RouterLink v-if="drillTopics.length" :to="`/quiz?mode=drill&count=10&topics=${drillTopics.join(',')}`" class="btn"><Icon name="Sparkles" :size="16" /> Drill it with fresh numbers</RouterLink>
          </div>
        </div>
        <div class="row actions">
          <RouterLink v-if="nextLesson" :to="`/learn/${nextLesson.id}`" class="btn">Next: {{ nextLesson.title }} <Icon name="ArrowRight" :size="16" /></RouterLink>
          <button class="btn ghost" @click="restart"><Icon name="RotateCcw" :size="16" /> Review this lesson again</button>
        </div>
      </article>
    </Transition>

    <div v-if="!finished" class="nav row">
      <button class="btn" :disabled="step === 0" @click="back"><Icon name="ArrowLeft" :size="16" /> Back</button>
      <span class="spacer" />
      <span v-if="pending" class="small muted">Answer the quick check{{ pending > 1 ? 's' : '' }} to continue</span>
      <button class="btn primary big" :disabled="!partReady" @click="next">
        <template v-if="step === lesson.parts.length - 1">Finish lesson <Icon name="Check" :size="17" /></template>
        <template v-else>Continue <Icon name="ArrowRight" :size="17" /></template>
      </button>
    </div>

    <aside class="others">
      <div class="eyebrow">More in {{ area.label }}</div>
      <div class="row">
        <RouterLink v-for="l in siblings" :key="l.id" :to="`/learn/${l.id}`" class="chip other" :class="{ cur: l.id === lesson.id, done: state.lessons[l.id] }">
          <Icon :name="state.lessons[l.id] ? 'CircleCheck' : l.icon" :size="13" /> {{ l.title }}
        </RouterLink>
      </div>
    </aside>
  </div>
  <div v-else class="card">Lesson not found. <RouterLink to="/learn">See all lessons</RouterLink></div>
</template>

<style scoped>
.lesson { max-width: 840px; margin: 0 auto; }
.top { margin-bottom: 12px; }
.head { display: flex; gap: 18px; align-items: center; margin-bottom: 18px; }
.head h1 { margin: 0 0 6px; }
.meta { display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 0.85rem; color: var(--muted); }
.meta span { display: inline-flex; align-items: center; gap: 5px; }
.meta .done { color: var(--good); font-weight: 600; }
.progress { display: flex; gap: 6px; margin-bottom: 18px; }
.seg { flex: 1; height: 6px; border: none; border-radius: 99px; background: var(--line); padding: 0; transition: background 0.3s; }
.seg.on { background: var(--accent); }
.seg.cur { background: color-mix(in srgb, var(--accent) 45%, var(--line)); }
.seg:disabled { cursor: default; }
.body { padding: 28px; }
.part-n { text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; font-size: 0.72rem; color: var(--accent); }
.body h2 { margin: 6px 0 16px; font-size: 1.4rem; }
.nav { margin-top: 16px; position: sticky; bottom: 0; padding: 14px 0; background: linear-gradient(transparent, var(--bg) 35%); }
.finish { text-align: center; }
.trophy { margin: 4px auto 12px; animation: pop 0.5s ease; }
.xp { color: #d97706; }
.practice { margin: 22px 0; padding: 18px; border-radius: 16px; background: var(--bg-2); }
.practice h3 { display: flex; align-items: center; justify-content: center; gap: 8px; }
.practice .row, .actions { justify-content: center; }
.others { margin-top: 30px; }
.others .row { margin-top: 10px; gap: 8px; }
.other { color: var(--text); background: var(--card); }
.other:hover { border-color: var(--accent); }
.other.done .icon { color: var(--good); }
.other.cur { background: var(--accent); border-color: var(--accent); color: #fff; }
.other.cur .icon { color: #fff; }
@media (max-width: 640px) { .body { padding: 20px; } .nav .small { display: none; } .head { align-items: flex-start; } }
</style>
