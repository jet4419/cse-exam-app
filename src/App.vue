<script setup>
import { ref, watchEffect } from 'vue'
import { state, levelInfo, streak, onBadge, checkBadges } from './store'
import { sfx } from './sound'
import { confetti } from './confetti'

watchEffect(() => document.documentElement.setAttribute('data-theme', state.settings.theme))

const toasts = ref([])
onBadge((b) => {
  const id = Math.random()
  toasts.value.push({ ...b, key: id })
  setTimeout(() => (toasts.value = toasts.value.filter((t) => t.key !== id)), 4200)
  try { sfx.fanfare(); confetti({ count: 80 }) } catch { /* audio/canvas unavailable */ }
})
checkBadges()
</script>

<template>
  <header class="topbar">
    <div class="container row bar-row">
      <RouterLink to="/" class="logo">
        <span class="logo-mark"><Icon name="BadgeCheck" :size="22" :stroke="2.4" /></span>
        <span class="logo-text"><b>Pasado Ka!</b><small>CSE Reviewer</small></span>
      </RouterLink>
      <nav class="nav-links">
        <RouterLink to="/" class="nav-link" exact-active-class="active"><Icon name="LayoutGrid" :size="17" /><span>Practice</span></RouterLink>
        <RouterLink to="/learn" class="nav-link" active-class="active"><Icon name="BookOpen" :size="17" /><span>Learn</span></RouterLink>
        <RouterLink to="/exam" class="nav-link hide-sm" active-class="active"><Icon name="GraduationCap" :size="17" /><span>Mock Exam</span></RouterLink>
      </nav>
      <div class="spacer" />
      <RouterLink to="/progress" class="stat" :class="{ lit: streak }" title="Daily streak">
        <Icon name="Flame" :size="17" /><b>{{ streak }}</b>
      </RouterLink>
      <RouterLink to="/progress" class="level" :title="`${levelInfo.toNext} XP to next level`">
        <span class="lvl">Lv {{ levelInfo.level }}</span>
        <span class="lvl-info">
          <small>{{ levelInfo.title }}</small>
          <span class="bar"><span :style="{ width: levelInfo.progress * 100 + '%' }" /></span>
        </span>
      </RouterLink>
      <button class="icon-btn" :title="state.settings.sound ? 'Mute sounds' : 'Unmute sounds'"
              @click="state.settings.sound = !state.settings.sound">
        <Icon :name="state.settings.sound ? 'Volume2' : 'VolumeX'" :size="18" />
      </button>
      <button class="icon-btn" title="Toggle dark mode"
              @click="state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark'">
        <Icon :name="state.settings.theme === 'dark' ? 'Sun' : 'Moon'" :size="18" />
      </button>
    </div>
  </header>

  <main class="container main">
    <RouterView v-slot="{ Component, route }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
  </main>

  <footer class="container footer muted small">
    Questions sourced from the <i>Civil Service Exam Reviewer for Professional and Sub-Professional Levels</i>.
    Explanations, techniques and answer-key corrections added for learning. Progress is saved in this browser.
  </footer>

  <div class="toasts">
    <div v-for="t in toasts" :key="t.key" class="toast">
      <span class="tile solid" style="--c: #f59e0b"><Icon :name="t.icon" :size="22" /></span>
      <div><small>Badge unlocked</small><b>{{ t.name }}</b><div class="small muted">{{ t.desc }}</div></div>
    </div>
  </div>
</template>

<style scoped>
.topbar {
  position: sticky; top: 0; z-index: 50;
  background: color-mix(in srgb, var(--card) 78%, transparent);
  backdrop-filter: saturate(1.6) blur(14px);
  -webkit-backdrop-filter: saturate(1.6) blur(14px);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 80%, transparent);
}
.bar-row { padding: 10px 20px; flex-wrap: nowrap; gap: 10px; }
.logo { display: flex; align-items: center; gap: 10px; color: var(--text); }
.logo-mark {
  width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; color: #fff;
  background: linear-gradient(135deg, var(--brand), var(--brand-2));
  box-shadow: 0 8px 18px -8px color-mix(in srgb, var(--brand) 80%, transparent);
}
[data-theme='dark'] .logo-mark { color: #0b0f1a; }
.logo-text b { display: block; font-size: 1.02rem; font-weight: 800; letter-spacing: -0.02em; white-space: nowrap; }
.logo-text small { display: block; color: var(--muted); font-size: 0.7rem; margin-top: -3px; font-weight: 500; }
.nav-links { display: flex; gap: 2px; margin-left: 14px; padding: 4px; border-radius: 12px; background: var(--bg-2); }
.nav-link { display: flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 9px; color: var(--muted); font-weight: 600; font-size: 0.9rem; white-space: nowrap; transition: background 0.15s, color 0.15s; }
.nav-link:hover { color: var(--text); }
.nav-link.active { background: var(--card); color: var(--text); box-shadow: var(--shadow-sm); }
.nav-link.active .icon { color: var(--brand); }
.stat { display: flex; align-items: center; gap: 5px; color: var(--muted); padding: 7px 11px; border-radius: 11px; background: var(--bg-2); font-size: 0.92rem; }
.stat.lit { color: #ea580c; background: color-mix(in srgb, #f97316 13%, transparent); }
.stat b { color: var(--text); }
.level { display: flex; align-items: center; gap: 9px; color: var(--text); }
.lvl { white-space: nowrap; background: linear-gradient(135deg, var(--brand), var(--brand-2)); color: #fff; font-weight: 800; font-size: 0.78rem; padding: 5px 9px; border-radius: 9px; }
[data-theme='dark'] .lvl { color: #0b0f1a; }
.lvl-info { display: flex; flex-direction: column; width: 130px; gap: 4px; }
.lvl-info small { font-size: 0.72rem; color: var(--muted); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lvl-info .bar { height: 6px; }
.icon-btn { border: 1px solid transparent; background: var(--bg-2); width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center; color: var(--muted); transition: color 0.15s, border-color 0.15s; }
.icon-btn:hover { color: var(--text); border-color: var(--line); }
.main { padding-top: 26px; padding-bottom: 48px; min-height: 70vh; }
.footer { padding-bottom: 32px; text-align: center; }
.toasts { position: fixed; right: 18px; top: 74px; pointer-events: none; display: flex; flex-direction: column; gap: 10px; z-index: 100; }
.toast {
  display: flex; gap: 12px; align-items: center; min-width: 270px;
  background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 12px 16px; box-shadow: var(--shadow-lg);
  animation: pop 0.4s ease;
}
.toast small { display: block; color: #d97706; font-weight: 700; text-transform: uppercase; font-size: 0.68rem; letter-spacing: 0.06em; }
.toast b { display: block; }
@media (max-width: 900px) { .lvl-info { display: none; } .hide-sm { display: none; } }
@media (max-width: 640px) {
  .logo-text { display: none; }
  .nav-links { margin-left: 0; }
  .nav-link { padding: 6px 9px; font-size: 0.84rem; gap: 5px; }
  .bar-row { gap: 6px; padding: 10px 12px; }
  .stat { padding: 7px 9px; }
  .icon-btn { width: 34px; height: 34px; }
}
@media (max-width: 400px) { .logo { display: none; } }
@media (max-width: 340px) { .nav-link span { display: none; } }
</style>
