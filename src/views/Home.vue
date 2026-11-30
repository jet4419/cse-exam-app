<script setup>
import { computed } from 'vue'
import { GROUPS, SECTIONS, sectionsInGroup, ALL_QUESTIONS, CORRECTED_COUNT } from '../data/bank'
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
  'Your future self will thank you for showing up today.',
  'Success isn\'t luck. It\'s every little effort you put in.'
]
const quote = quotes[new Date().getDate() % quotes.length]
</script>

<template>
  <section class="hero">
    <div class="hero-text">
      <span class="chip brand"><Icon name="Sparkles" :size="14" /> {{ ALL_QUESTIONS.length }} questions · {{ SECTIONS.length }} categories · {{ CORRECTED_COUNT }} answer-key fixes</span>
      <h1>{{ greeting }}{{ state.name ? ', ' + state.name : '' }}!</h1>
      <p class="muted lead">{{ quote }}</p>
      <div class="row actions">
        <RouterLink class="btn primary big" to="/quiz?mode=daily"><Icon name="Zap" :size="18" /> Daily Mix</RouterLink>
        <RouterLink class="btn gold big" to="/exam"><Icon name="GraduationCap" :size="18" /> Mock Exam</RouterLink>
        <RouterLink class="btn big" to="/drills"><Icon name="Sparkles" :size="18" /> Math Drills</RouterLink>
        <RouterLink class="btn big" to="/quiz?mode=lightning"><Icon name="Timer" :size="18" /> Lightning Round</RouterLink>
        <RouterLink v-if="mistakes.length" class="btn big" to="/quiz?mode=mistakes"><Icon name="Bandage" :size="18" /> Fix Mistakes ({{ mistakes.length }})</RouterLink>
      </div>
    </div>
    <div class="hero-goal card">
      <div class="eyebrow">Today's goal</div>
      <ProgressRing :value="goalPct" :size="124" :stroke="11" color="url(#ring-grad)">
        <div><div class="goal-num">{{ todayCount }}<small>/{{ state.dailyGoal }}</small></div><div class="small muted">answered</div></div>
      </ProgressRing>
      <div class="mini-stats">
        <div><span class="tile sm" style="--c: #f97316"><Icon name="Flame" :size="16" /></span><b>{{ streak }}</b><span>streak</span></div>
        <div><span class="tile sm" style="--c: #f59e0b"><Icon name="Star" :size="16" /></span><b>{{ state.xp }}</b><span>XP</span></div>
        <div><span class="tile sm" style="--c: #059669"><Icon name="Target" :size="16" /></span><b>{{ Math.round(overall.accuracy * 100) }}%</b><span>accuracy</span></div>
      </div>
    </div>
  </section>

  <RouterLink to="/learn" class="card learn-banner">
    <span class="tile lg solid" style="--c: #059669"><Icon name="BookOpen" :size="26" /></span>
    <div class="lb-text">
      <b>New to a topic? Learn it first.</b>
      <div class="small muted">{{ LESSON_LIST.length }} short lessons on {{ AREAS.map((a) => a.label.replace(' Ability', '')).join(', ') }} with worked examples, shortcuts and quick checks.</div>
      <div class="lb-progress"><div class="bar"><span :style="{ width: (lessonsDone / LESSON_LIST.length) * 100 + '%', background: 'var(--good)' }" /></div><span class="small muted">{{ lessonsDone }}/{{ LESSON_LIST.length }}</span></div>
    </div>
    <span class="btn primary">{{ nextLesson ? (lessonsDone ? 'Continue' : 'Start learning') : 'Review' }} <Icon name="ArrowRight" :size="16" /></span>
  </RouterLink>

  <section v-for="g in GROUPS" :key="g.id" class="group">
    <div class="group-head">
      <span class="tile solid" :style="{ '--c': g.color }"><Icon :name="g.icon" :size="22" /></span>
      <div>
        <h2>{{ g.label }}</h2>
        <div class="muted small">{{ g.blurb }}</div>
      </div>
    </div>
    <div class="grid grid-3">
      <RouterLink v-for="s in sectionsInGroup(g.id)" :key="s.id" :to="`/section/${s.id}`" class="card sec" :style="{ '--c': g.color }">
        <div class="row sec-top">
          <span class="tile" :style="{ '--c': g.color }"><Icon :name="s.icon" :size="20" /></span>
          <span class="spacer" />
          <span class="stars" :title="`${sectionStats(s).mastered} mastered`">
            <Icon v-for="i in 3" :key="i" name="Star" :size="15" :class="{ on: sectionStats(s).stars >= i }" />
          </span>
        </div>
        <h3>{{ s.name }}</h3>
        <div class="muted small">{{ s.questions.length }} questions · {{ sectionStats(s).seen }} tried</div>
        <div class="bar"><span :style="{ width: sectionStats(s).pct * 100 + '%', background: g.color }" /></div>
      </RouterLink>
    </div>
  </section>

  <section class="card facts">
    <div class="row"><span class="tile" style="--c: #4f46e5"><Icon name="Info" :size="20" /></span><h2>About the Civil Service Exam</h2></div>
    <div class="grid grid-3 fact-grid">
      <div v-for="f in EXAM_FACTS" :key="f.label" class="fact"><small class="muted">{{ f.label }}</small><b>{{ f.value }}</b></div>
    </div>
    <p class="small muted">Coverage: Verbal Ability (English & Filipino), Numerical Ability, Analytical Ability, General Information
      (Philippine Constitution, RA 6713, peace & human rights, environment). Sub-Professional also includes Clerical Operations.
      Always check the latest CSC announcement for official details.</p>
  </section>

  <svg width="0" height="0" style="position: absolute">
    <defs><linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f59e0b" /><stop offset="1" stop-color="#f97316" /></linearGradient></defs>
  </svg>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: 1fr auto; gap: 28px; align-items: center; padding: 18px 0 8px; }
