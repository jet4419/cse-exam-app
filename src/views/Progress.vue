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
  <div class="page-head">
    <span class="tile xl solid"><Icon name="TrendingUp" :size="32" /></span>
    <div><h1>My Progress</h1><p class="muted">Your level, streak, badges and mastery in every category.</p></div>
  </div>

  <div class="grid top">
    <div class="card big-stat">
      <ProgressRing :value="levelInfo.progress" :size="96" :stroke="10">Lv {{ levelInfo.level }}</ProgressRing>
      <div><div class="eyebrow">Level</div><b>{{ levelInfo.title }}</b><div class="small muted">{{ state.xp }} XP · {{ levelInfo.toNext }} XP to next level</div></div>
    </div>
    <div class="card big-stat">
      <ProgressRing :value="overall.seen / overall.total" :size="96" :stroke="10" color="var(--good)">{{ overall.seen }}</ProgressRing>
      <div><div class="eyebrow">Questions tried</div><b>{{ overall.seen }} of {{ overall.total }}</b><div class="small muted">{{ overall.mastered }} currently correct</div></div>
    </div>
    <div class="card big-stat">
      <ProgressRing :value="overall.accuracy" :size="96" :stroke="10" color="var(--gold)">{{ Math.round(overall.accuracy * 100) }}%</ProgressRing>
      <div><div class="eyebrow">Accuracy</div><b class="inline"><Icon name="Flame" :size="17" class="flame" /> {{ streak }}-day streak</b><div class="small muted">Best combo: {{ state.bestCombo }}</div></div>
    </div>
  </div>

  <div class="card">
    <div class="card-title">
      <span class="tile sm" style="--c: #059669"><Icon name="CalendarDays" :size="17" /></span><h2>Last 5 weeks</h2><span class="spacer" />
      <RouterLink v-if="mistakes.length" to="/quiz?mode=mistakes" class="btn small"><Icon name="Bandage" :size="15" /> Fix {{ mistakes.length }} mistakes</RouterLink>
      <RouterLink v-if="state.bookmarks.length" to="/quiz?mode=bookmarks" class="btn small"><Icon name="Bookmark" :size="15" /> Saved ({{ state.bookmarks.length }})</RouterLink>
    </div>
    <div class="heat">
      <span v-for="d in days" :key="d.key" :class="'h' + heat(d.n)" :title="`${d.label}: ${d.n} answered`" />
    </div>
    <div class="legend small muted">Less <span class="h0" /><span class="h1" /><span class="h2" /><span class="h3" /><span class="h4" /> More</div>
  </div>

  <div class="card">
    <div class="card-title"><span class="tile sm" style="--c: #f59e0b"><Icon name="Award" :size="17" /></span><h2>Badges</h2><span class="chip">{{ state.badges.length }} / {{ BADGES.length }}</span></div>
    <div class="badges">
      <div v-for="b in BADGES" :key="b.id" class="badge" :class="{ on: state.badges.includes(b.id) }">
        <span class="tile lg" :class="{ solid: state.badges.includes(b.id) }" style="--c: #f59e0b"><Icon :name="b.icon" :size="24" /></span>
        <b>{{ b.name }}</b><small class="muted">{{ b.desc }}</small>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-title"><span class="tile sm"><Icon name="Target" :size="17" /></span><h2>Mastery by category</h2></div>
    <div v-for="g in GROUPS" :key="g.id" class="mg">
      <div class="row mg-head">
        <b class="inline"><Icon :name="g.icon" :size="17" :style="{ color: g.color }" /> {{ g.label }}</b><span class="spacer" />
        <RouterLink :to="`/quiz?mode=group&group=${encodeURIComponent(g.id)}&count=20`" class="btn small"><Icon name="Shuffle" :size="14" /> Mixed practice (20)</RouterLink>
      </div>
      <RouterLink v-for="s in sectionsInGroup(g.id)" :key="s.id" :to="`/section/${s.id}`" class="mrow">
        <span class="inline"><Icon :name="s.icon" :size="16" class="muted" /> {{ s.name }}</span>
        <div class="bar"><span :style="{ width: sectionStats(s).pct * 100 + '%', background: g.color }" /></div>
        <span class="small muted">{{ sectionStats(s).mastered }}/{{ sectionStats(s).total }}</span>
      </RouterLink>
    </div>
  </div>

  <div class="card">
    <div class="card-title"><span class="tile sm" style="--c: #64748b"><Icon name="Settings" :size="17" /></span><h2>Settings</h2></div>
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
.top { margin: 0 0 20px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
.card + .card { margin-top: 20px; }
.card-title { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
.card-title h2 { margin: 0; font-size: 1.12rem; }
.big-stat { display: flex; gap: 18px; align-items: center; }
.big-stat b { display: block; font-size: 1.05rem; }
.inline { display: inline-flex !important; align-items: center; gap: 6px; }
.flame { color: #f97316; }
.heat { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; max-width: 260px; }
.heat span, .legend span { aspect-ratio: 1; border-radius: 6px; background: var(--bg-2); }
.h1 { background: color-mix(in srgb, var(--good) 28%, var(--bg-2)) !important; }
.h2 { background: color-mix(in srgb, var(--good) 52%, var(--bg-2)) !important; }
.h3 { background: color-mix(in srgb, var(--good) 76%, var(--bg-2)) !important; }
.h4 { background: var(--good) !important; }
.legend { display: flex; align-items: center; gap: 4px; margin-top: 10px; }
.legend span { width: 12px; height: 12px; border-radius: 3px; }
.badges { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; }
.badge { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; padding: 18px 12px; border-radius: 16px; background: var(--bg-2); border: 1px solid transparent; opacity: 0.55; filter: grayscale(1); }
.badge .tile { margin-bottom: 6px; }
.badge.on { filter: none; opacity: 1; background: var(--warn-bg); border-color: color-mix(in srgb, var(--gold) 40%, transparent); }
.mg { margin-top: 16px; }
.mg-head { margin-bottom: 6px; }
.mrow { display: grid; grid-template-columns: 280px 1fr 70px; gap: 12px; align-items: center; padding: 7px 8px; color: var(--text); border-radius: 10px; }
.mrow:hover { background: var(--bg-2); }
.mrow .bar { height: 6px; }
.settings { display: flex; flex-wrap: wrap; gap: 18px; align-items: end; }
.settings label { display: flex; flex-direction: column; gap: 4px; font-size: 0.85rem; font-weight: 600; color: var(--muted); }
.settings label.check { flex-direction: row; align-items: center; gap: 8px; }
.settings input:not([type]), .settings select { padding: 9px 12px; border-radius: 11px; border: 1px solid var(--line); background: var(--card); color: var(--text); font: inherit; font-weight: 500; }
.settings input:focus, .settings select:focus { outline: 2px solid color-mix(in srgb, var(--brand) 40%, transparent); outline-offset: 1px; }
.danger { color: var(--bad); }
.danger:hover { border-color: var(--bad); }
@media (max-width: 640px) { .mrow { grid-template-columns: 1fr 70px; } .mrow .bar { display: none; } }
</style>
