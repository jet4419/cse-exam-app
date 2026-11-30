<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { TOPICS } from '../data/generators'
import { state } from '../store'

const router = useRouter()
const chosen = ref(new Set())
const count = ref(10)
const toggle = (id) => (chosen.value.has(id) ? chosen.value.delete(id) : chosen.value.add(id))
const allOn = computed(() => chosen.value.size === 0)
const stat = (id) => state.drills.topics[id]
const acc = (s) => (s && s.done ? Math.round((s.correct / s.done) * 100) : null)
// topics where accuracy is below 70% after at least 5 tries
const weak = computed(() => TOPICS.filter((t) => { const s = stat(t.id); return s && s.done >= 5 && s.correct / s.done < 0.7 }))

function start(ids = [...chosen.value]) {
  router.push({ path: '/quiz', query: { mode: 'drill', count: count.value, ...(ids.length ? { topics: ids.join(',') } : {}) } })
}
</script>

<template>
  <RouterLink to="/" class="back"><Icon name="ChevronLeft" :size="16" /> Home</RouterLink>
  <div class="page-head">
    <span class="tile xl solid" style="--c: #f97316"><Icon name="Sparkles" :size="32" /></span>
    <div>
      <h1>Unlimited Math Drills</h1>
      <p class="muted">Every question is generated with <b>fresh numbers</b>, so you can't memorize answers. You have to know the method.
        Each one comes with a step-by-step solution and a shortcut.</p>
    </div>
  </div>

  <div class="layout">
    <div class="card">
      <div class="card-title">
        <span class="tile sm" style="--c: #f97316"><Icon name="Calculator" :size="17" /></span>
        <h2>Pick topics</h2><span class="spacer" />
        <button class="btn ghost small" :disabled="allOn" @click="chosen = new Set()">Mix of all</button>
      </div>
      <div class="topics">
        <button v-for="t in TOPICS" :key="t.id" class="topic" :class="{ on: chosen.has(t.id) || allOn, picked: chosen.has(t.id) }" @click="toggle(t.id)">
          <span class="tile sm" style="--c: #f97316"><Icon :name="t.icon" :size="16" /></span>
          <span class="t-label">{{ t.label }}</span>
          <span v-if="acc(stat(t.id)) !== null" class="t-acc" :class="acc(stat(t.id)) >= 70 ? 'good' : 'bad'">{{ acc(stat(t.id)) }}%</span>
          <Icon v-if="chosen.has(t.id)" name="CircleCheck" :size="18" class="t-check" />
        </button>
      </div>
      <p class="small muted hint">{{ allOn ? 'No topic selected: you\'ll get a mix of all 14.' : `${chosen.size} topic${chosen.size > 1 ? 's' : ''} selected.` }}</p>
    </div>

    <div class="card side">
      <div class="card-title"><span class="tile sm"><Icon name="Rocket" :size="17" /></span><h2>Start</h2></div>
      <label class="small muted">How many questions?</label>
      <div class="seg">
        <button v-for="n in [5, 10, 20, 30]" :key="n" :class="{ on: count === n }" @click="count = n">{{ n }}</button>
      </div>
      <button class="btn primary big full" @click="start()"><Icon name="Play" :size="17" /> Start drill</button>
      <button v-if="weak.length" class="btn full" @click="start(weak.map((t) => t.id))">
        <Icon name="Target" :size="16" /> Drill my weak topics ({{ weak.length }})
      </button>
      <div class="stats">
        <div><b>{{ state.drills.done }}</b><span>drills answered</span></div>
        <div><b>{{ state.drills.done ? Math.round((state.drills.correct / state.drills.done) * 100) : 0 }}%</b><span>accuracy</span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: 1.7fr 1fr; gap: 20px; align-items: start; }
.card-title { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.card-title h2 { margin: 0; font-size: 1.12rem; }
.topics { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; }
.topic { display: flex; align-items: center; gap: 10px; text-align: left; padding: 9px 12px; border-radius: 12px; border: 1.5px solid var(--line); background: var(--card); opacity: 0.6; transition: opacity 0.15s, border-color 0.15s, background 0.15s; }
.topic.on { opacity: 1; }
.topic.picked { border-color: #f97316; background: color-mix(in srgb, #f97316 8%, var(--card)); }
.topic:hover { border-color: color-mix(in srgb, #f97316 60%, var(--line)); }
.t-label { flex: 1; font-weight: 600; font-size: 0.9rem; }
.t-acc { font-size: 0.75rem; font-weight: 700; padding: 2px 7px; border-radius: 99px; }
.t-acc.good { background: var(--good-bg); color: var(--good); }
.t-acc.bad { background: var(--bad-bg); color: var(--bad); }
.t-check { color: #f97316; }
.hint { margin: 12px 0 0; }
.side { display: flex; flex-direction: column; gap: 10px; position: sticky; top: 84px; }
.seg { display: flex; gap: 4px; padding: 4px; background: var(--bg-2); border-radius: 12px; }
.seg button { flex: 1; border: none; background: transparent; border-radius: 9px; padding: 7px 0; font-weight: 600; color: var(--muted); }
.seg button.on { background: var(--card); color: var(--text); box-shadow: var(--shadow-sm); }
.full { width: 100%; }
.stats { display: flex; justify-content: space-around; text-align: center; padding-top: 10px; border-top: 1px solid var(--line); margin-top: 4px; }
.stats b { display: block; font-size: 1.3rem; }
.stats span { font-size: 0.75rem; color: var(--muted); }
@media (max-width: 820px) { .layout { grid-template-columns: 1fr; } .side { position: static; } }
</style>
