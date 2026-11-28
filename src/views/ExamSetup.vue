<script setup>
import { EXAM_PRESETS } from '../data/exam'
import { state } from '../store'

const history = [...state.exams].reverse().slice(0, 8)
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
const COLORS = { quick: '#4f46e5', pro: '#f59e0b', sub: '#0ea5e9' }
const TIPS = [
  ['Timer', 'Budget about 1 minute per item.', 'If a question takes longer, flag it and come back.'],
  ['CircleCheck', 'Answer everything.', 'There\'s no penalty for wrong answers, so never leave a blank.'],
  ['Zap', 'Easy points first.', 'Vocabulary, grammar and Constitution items are fast; save long word problems for later.'],
  ['Scissors', 'Eliminate.', 'Removing even one wrong choice raises your odds from 25% to 33%.'],
  ['PenLine', 'Shade carefully.', 'On the real answer sheet, check that item numbers still match after skipping.'],
]
</script>

<template>
  <RouterLink to="/" class="back"><Icon name="ChevronLeft" :size="16" /> Home</RouterLink>
  <div class="page-head">
    <span class="tile xl solid" style="--c: #f59e0b"><Icon name="GraduationCap" :size="32" /></span>
    <div>
      <h1>Mock Exam</h1>
      <p class="muted">Timed, no hints, no feedback until you submit, just like the real thing. You need <b>80%</b> to pass.
        Afterwards you get a score per subject and explanations for every item you missed.</p>
    </div>
  </div>

  <div class="grid grid-3">
    <div v-for="(p, key) in EXAM_PRESETS" :key="key" class="card preset" :style="{ '--c': COLORS[key] }">
      <span class="tile lg" :style="{ '--c': COLORS[key] }"><Icon :name="p.icon" :size="26" /></span>
      <h2>{{ p.name }}</h2>
      <p class="muted small">{{ p.desc }}</p>
      <div class="row facts">
        <span class="chip"><Icon name="FileText" :size="13" /> {{ p.items }} items</span>
        <span class="chip"><Icon name="Clock" :size="13" /> {{ p.minutes }} min</span>
      </div>
      <RouterLink :to="`/quiz?mode=exam&preset=${key}`" class="btn primary full">Start exam <Icon name="ArrowRight" :size="16" /></RouterLink>
    </div>
  </div>

  <div class="card tips">
    <div class="card-title"><span class="tile sm" style="--c: #7c3aed"><Icon name="Brain" :size="17" /></span><h2>Exam-day strategy</h2></div>
    <div class="tip-grid">
      <div v-for="[ic, h, t] in TIPS" :key="h" class="tip-item">
        <Icon :name="ic" :size="18" class="t-icon" />
        <div><b>{{ h }}</b> <span class="muted">{{ t }}</span></div>
      </div>
    </div>
  </div>

  <div v-if="history.length" class="card">
    <div class="card-title"><span class="tile sm" style="--c: #059669"><Icon name="TrendingUp" :size="17" /></span><h2>Your recent exams</h2></div>
    <div v-for="(e, i) in history" :key="i" class="hist">
      <span>{{ EXAM_PRESETS[e.mode]?.name || e.mode }}</span>
      <span class="muted small">{{ fmt(e.date) }}</span>
      <div class="bar"><span :style="{ width: (e.score / e.total) * 100 + '%', background: e.score / e.total >= 0.8 ? 'var(--good)' : 'var(--gold)' }" /></div>
      <b>{{ Math.round((e.score / e.total) * 100) }}%</b>
    </div>
  </div>
</template>

<style scoped>
.preset { display: flex; flex-direction: column; gap: 10px; position: relative; overflow: hidden; transition: transform 0.15s, box-shadow 0.15s; }
.preset:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }
.preset::before { content: ''; position: absolute; inset: 0 0 auto; height: 3px; background: var(--c); }
.preset h2 { margin: 6px 0 0; }
.preset p { margin: 0; }
.facts { gap: 6px; margin-bottom: 6px; }
.full { width: 100%; margin-top: auto; }
.card + .card, .tips { margin-top: 22px; }
.card-title { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.card-title h2 { margin: 0; font-size: 1.12rem; }
.tip-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 10px; }
.tip-item { display: flex; gap: 12px; align-items: flex-start; padding: 12px 14px; border-radius: 14px; background: var(--bg-2); }
.t-icon { color: var(--brand); margin-top: 3px; }
.hist { display: grid; grid-template-columns: 1.3fr 1fr 2fr 50px; gap: 12px; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--line); }
.hist:last-child { border-bottom: none; }
@media (max-width: 640px) { .hist { grid-template-columns: 1fr 1fr; } .page-head { align-items: flex-start; } }
</style>
