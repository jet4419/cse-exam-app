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
  <div v-if="section" :style="{ '--c': group.color }">
    <RouterLink to="/" class="back"><Icon name="ChevronLeft" :size="16" /> All categories</RouterLink>
    <div class="head card">
      <span class="tile xl solid" :style="{ '--c': group.color }"><Icon :name="section.icon" :size="32" /></span>
      <div class="head-text">
        <span class="chip"><Icon :name="group.icon" :size="13" /> {{ group.label }}</span>
        <h1>{{ section.name }}</h1>
        <p class="muted">{{ section.directions }}</p>
      </div>
      <ProgressRing :value="stats.pct" :size="96" :stroke="9" :color="group.color">
        <div>{{ Math.round(stats.pct * 100) }}%<div class="small muted">mastered</div></div>
      </ProgressRing>
    </div>

    <div class="layout">
      <div class="left">
        <div v-if="related.length" class="card">
          <div class="card-title"><span class="tile sm" style="--c: #059669"><Icon name="BookOpen" :size="17" /></span><h2>Learn this topic</h2></div>
          <div class="rel-list">
            <RouterLink v-for="l in related" :key="l.id" :to="`/learn/${l.id}`" class="rel">
              <Icon :name="state.lessons[l.id] ? 'CircleCheck' : l.icon" :size="18" :class="state.lessons[l.id] ? 'done' : 'lic'" />
              <b>{{ l.title }}</b><small class="muted">{{ l.minutes }} min</small><Icon name="ChevronRight" :size="16" class="chev" />
            </RouterLink>
          </div>
        </div>
        <div v-if="lesson" class="card guide">
          <div class="card-title">
            <span class="tile sm" style="--c: #f59e0b"><Icon name="Lightbulb" :size="17" /></span>
            <h2>{{ lesson.title }}</h2>
            <span class="spacer" />
            <button class="btn ghost small" @click="showGuide = !showGuide">
              {{ showGuide ? 'Hide' : 'Show' }} <Icon :name="showGuide ? 'ChevronDown' : 'ChevronRight'" :size="15" />
            </button>
          </div>
          <ul v-if="showGuide">
            <li v-for="[k, v] in lesson.points" :key="k"><b>{{ k }}.</b> {{ v }}</li>
          </ul>
        </div>
      </div>

      <div class="card start">
        <div class="card-title"><span class="tile sm"><Icon name="Rocket" :size="17" /></span><h2>Practice</h2></div>
        <label class="small muted">How many questions?</label>
        <div class="seg">
          <button v-for="n in [5, 10, 20, section.questions.length]" :key="n" :class="{ on: count === n }" @click="count = n">
            {{ n === section.questions.length ? `All ${n}` : n }}
          </button>
        </div>
        <label class="small muted">Order</label>
        <div class="seg">
          <button :class="{ on: order === 'shuffle' }" @click="order = 'shuffle'"><Icon name="Shuffle" :size="15" /> Shuffled</button>
          <button :class="{ on: order === 'seq' }" @click="order = 'seq'"><Icon name="ListOrdered" :size="15" /> In order</button>
        </div>
        <button class="btn primary big full" @click="start()"><Icon name="Play" :size="17" /> Start practice</button>
        <button v-if="unseen.length && unseen.length < section.questions.length" class="btn full" @click="start({ only: 'unseen' })">
          <Icon name="Sparkles" :size="16" /> New questions only ({{ unseen.length }})
        </button>
        <RouterLink v-if="section.group === 'Mathematics'" to="/drills" class="btn full"><Icon name="Sparkles" :size="16" /> Unlimited drills (fresh numbers)</RouterLink>
        <button v-if="wrongHere.length" class="btn full" @click="start({ only: 'wrong' })">
          <Icon name="Bandage" :size="16" /> Retry my mistakes ({{ wrongHere.length }})
        </button>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span class="tile sm" style="--c: #64748b"><Icon name="Map" :size="17" /></span><h2>Question map</h2><span class="spacer" />
        <span class="small muted legend"><i class="dot ok" /> correct <i class="dot no" /> needs review <i class="dot" /> not yet</span>
      </div>
      <div class="map">
        <button v-for="(q, i) in section.questions" :key="q.id" :class="['cell', status(q)]"
                :title="q.fix ? 'Answer key corrected' : ''" @click="start({ order: 'seq', startAt: i, count: section.questions.length })">
          {{ i + 1 }}<Icon v-if="state.bookmarks.includes(q.id)" name="Bookmark" :size="11" class="bm-mark" />
        </button>
      </div>
    </div>
  </div>
  <div v-else class="card">Category not found. <RouterLink to="/">Go home</RouterLink></div>
