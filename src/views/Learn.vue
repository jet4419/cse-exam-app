<script setup>
import { computed } from 'vue'
import { AREAS, LESSON_LIST, countChecks } from '../data/learn/index.js'
import { state } from '../store'
import ProgressRing from '../components/ProgressRing.vue'

const done = (l) => !!state.lessons[l.id]
const doneIn = (a) => a.lessons.filter(done).length
const totalDone = computed(() => LESSON_LIST.filter(done).length)
const nextUp = computed(() => LESSON_LIST.find((l) => !done(l)))
</script>

<template>
  <section class="hero card">
    <div class="hero-text">
      <span class="chip brand"><Icon name="BookOpen" :size="14" /> {{ LESSON_LIST.length }} bite-sized lessons</span>
      <h1>Learn the concepts</h1>
      <p class="muted">Short lessons with worked examples, shortcuts, common traps and quick checks.
        Learn a topic here, then practice it with real exam questions.</p>
      <RouterLink v-if="nextUp" :to="`/learn/${nextUp.id}`" class="btn primary big">
        <Icon name="Play" :size="17" /> {{ totalDone ? 'Continue' : 'Start' }}: {{ nextUp.title }}
      </RouterLink>
      <p v-else class="done-all"><Icon name="PartyPopper" :size="18" /> You've finished every lesson. Time for a mock exam!</p>
    </div>
    <ProgressRing :value="totalDone / LESSON_LIST.length" :size="128" :stroke="11" color="var(--good)">
      <div><b class="big-n">{{ totalDone }}</b><small class="muted">/{{ LESSON_LIST.length }}</small><div class="small muted">completed</div></div>
    </ProgressRing>
  </section>

  <section v-for="a in AREAS" :key="a.id" class="area">
    <div class="area-head">
      <span class="tile solid" :style="{ '--c': a.color }"><Icon :name="a.icon" :size="22" /></span>
      <div>
        <h2>{{ a.label }}</h2>
        <div class="muted small">{{ a.blurb }}</div>
      </div>
      <span class="spacer" />
      <span class="chip">{{ doneIn(a) }} / {{ a.lessons.length }} done</span>
    </div>
    <div class="grid grid-2">
      <RouterLink v-for="(l, i) in a.lessons" :key="l.id" :to="`/learn/${l.id}`" class="card lesson"
                  :class="{ done: done(l) }" :style="{ '--c': a.color }">
        <span class="tile lg" :style="{ '--c': a.color }"><Icon :name="l.icon" :size="24" /></span>
        <div class="l-body">
          <div class="meta"><span>Lesson {{ i + 1 }}</span><span><Icon name="Clock" :size="12" /> {{ l.minutes }} min</span><span><Icon name="CircleHelp" :size="12" /> {{ countChecks(l) }} checks</span></div>
          <h3>{{ l.title }}</h3>
          <div class="small muted">{{ l.summary }}</div>
        </div>
        <span class="l-status" :title="done(l) ? 'Completed' : 'Not started'">
          <template v-if="done(l)"><Icon name="CircleCheck" :size="22" class="ok" /><small>{{ state.lessons[l.id].score }}/{{ state.lessons[l.id].total }}</small></template>
          <Icon v-else name="ChevronRight" :size="20" />
        </span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero { display: flex; gap: 24px; align-items: center; justify-content: space-between; padding: 30px; position: relative; overflow: hidden; }
.hero::after { content: ''; position: absolute; right: -120px; top: -120px; width: 360px; height: 360px; border-radius: 50%; background: radial-gradient(color-mix(in srgb, var(--good) 14%, transparent), transparent 70%); pointer-events: none; }
.hero h1 { margin: 14px 0 6px; }
.hero p { max-width: 60ch; margin: 0 0 18px; }
.big-n { font-size: 1.8rem; }
.done-all { display: flex; align-items: center; gap: 8px; font-weight: 700; color: var(--good); }
.area { margin-top: 36px; }
.area-head { display: flex; gap: 14px; align-items: center; margin-bottom: 16px; }
.area-head h2 { margin: 0; }
.lesson { display: flex; gap: 16px; align-items: center; color: var(--text); padding: 18px; transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s; }
.lesson:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); border-color: color-mix(in srgb, var(--c) 40%, var(--line)); }
.lesson.done { background: linear-gradient(135deg, color-mix(in srgb, var(--good-bg) 70%, var(--card)), var(--card)); }
.l-body { flex: 1; min-width: 0; }
.l-body h3 { margin: 3px 0 3px; }
.meta { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 0.74rem; font-weight: 600; color: var(--muted); }
.meta span { display: inline-flex; align-items: center; gap: 4px; }
.meta span:first-child { color: var(--c); text-transform: uppercase; letter-spacing: 0.05em; }
.l-status { color: var(--muted); display: flex; flex-direction: column; align-items: center; gap: 2px; }
.l-status .ok { color: var(--good); }
.l-status small { font-size: 0.7rem; font-weight: 700; }
@media (max-width: 700px) {
  .hero { flex-direction: column-reverse; align-items: stretch; }
  .hero > :last-child { align-self: center; }
  .area-head .chip { display: none; }
}
</style>
