<script setup>
import { computed } from 'vue'
import { GROUPS, sectionsInGroup } from '../data/bank'
import { state, BADGES, overall, levelInfo, streak, sectionStats, mistakes, resetProgress } from '../store'
import ProgressRing from '../components/ProgressRing.vue'

const days = computed(() => {
  const out = []
  const d = new Date()
  d.setDate(d.getDate() - 34)
  for (let i = 0; i < 35; i++) {
    const key = d.toLocaleDateString('en-CA')
    out.push({ key, n: state.days[key] || 0, label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) })
    d.setDate(d.getDate() + 1)
  }
  return out
})
const heat = (n) => (n === 0 ? 0 : n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4)
function reset() {
  if (confirm('Erase ALL progress, XP and badges? This cannot be undone.')) resetProgress()
}
</script>

<template>
  <h1>📈 My Progress</h1>

  <div class="grid grid-3 top">
    <div class="card big-stat">
      <ProgressRing :value="levelInfo.progress" :size="96" :stroke="10">Lv {{ levelInfo.level }}</ProgressRing>
      <div><b>{{ levelInfo.title }}</b><div class="small muted">{{ state.xp }} XP · {{ levelInfo.toNext }} XP to next level</div></div>
    </div>
    <div class="card big-stat">
      <ProgressRing :value="overall.seen / overall.total" :size="96" :stroke="10" color="var(--good)">{{ overall.seen }}</ProgressRing>
      <div><b>Questions tried</b><div class="small muted">of {{ overall.total }} · {{ overall.mastered }} currently correct</div></div>
    </div>
    <div class="card big-stat">
      <ProgressRing :value="overall.accuracy" :size="96" :stroke="10" color="var(--gold)">{{ Math.round(overall.accuracy * 100) }}%</ProgressRing>
      <div><b>Accuracy</b><div class="small muted">🔥 {{ streak }}-day streak · best combo {{ state.bestCombo }}</div></div>
    </div>
  </div>

  <div class="card">
    <div class="row"><h2>🗓️ Last 5 weeks</h2><span class="spacer" />
      <RouterLink v-if="mistakes.length" to="/quiz?mode=mistakes" class="btn">🩹 Fix {{ mistakes.length }} mistakes</RouterLink>
      <RouterLink v-if="state.bookmarks.length" to="/quiz?mode=bookmarks" class="btn">🔖 Saved ({{ state.bookmarks.length }})</RouterLink>
    </div>
    <div class="heat">
      <span v-for="d in days" :key="d.key" :class="'h' + heat(d.n)" :title="`${d.label}: ${d.n} answered`" />
    </div>
  </div>

  <div class="card">
    <h2>🏅 Badges <span class="muted small">{{ state.badges.length }} / {{ BADGES.length }}</span></h2>
    <div class="badges">
      <div v-for="b in BADGES" :key="b.id" class="badge" :class="{ on: state.badges.includes(b.id) }">
        <span class="b-icon">{{ b.icon }}</span><b>{{ b.name }}</b><small class="muted">{{ b.desc }}</small>
      </div>
    </div>
  </div>

  <div class="card">
    <h2>🎯 Mastery by category</h2>
    <div v-for="g in GROUPS" :key="g.id" class="mg">
      <div class="row mg-head">
        <b>{{ g.icon }} {{ g.label }}</b><span class="spacer" />
        <RouterLink :to="`/quiz?mode=group&group=${encodeURIComponent(g.id)}&count=20`" class="btn small">Mixed practice (20)</RouterLink>
      </div>
      <RouterLink v-for="s in sectionsInGroup(g.id)" :key="s.id" :to="`/section/${s.id}`" class="mrow">
        <span>{{ s.icon }} {{ s.name }}</span>
        <div class="bar"><span :style="{ width: sectionStats(s).pct * 100 + '%', background: g.color }" /></div>
        <span class="small muted">{{ sectionStats(s).mastered }}/{{ sectionStats(s).total }}</span>
      </RouterLink>
    </div>
  </div>

  <div class="card">
    <h2>⚙️ Settings</h2>
    <div class="settings">
      <label>Your name <input v-model.trim="state.name" placeholder="e.g. Juan" maxlength="24" /></label>
      <label>Daily goal
        <select v-model.number="state.dailyGoal"><option v-for="n in [10, 20, 30, 50, 80]" :key="n" :value="n">{{ n }} questions</option></select>
      </label>
      <label class="check"><input type="checkbox" v-model="state.settings.sound" /> Sound effects</label>
      <button class="btn danger" @click="reset">Reset all progress</button>
    </div>
  </div>
</template>

<style scoped>
.top { margin: 14px 0 18px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
.card + .card { margin-top: 18px; }
.big-stat { display: flex; gap: 16px; align-items: center; }
.heat { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; max-width: 360px; margin-top: 10px; }
.heat span { aspect-ratio: 1; border-radius: 5px; background: var(--bg-2); }
.heat .h1 { background: color-mix(in srgb, var(--good) 30%, var(--bg-2)); }
.heat .h2 { background: color-mix(in srgb, var(--good) 55%, var(--bg-2)); }
.heat .h3 { background: color-mix(in srgb, var(--good) 80%, var(--bg-2)); }
.heat .h4 { background: var(--good); }
.badges { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
.badge { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 2px; padding: 14px 10px; border-radius: 14px; background: var(--bg-2); filter: grayscale(1); opacity: 0.5; }
.badge.on { filter: none; opacity: 1; background: var(--warn-bg); border: 1px solid var(--gold); }
.b-icon { font-size: 2rem; }
.mg { margin-top: 14px; }
.mg-head { margin-bottom: 6px; }
.mrow { display: grid; grid-template-columns: 260px 1fr 70px; gap: 12px; align-items: center; padding: 6px 4px; color: var(--text); border-radius: 8px; }
.mrow:hover { background: var(--bg-2); }
.btn.small { padding: 6px 12px; font-size: 0.85rem; }
.settings { display: flex; flex-wrap: wrap; gap: 18px; align-items: end; }
.settings label { display: flex; flex-direction: column; gap: 4px; font-size: 0.85rem; color: var(--muted); }
.settings label.check { flex-direction: row; align-items: center; }
.settings input:not([type]), .settings select { padding: 8px 10px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); color: var(--text); font: inherit; }
.danger { color: var(--bad); border-color: var(--bad); }
@media (max-width: 640px) { .mrow { grid-template-columns: 1fr 70px; } .mrow .bar { display: none; } }
</style>
