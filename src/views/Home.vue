<script setup>
import { computed } from 'vue'
import { GROUPS, sectionsInGroup, ALL_QUESTIONS, CORRECTED_COUNT } from '../data/bank'
import { state, sectionStats, todayCount, overall, mistakes, streak, levelInfo } from '../store'
import { EXAM_FACTS } from '../data/lessons'
import ProgressRing from '../components/ProgressRing.vue'
import { AREAS, LESSON_LIST } from '../data/learn/index.js'

const lessonsDone = computed(() => LESSON_LIST.filter((l) => state.lessons[l.id]).length)
const nextLesson = computed(() => LESSON_LIST.find((l) => !state.lessons[l.id]))

const hour = new Date().getHours()
const greeting = hour < 12 ? 'Magandang umaga' : hour < 18 ? 'Magandang hapon' : 'Magandang gabi'
const goalPct = computed(() => todayCount.value / state.dailyGoal)

const quotes = [
  'Small daily wins add up to a passing score. Kaya mo \'yan!',
  'Pasado is a habit, not luck. One more set today?',
  'Every mistake you review is a point you won\'t lose on exam day.',
  '80% is the goal — and you are building it one question at a time.',
]
const quote = quotes[new Date().getDate() % quotes.length]
</script>

<template>
  <section class="hero card">
    <div class="hero-text">
      <span class="chip">{{ ALL_QUESTIONS.length }} questions · 21 categories · {{ CORRECTED_COUNT }} answer-key fixes</span>
      <h1>{{ greeting }}{{ state.name ? ', ' + state.name : '' }}! 👋</h1>
      <p class="muted">{{ quote }}</p>
      <div class="row actions">
        <RouterLink class="btn primary big" to="/quiz?mode=daily">⚡ Daily Mix (10)</RouterLink>
        <RouterLink class="btn gold big" to="/exam">🎓 Mock Exam</RouterLink>
        <RouterLink class="btn big" to="/quiz?mode=lightning">⏱️ Lightning Round</RouterLink>
        <RouterLink v-if="mistakes.length" class="btn big" to="/quiz?mode=mistakes">🩹 Fix Mistakes ({{ mistakes.length }})</RouterLink>
      </div>
    </div>
    <div class="hero-goal">
      <ProgressRing :value="goalPct" :size="130" :stroke="12" color="var(--gold)">
        <div><div class="goal-num">{{ todayCount }}<small>/{{ state.dailyGoal }}</small></div><div class="small muted">today</div></div>
      </ProgressRing>
      <div class="mini-stats">
        <div><b>🔥 {{ streak }}</b><span>day streak</span></div>
        <div><b>⭐ {{ state.xp }}</b><span>total XP</span></div>
        <div><b>🎯 {{ Math.round(overall.accuracy * 100) }}%</b><span>accuracy</span></div>
      </div>
      <div class="small muted">Lv {{ levelInfo.level }} · {{ levelInfo.title }}</div>
    </div>
  </section>

  <RouterLink to="/learn" class="card learn-banner">
    <span class="lb-icon">📚</span>
    <div class="lb-text">
      <b>New to a topic? Learn it first.</b>
      <div class="small muted">{{ LESSON_LIST.length }} short lessons on {{ AREAS.map((a) => a.label.replace(' Ability', '')).join(', ') }}: worked examples, shortcuts and quick checks.</div>
      <div class="bar"><span :style="{ width: (lessonsDone / LESSON_LIST.length) * 100 + '%', background: 'var(--good)' }" /></div>
    </div>
    <span class="btn primary">{{ nextLesson ? (lessonsDone ? 'Continue' : 'Start learning') : 'Review' }} →</span>
  </RouterLink>

  <section v-for="g in GROUPS" :key="g.id" class="group">
    <div class="group-head">
      <span class="group-icon" :style="{ background: g.color }">{{ g.icon }}</span>
      <div>
        <h2>{{ g.label }}</h2>
        <div class="muted small">{{ g.blurb }}</div>
      </div>
    </div>
    <div class="grid grid-3">
      <RouterLink v-for="s in sectionsInGroup(g.id)" :key="s.id" :to="`/section/${s.id}`" class="card sec" :style="{ '--accent': g.color }">
        <div class="row sec-top">
          <span class="sec-icon">{{ s.icon }}</span>
          <span class="spacer" />
          <span class="stars" :title="`${sectionStats(s).mastered} mastered`">
            <span v-for="i in 3" :key="i" :class="{ on: sectionStats(s).stars >= i }">★</span>
          </span>
        </div>
        <h3>{{ s.name }}</h3>
        <div class="muted small">{{ s.questions.length }} questions · {{ sectionStats(s).seen }} tried</div>
        <div class="bar"><span :style="{ width: sectionStats(s).pct * 100 + '%', background: g.color }" /></div>
      </RouterLink>
    </div>
  </section>

  <section class="card facts">
    <h2>📋 About the Civil Service Exam</h2>
    <div class="grid grid-3">
      <div v-for="f in EXAM_FACTS" :key="f.label" class="fact"><small class="muted">{{ f.label }}</small><b>{{ f.value }}</b></div>
    </div>
    <p class="small muted">Coverage: Verbal Ability (English & Filipino), Numerical Ability, Analytical Ability, General Information
      (Philippine Constitution, RA 6713, peace & human rights, environment). Sub-Professional also includes Clerical Operations.
      Always check the latest CSC announcement for official details.</p>
  </section>
