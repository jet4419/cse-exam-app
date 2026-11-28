import { state } from './store'

let ctx
function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)()
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(gain, ctx.currentTime + start)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur)
  o.connect(g).connect(ctx.destination)
  o.start(ctx.currentTime + start)
  o.stop(ctx.currentTime + start + dur)
}

export const sfx = {
  correct(combo = 0) {
    if (!state.settings.sound) return
    const base = 520 + Math.min(combo, 10) * 30
    tone(base, 0, 0.12, 'triangle')
    tone(base * 1.5, 0.08, 0.18, 'triangle')
  },
  wrong() {
    if (!state.settings.sound) return
    tone(220, 0, 0.18, 'sawtooth', 0.06)
    tone(160, 0.1, 0.25, 'sawtooth', 0.05)
  },
  fanfare() {
    if (!state.settings.sound) return
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle', 0.1))
  },
  tick() {
    if (!state.settings.sound) return
    tone(900, 0, 0.04, 'square', 0.03)
  },
}