.hero h1 { margin: 14px 0 6px; font-size: clamp(2rem, 4vw, 2.8rem); }
.lead { font-size: 1.08rem; margin: 0; max-width: 52ch; }
.actions { margin-top: 22px; gap: 10px; }
.hero-goal { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px 26px; }
.goal-num { font-size: 1.8rem; font-weight: 800; letter-spacing: -0.02em; }
.goal-num small { font-size: 0.9rem; color: var(--muted); font-weight: 600; }
.mini-stats { display: flex; gap: 18px; text-align: center; }
.mini-stats > div { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.mini-stats b { margin-top: 4px; }
.mini-stats > div > span:last-child { font-size: 0.7rem; color: var(--muted); }
.learn-banner { display: flex; gap: 18px; align-items: center; margin-top: 22px; color: var(--text); transition: transform 0.15s, box-shadow 0.15s; }
.learn-banner:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.lb-text { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.lb-progress { display: flex; align-items: center; gap: 10px; margin-top: 6px; max-width: 360px; }
.lb-progress .bar { flex: 1; height: 6px; }
.group { margin-top: 40px; }
.group-head { display: flex; gap: 14px; align-items: center; margin-bottom: 16px; }
.group-head h2 { margin: 0; }
.sec { color: var(--text); display: flex; flex-direction: column; gap: 6px; transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s; position: relative; overflow: hidden; }
.sec::before { content: ''; position: absolute; inset: 0 0 auto; height: 3px; background: var(--c); opacity: 0.85; }
.sec:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); border-color: color-mix(in srgb, var(--c) 40%, var(--line)); }
.sec h3 { margin: 8px 0 0; }
.sec .bar { margin-top: 10px; height: 6px; }
.stars { display: flex; gap: 2px; color: var(--line); }
.stars .on { color: var(--gold); fill: var(--gold); }
.facts { margin-top: 40px; }
.facts h2 { margin: 0; }
.fact-grid { margin: 16px 0 10px; }
.fact { background: var(--bg-2); border-radius: 14px; padding: 12px 14px; }
.fact small { display: block; }
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; }
  .hero-goal { order: -1; flex-direction: row; flex-wrap: wrap; justify-content: center; }
  .hero-goal .eyebrow { width: 100%; text-align: center; }
  .learn-banner { flex-wrap: wrap; }
  .learn-banner .btn { width: 100%; }
}
</style>