</template>

<style scoped>
.hero { display: flex; gap: 28px; align-items: center; justify-content: space-between; padding: 28px;
  background: radial-gradient(circle at 100% 0, color-mix(in srgb, var(--gold) 18%, transparent), transparent 45%),
              radial-gradient(circle at 0 100%, color-mix(in srgb, var(--brand) 14%, transparent), transparent 50%), var(--card); }
.hero h1 { margin-top: 12px; }
.actions { margin-top: 18px; }
.hero-goal { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.goal-num { font-size: 1.8rem; font-weight: 900; }
.goal-num small { font-size: 0.9rem; color: var(--muted); }
.mini-stats { display: flex; gap: 16px; text-align: center; }
.mini-stats span { display: block; font-size: 0.72rem; color: var(--muted); }
.group { margin-top: 34px; }
.learn-banner { display: flex; gap: 16px; align-items: center; margin-top: 18px; color: var(--text); border-left: 5px solid var(--good); transition: transform 0.15s; }
.learn-banner:hover { transform: translateY(-2px); }
.lb-icon { font-size: 2.2rem; }
.lb-text { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.lb-text .bar { max-width: 320px; margin-top: 4px; }
@media (max-width: 640px) { .learn-banner { flex-wrap: wrap; } .learn-banner .btn { width: 100%; } }
.group-head { display: flex; gap: 14px; align-items: center; margin-bottom: 14px; }
.group-head h2 { margin: 0; }
.group-icon { width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center; font-size: 1.4rem; }
.sec { color: var(--text); display: flex; flex-direction: column; gap: 6px; transition: transform 0.15s, border-color 0.15s; border-top: 4px solid var(--accent); }
.sec:hover { transform: translateY(-3px); border-color: var(--accent); }
.sec h3 { margin: 4px 0 0; }
.sec .bar { margin-top: 8px; }
.sec-icon { font-size: 1.6rem; }
.stars span { color: var(--line); font-size: 1.1rem; }
.stars span.on { color: var(--gold); }
.facts { margin-top: 34px; }
.fact { background: var(--bg-2); border-radius: 12px; padding: 12px 14px; }
.fact small { display: block; }
@media (max-width: 760px) { .hero { flex-direction: column; align-items: stretch; } .hero-goal { order: -1; } }
</style>
