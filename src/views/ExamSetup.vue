<script setup>
import { EXAM_PRESETS } from '../data/exam'
import { state } from '../store'

const history = [...state.exams].reverse().slice(0, 8)
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
</script>

<template>
  <RouterLink to="/" class="small">← Home</RouterLink>
  <h1 class="title">🎓 Mock Exam</h1>
  <p class="muted">Simulate the real thing: timed, no hints, no feedback until you submit. You need <b>80%</b> to pass.
    Afterwards you'll get a score per subject and explanations for every item you missed.</p>

  <div class="grid grid-3">
    <div v-for="(p, key) in EXAM_PRESETS" :key="key" class="card preset">
      <div class="p-icon">{{ p.icon }}</div>
      <h2>{{ p.name }}</h2>
      <p class="muted small">{{ p.desc }}</p>
      <div class="row">
        <span class="chip">📝 {{ p.items }} items</span>
        <span class="chip">⏱️ {{ p.minutes }} min</span>
      </div>
      <RouterLink :to="`/quiz?mode=exam&preset=${key}`" class="btn primary full">Start</RouterLink>
    </div>
  </div>

  <div class="card tips">
    <h2>🧠 Exam-day strategy</h2>
    <ul>
      <li><b>Budget ~1 minute per item.</b> If a question takes longer, flag it 🚩 and come back.</li>
      <li><b>Answer everything.</b> There's no penalty for wrong answers — never leave a blank.</li>
      <li><b>Easy points first:</b> vocabulary, grammar and Constitution items are fast; save long word problems for later.</li>
      <li><b>Eliminate.</b> Removing even one wrong choice raises your odds from 25% to 33%.</li>
      <li><b>Shade carefully.</b> On the real answer sheet, check that item numbers match after skipping.</li>
    </ul>
  </div>

  <div v-if="history.length" class="card">
    <h2>📈 Your recent exams</h2>
    <div v-for="(e, i) in history" :key="i" class="hist">
      <span>{{ EXAM_PRESETS[e.mode]?.name || e.mode }}</span>
      <span class="muted small">{{ fmt(e.date) }}</span>
      <div class="bar"><span :style="{ width: (e.score / e.total) * 100 + '%', background: e.score / e.total >= 0.8 ? 'var(--good)' : 'var(--gold)' }" /></div>
      <b>{{ Math.round((e.score / e.total) * 100) }}%</b>
    </div>
  </div>
</template>

<style scoped>
.title { margin-top: 10px; }
.preset { display: flex; flex-direction: column; gap: 10px; }
.p-icon { font-size: 2.4rem; }
.preset h2 { margin: 0; }
.full { width: 100%; margin-top: auto; }
.tips, .card + .card { margin-top: 20px; }
.tips ul { padding-left: 20px; margin: 0; }
.tips li { margin-bottom: 6px; }
.hist { display: grid; grid-template-columns: 1.3fr 1fr 2fr 50px; gap: 12px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); }
@media (max-width: 640px) { .hist { grid-template-columns: 1fr 1fr; } }
</style>
