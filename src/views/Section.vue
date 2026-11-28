<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { SECTION_BY_ID, groupOf } from '../data/bank'
import { LESSONS } from '../data/lessons'
import { state, sectionStats } from '../store'
import ProgressRing from '../components/ProgressRing.vue'
import { lessonsForSection } from '../data/learn/index.js'

const props = defineProps({ id: String })
const router = useRouter()
const section = computed(() => SECTION_BY_ID[props.id])
const group = computed(() => groupOf(section.value.group))
const lesson = computed(() => LESSONS[props.id])
const related = computed(() => lessonsForSection(props.id))
const stats = computed(() => sectionStats(section.value))
const count = ref(10)
const order = ref('shuffle')
const showGuide = ref(true)

const wrongHere = computed(() => section.value.questions.filter((q) => state.answers[q.id] && !state.answers[q.id].last))
const unseen = computed(() => section.value.questions.filter((q) => !state.answers[q.id]))

function start(extra = {}) {
  router.push({ path: '/quiz', query: { mode: 'section', section: props.id, count: count.value, order: order.value, ...extra } })
}
function status(q) {
  const a = state.answers[q.id]
  return !a ? '' : a.last ? 'ok' : 'no'
}
</script>

<template>
  <div v-if="section">
    <RouterLink to="/" class="small">← All categories</RouterLink>
    <div class="head card" :style="{ '--accent': group.color }">
      <span class="big-icon">{{ section.icon }}</span>
      <div class="spacer-flex">
        <span class="chip">{{ group.icon }} {{ group.label }}</span>
        <h1>{{ section.name }}</h1>
        <p class="muted">{{ section.directions }}</p>
      </div>
      <ProgressRing :value="stats.pct" :size="92" :stroke="9" :color="group.color">
        <div>{{ Math.round(stats.pct * 100) }}%<div class="small muted">mastered</div></div>
      </ProgressRing>
    </div>

    <div class="layout">
      <div class="left">
      <div v-if="related.length" class="card related">
        <h2>📚 Learn this topic</h2>
        <div class="rel-list">
          <RouterLink v-for="l in related" :key="l.id" :to="`/learn/${l.id}`" class="rel">
            <span>{{ state.lessons[l.id] ? '✅' : l.icon }}</span><b>{{ l.title }}</b><small class="muted">{{ l.minutes }} min</small>
          </RouterLink>
        </div>
      </div>
      <div class="card guide" v-if="lesson">
        <div class="row">
          <h2>💡 {{ lesson.title }}</h2>
          <span class="spacer" />
          <button class="btn ghost small" @click="showGuide = !showGuide">{{ showGuide ? 'Hide' : 'Show' }}</button>
        </div>
        <ul v-if="showGuide">
          <li v-for="[k, v] in lesson.points" :key="k"><b>{{ k }}.</b> {{ v }}</li>
        </ul>
      </div>
      </div>

      <div class="card start">
        <h2>🚀 Practice</h2>
        <label class="small muted">How many questions?</label>
        <div class="seg">
          <button v-for="n in [5, 10, 20, section.questions.length]" :key="n" :class="{ on: count === n }" @click="count = n">
            {{ n === section.questions.length ? `All ${n}` : n }}
          </button>
        </div>
        <label class="small muted">Order</label>
        <div class="seg">
          <button :class="{ on: order === 'shuffle' }" @click="order = 'shuffle'">🔀 Shuffled</button>
          <button :class="{ on: order === 'seq' }" @click="order = 'seq'">🔢 In order</button>
        </div>
        <button class="btn primary big full" @click="start()">Start practice</button>
        <button v-if="unseen.length && unseen.length < section.questions.length" class="btn full" @click="start({ only: 'unseen' })">
          ✨ New questions only ({{ unseen.length }})
        </button>
        <button v-if="wrongHere.length" class="btn full" @click="start({ only: 'wrong' })">🩹 Retry my mistakes ({{ wrongHere.length }})</button>
      </div>
    </div>

    <div class="card">
      <div class="row">
        <h2>🗺️ Question map</h2><span class="spacer" />
        <span class="small muted"><i class="dot ok" /> correct <i class="dot no" /> needs review <i class="dot" /> not yet</span>
      </div>
      <div class="map">
        <button v-for="(q, i) in section.questions" :key="q.id" :class="['cell', status(q)]"
                :title="q.fix ? 'Answer key corrected' : ''" @click="start({ order: 'seq', startAt: i, count: section.questions.length })">
          {{ i + 1 }}<sup v-if="state.bookmarks.includes(q.id)">🔖</sup>
        </button>
      </div>
    </div>
  </div>
  <div v-else class="card">Category not found. <RouterLink to="/">Go home</RouterLink></div>
</template>

<style scoped>
.head { display: flex; gap: 20px; align-items: center; margin: 12px 0 18px; border-left: 6px solid var(--accent); }
.big-icon { font-size: 3rem; }
.spacer-flex { flex: 1; }
.head h1 { margin: 8px 0 4px; }
.head p { margin: 0; }
.layout { display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; margin-bottom: 18px; align-items: start; }
.left { display: flex; flex-direction: column; gap: 18px; }
.rel-list { display: flex; flex-direction: column; gap: 6px; margin-top: 6px; }
.rel { display: flex; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 10px; background: var(--bg-2); color: var(--text); }
.rel:hover { background: color-mix(in srgb, var(--brand) 10%, var(--bg-2)); }
.rel b { flex: 1; font-weight: 600; }
.guide ul { margin: 8px 0 0; padding-left: 20px; }
.guide li { margin-bottom: 8px; }
.start { display: flex; flex-direction: column; gap: 8px; position: sticky; top: 80px; }
.seg { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
.seg button { border: 1px solid var(--line); background: var(--bg-2); border-radius: 10px; padding: 7px 12px; font-weight: 600; }
.seg button.on { background: var(--brand); color: #fff; border-color: var(--brand); }
[data-theme='dark'] .seg button.on { color: #0b1020; }
.full { width: 100%; }
.map { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 6px; margin-top: 12px; }
.cell { position: relative; border: 1px solid var(--line); background: var(--bg-2); border-radius: 10px; padding: 8px 0; font-weight: 700; font-size: 0.85rem; }
.cell.ok { background: var(--good-bg); border-color: var(--good); color: var(--good); }
.cell.no { background: var(--bad-bg); border-color: var(--bad); color: var(--bad); }
.cell sup { position: absolute; top: -6px; right: -4px; font-size: 0.7rem; }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--bg-2); border: 1px solid var(--line); margin: 0 4px 0 10px; vertical-align: -1px; }
.dot.ok { background: var(--good); } .dot.no { background: var(--bad); }
@media (max-width: 800px) { .layout { grid-template-columns: 1fr; } .start { position: static; } .head { flex-wrap: wrap; } }
</style>
