// Tiny dependency-free confetti burst.
export function confetti({ count = 120, spread = 1 } = {}) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999'
  canvas.width = innerWidth
  canvas.height = innerHeight
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')
  const colors = ['#1d4ed8', '#facc15', '#ef4444', '#22c55e', '#a855f7', '#f97316']
  const parts = Array.from({ length: count }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200 * spread,
    y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 14 * spread,
    vy: -Math.random() * 14 - 4,
    r: Math.random() * 6 + 4,
    c: colors[(Math.random() * colors.length) | 0],
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
  }))
  let frame = 0
  ;(function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const p of parts) {
      p.vy += 0.35
      p.x += p.vx
      p.y += p.vy
      p.rot += p.vr
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.c
      ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2)
      ctx.restore()
    }
    if (++frame < 140) requestAnimationFrame(loop)
    else canvas.remove()
  })()
}
