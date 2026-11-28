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
    <div class="container row">
      <RouterLink to="/" class="logo">
        <span class="logo-mark">✓</span>
        <span><b>Pasado Ka!</b><small>CSE Reviewer</small></span>
      </RouterLink>
      <nav class="nav-links">
        <RouterLink to="/" class="nav-link" exact-active-class="active">🏠<span>Practice</span></RouterLink>
        <RouterLink to="/learn" class="nav-link" active-class="active">📚<span>Learn</span></RouterLink>
      </nav>
      <div class="spacer" />
      <RouterLink to="/progress" class="stat" title="Daily streak">
        <span class="flame" :class="{ off: !streak }">🔥</span><b>{{ streak }}</b>
      </RouterLink>
      <RouterLink to="/progress" class="level" :title="`${levelInfo.toNext} XP to next level`">
        <span class="lvl">Lv {{ levelInfo.level }}</span>
        <span class="lvl-info">
          <small>{{ levelInfo.title }}</small>
          <span class="bar"><span :style="{ width: levelInfo.progress * 100 + '%' }" /></span>
        </span>
      </RouterLink>
      <button class="icon-btn" :title="state.settings.sound ? 'Mute sounds' : 'Unmute sounds'"
              @click="state.settings.sound = !state.settings.sound">{{ state.settings.sound ? '🔊' : '🔇' }}</button>
      <button class="icon-btn" title="Toggle dark mode"
              @click="state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark'">
        {{ state.settings.theme === 'dark' ? '☀️' : '🌙' }}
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
        <span class="toast-icon">{{ t.icon }}</span>
        <div><small>Badge unlocked!</small><b>{{ t.name }}</b><div class="small muted">{{ t.desc }}</div></div>
      </div>
  </div>
</template>

<style scoped>
.topbar {
  position: sticky; top: 0; z-index: 50;
  background: color-mix(in srgb, var(--card) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.topbar .row { padding: 10px 18px; flex-wrap: nowrap; }
.logo { display: flex; align-items: center; gap: 10px; color: var(--text); }
.logo-mark {
  width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center;
  background: linear-gradient(135deg, #1d4ed8, #3b82f6); color: #facc15; font-weight: 900; font-size: 1.3rem;
}
.logo b { display: block; font-size: 1.05rem; white-space: nowrap; }
.logo small { display: block; color: var(--muted); font-size: 0.72rem; margin-top: -3px; }
.stat { display: flex; align-items: center; gap: 4px; color: var(--text); padding: 6px 10px; border-radius: 10px; background: var(--bg-2); }
.flame.off { filter: grayscale(1); opacity: 0.5; }
.level { display: flex; align-items: center; gap: 8px; color: var(--text); }
.lvl { white-space: nowrap; background: var(--brand); color: #fff; font-weight: 800; font-size: 0.8rem; padding: 5px 9px; border-radius: 9px; }
[data-theme='dark'] .lvl { color: #0b1020; }
.lvl-info { display: flex; flex-direction: column; width: 140px; gap: 3px; }
.lvl-info small { font-size: 0.72rem; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nav-links { display: flex; gap: 4px; margin-left: 10px; }
.nav-link { display: flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 10px; color: var(--muted); font-weight: 700; font-size: 0.92rem; white-space: nowrap; }
.nav-link:hover { background: var(--bg-2); color: var(--text); }
.nav-link.active { background: color-mix(in srgb, var(--brand) 12%, transparent); color: var(--brand); }
.icon-btn { border: none; background: var(--bg-2); width: 38px; height: 38px; border-radius: 10px; font-size: 1.05rem; }
.main { padding-top: 24px; padding-bottom: 40px; min-height: 70vh; }
.footer { padding-bottom: 30px; text-align: center; }
.toasts { position: fixed; right: 18px; top: 72px; pointer-events: none; display: flex; flex-direction: column; gap: 10px; z-index: 100; }
.toast {
  display: flex; gap: 12px; align-items: center; min-width: 260px;
  background: var(--card); border: 2px solid var(--gold); border-radius: 14px; padding: 12px 16px; box-shadow: var(--shadow);
  animation: pop 0.4s ease;
}
.toast-icon { font-size: 2rem; }
.toast small { display: block; color: var(--gold); font-weight: 700; text-transform: uppercase; font-size: 0.7rem; letter-spacing: 0.05em; }
@media (max-width: 640px) {
  .lvl-info, .logo small { display: none; }
  .logo b { font-size: 0.95rem; }
  .logo { display: none; }
  .nav-links { margin-left: 0; }
  .nav-link { padding: 7px 9px; font-size: 0.85rem; gap: 4px; }
  .topbar .row { gap: 6px; padding: 10px 10px; }
  .stat { padding: 6px 8px; }
  .icon-btn { width: 34px; height: 34px; }
}
@media (max-width: 360px) {
  .nav-link span { display: none; }
}
</style>
