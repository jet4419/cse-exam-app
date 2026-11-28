<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { LESSON_BY_ID, LESSON_LIST, areaOf, countChecks } from '../data/learn/index.js'
import { SECTION_BY_ID } from '../data/bank'
import { state, completeLesson } from '../store'
import { sfx } from '../sound'
import { confetti } from '../confetti'
import LessonBlock from '../components/LessonBlock.vue'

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

const siblings = computed(() => area.value.lessons)
const nextLesson = computed(() => {
  const i = LESSON_LIST.findIndex((l) => l.id === props.id)
  return LESSON_LIST.slice(i + 1).find((l) => !state.lessons[l.id]) || LESSON_LIST[i + 1]
})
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
      <RouterLink to="/learn" class="small">← All lessons</RouterLink>
      <span class="spacer" />
      <span class="chip">{{ area.icon }} {{ area.label }}</span>
    </div>

    <header class="head">
      <span class="h-icon">{{ lesson.icon }}</span>
      <div>
        <h1>{{ lesson.title }}</h1>
        <div class="muted small">⏱ {{ lesson.minutes }} min · {{ lesson.parts.length }} parts · {{ total }} quick checks
          <span v-if="state.lessons[lesson.id]"> · ✅ completed before</span></div>
      </div>
    </header>

    <div class="progress">
      <button v-for="(p, i) in lesson.parts" :key="i" class="seg"
              :class="{ on: i < step || finished, cur: i === step && !finished }"
              :disabled="i > step" :title="p.h" @click="step = i" />
    </div>

    <Transition name="fade" mode="out-in">
      <article v-if="!finished" :key="step" class="card body">
        <div class="small muted part-n">Part {{ step + 1 }} of {{ lesson.parts.length }}</div>
        <h2>{{ part.h }}</h2>
        <LessonBlock v-for="(b, bi) in part.b" :key="`${step}-${bi}`" :block="b"
                     :picked="picks[`${step}-${bi}`] ?? null" @answer="(i) => (picks[`${step}-${bi}`] = i)" />
      </article>

      <article v-else class="card body finish">
        <div class="trophy">{{ score === total ? '🏆' : score >= total / 2 ? '🎉' : '💪' }}</div>
        <h2>Lesson complete!</h2>
        <p class="muted">You got <b>{{ score }} / {{ total }}</b> quick checks right.
          <template v-if="gained"> <b class="xp">+{{ gained }} XP</b></template>
          <template v-else> (XP is earned on the first completion.)</template>
        </p>
        <div v-if="practice.length" class="practice">
          <h3>🎯 Now practice with real exam questions</h3>
          <div class="row">
            <RouterLink v-for="s in practice" :key="s.id" :to="`/section/${s.id}`" class="btn primary">{{ s.icon }} {{ s.name }}</RouterLink>
          </div>
        </div>
        <div class="row actions">
          <RouterLink v-if="nextLesson" :to="`/learn/${nextLesson.id}`" class="btn">Next lesson: {{ nextLesson.icon }} {{ nextLesson.title }} →</RouterLink>
          <button class="btn ghost" @click="restart">↺ Review this lesson again</button>
        </div>
      </article>
    </Transition>

    <div v-if="!finished" class="nav row">
      <button class="btn" :disabled="step === 0" @click="back">← Back</button>
      <span class="spacer" />
      <span v-if="pending" class="small muted">Answer the quick check{{ pending > 1 ? 's' : '' }} to continue</span>
      <button class="btn primary big" :disabled="!partReady" @click="next">
        {{ step === lesson.parts.length - 1 ? 'Finish lesson ✓' : 'Continue →' }}
      </button>
    </div>

    <aside class="others">
      <h3 class="small muted">More in {{ area.label }}</h3>
      <div class="row">
        <RouterLink v-for="l in siblings" :key="l.id" :to="`/learn/${l.id}`" class="chip other" :class="{ cur: l.id === lesson.id }">
          {{ state.lessons[l.id] ? '✅' : l.icon }} {{ l.title }}
        </RouterLink>
      </div>
    </aside>
  </div>
  <div v-else class="card">Lesson not found. <RouterLink to="/learn">See all lessons</RouterLink></div>
</template>

<style scoped>
.lesson { max-width: 820px; margin: 0 auto; }
.top { margin-bottom: 10px; }
.head { display: flex; gap: 16px; align-items: center; margin-bottom: 14px; }
.h-icon { font-size: 2.6rem; width: 64px; height: 64px; display: grid; place-items: center; border-radius: 18px; background: color-mix(in srgb, var(--accent) 18%, var(--card)); flex: none; }
.head h1 { margin: 0 0 2px; }
.progress { display: flex; gap: 6px; margin-bottom: 16px; }
.seg { flex: 1; height: 8px; border: none; border-radius: 99px; background: var(--bg-2); padding: 0; }
.seg.on { background: var(--accent); }
.seg.cur { background: color-mix(in srgb, var(--accent) 45%, var(--bg-2)); }
.seg:disabled { cursor: default; }
.body { padding: 24px; }
.part-n { text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; font-size: 0.72rem; color: var(--accent); }
.body h2 { margin: 4px 0 14px; }
.nav { margin-top: 16px; position: sticky; bottom: 0; padding: 12px 0; background: linear-gradient(transparent, var(--bg) 30%); }
.finish { text-align: center; }
.trophy { font-size: 4rem; animation: pop 0.5s ease; }
.xp { color: var(--gold); }
.practice { margin: 20px 0; padding: 16px; border-radius: 14px; background: var(--bg-2); }
.practice .row, .actions { justify-content: center; }
.others { margin-top: 26px; }
.other { color: var(--text); }
.other.cur { background: var(--accent); color: #fff; }
@media (max-width: 640px) { .body { padding: 18px; } .nav .small { display: none; } }
</style>