</template>

<style scoped>
.head { display: flex; gap: 20px; align-items: center; margin: 12px 0 20px; padding: 24px; position: relative; overflow: hidden; }
.head::after { content: ''; position: absolute; right: -80px; top: -80px; width: 260px; height: 260px; border-radius: 50%; background: radial-gradient(color-mix(in srgb, var(--c) 16%, transparent), transparent 70%); pointer-events: none; }
.head-text { flex: 1; }
.head h1 { margin: 10px 0 4px; }
.head p { margin: 0; }
.card-title { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap; }
.card-title h2 { margin: 0; font-size: 1.12rem; }
.layout { display: grid; grid-template-columns: 1.6fr 1fr; gap: 20px; margin-bottom: 20px; align-items: start; }
.left { display: flex; flex-direction: column; gap: 20px; }
.rel-list { display: flex; flex-direction: column; gap: 6px; }
.rel { display: flex; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 12px; background: var(--bg-2); color: var(--text); transition: background 0.15s; }
.rel:hover { background: color-mix(in srgb, var(--brand) 9%, var(--bg-2)); }
.rel b { flex: 1; font-weight: 600; font-size: 0.94rem; }
.rel .lic { color: var(--c); }
.rel .done { color: var(--good); }
.rel .chev { color: var(--muted); }
.guide ul { margin: 6px 0 0; padding-left: 20px; }
.guide li { margin-bottom: 8px; }
.start { display: flex; flex-direction: column; gap: 9px; position: sticky; top: 84px; }
.seg { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px; background: var(--bg-2); border-radius: 12px; margin-bottom: 6px; }
.seg button { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: none; background: transparent; border-radius: 9px; padding: 7px 10px; font-weight: 600; font-size: 0.88rem; color: var(--muted); }
.seg button.on { background: var(--card); color: var(--text); box-shadow: var(--shadow-sm); }
.full { width: 100%; }
.legend { display: inline-flex; align-items: center; flex-wrap: wrap; }
.map { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 6px; }
.cell { position: relative; border: 1px solid var(--line); background: var(--bg-2); border-radius: 10px; padding: 8px 0; font-weight: 700; font-size: 0.85rem; color: var(--muted); transition: transform 0.1s, border-color 0.15s; }
.cell:hover { transform: translateY(-1px); border-color: var(--brand); color: var(--text); }
.cell.ok { background: var(--good-bg); border-color: color-mix(in srgb, var(--good) 40%, transparent); color: var(--good); }
.cell.no { background: var(--bad-bg); border-color: color-mix(in srgb, var(--bad) 40%, transparent); color: var(--bad); }
.bm-mark { position: absolute; top: -5px; right: -4px; color: var(--gold); fill: var(--gold); }
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--bg-2); border: 1px solid var(--line); margin: 0 5px 0 12px; }
.dot.ok { background: var(--good); border-color: var(--good); }
.dot.no { background: var(--bad); border-color: var(--bad); }
@media (max-width: 820px) { .layout { grid-template-columns: 1fr; } .start { position: static; } .head { flex-wrap: wrap; } }
</style>
