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
    <div>
      <span class="chip">📚 {{ LESSON_LIST.length }} bite-sized lessons</span>
      <h1>Learn the concepts</h1>
      <p class="muted">Short lessons with worked examples, shortcuts, common traps and quick checks.
        Learn a topic here, then practice it with real exam questions.</p>
      <RouterLink v-if="nextUp" :to="`/learn/${nextUp.id}`" class="btn primary big">
        {{ totalDone ? 'Continue' : 'Start' }}: {{ nextUp.icon }} {{ nextUp.title }} →
      </RouterLink>
      <p v-else class="done-all">🎉 You've finished every lesson. Time for a mock exam!</p>
    </div>
    <ProgressRing :value="totalDone / LESSON_LIST.length" :size="120" :stroke="11" color="var(--good)">
      <div><b class="big-n">{{ totalDone }}</b><small class="muted">/{{ LESSON_LIST.length }}</small><div class="small muted">done</div></div>
    </ProgressRing>
  </section>

  <section v-for="a in AREAS" :key="a.id" class="area">
    <div class="area-head">
      <span class="area-icon" :style="{ background: a.color }">{{ a.icon }}</span>
      <div>
        <h2>{{ a.label }}</h2>
        <div class="muted small">{{ a.blurb }} · {{ doneIn(a) }}/{{ a.lessons.length }} done</div>
      </div>
    </div>
    <div class="grid grid-2">
      <RouterLink v-for="(l, i) in a.lessons" :key="l.id" :to="`/learn/${l.id}`" class="card lesson"
                  :class="{ done: done(l) }" :style="{ '--accent': a.color }">
        <span class="l-icon">{{ l.icon }}</span>
        <div class="l-body">
          <div class="small muted">Lesson {{ i + 1 }} · ⏱ {{ l.minutes }} min · {{ countChecks(l) }} quick checks</div>
          <h3>{{ l.title }}</h3>
          <div class="small muted">{{ l.summary }}</div>
        </div>
        <span class="l-status" :title="done(l) ? 'Completed' : 'Not started'">
          <template v-if="done(l)">✅<small>{{ state.lessons[l.id].score }}/{{ state.lessons[l.id].total }}</small></template>
          <template v-else>›</template>
        </span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.hero { display: flex; gap: 24px; align-items: center; justify-content: space-between; padding: 28px;
  background: radial-gradient(circle at 100% 0, color-mix(in srgb, var(--good) 16%, transparent), transparent 45%), var(--card); }
.hero h1 { margin-top: 12px; }
.hero p { max-width: 60ch; }
.big-n { font-size: 1.7rem; }
.done-all { font-weight: 700; }
.area { margin-top: 32px; }
.area-head { display: flex; gap: 14px; align-items: center; margin-bottom: 14px; }
.area-head h2 { margin: 0; }
.area-icon { width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center; font-size: 1.4rem; }
.lesson { display: flex; gap: 14px; align-items: center; color: var(--text); border-left: 4px solid var(--accent); transition: transform 0.15s, border-color 0.15s; }
.lesson:hover { transform: translateY(-2px); border-color: var(--accent); }
.lesson.done { background: color-mix(in srgb, var(--good-bg) 55%, var(--card)); }
.l-icon { font-size: 1.9rem; }
.l-body { flex: 1; }
.l-body h3 { margin: 2px 0 4px; }
.l-status { font-size: 1.5rem; color: var(--muted); display: flex; flex-direction: column; align-items: center; }
.l-status small { font-size: 0.7rem; font-weight: 700; }
@media (max-width: 700px) { .hero { flex-direction: column-reverse; align-items: stretch; } .hero > :last-child { align-self: center; } }
</style>
