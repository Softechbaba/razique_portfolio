import { useEffect, useRef } from 'react'

// Animated "economic field": flowing time series with a glowing lead line.
export default function HeroCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let t = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    const colors = () => {
      const cs = getComputedStyle(document.documentElement)
      return {
        gold: cs.getPropertyValue('--gold').trim(),
        teal: cs.getPropertyValue('--teal').trim(),
        ink: cs.getPropertyValue('--ink-3').trim(),
        line: cs.getPropertyValue('--line').trim(),
      }
    }
    let c = colors()
    const themeObs = new MutationObserver(() => (c = colors()))
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.tx = e.clientX - r.left
      mouse.ty = e.clientY - r.top
    }
    window.addEventListener('pointermove', onMove)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)

    const N = 9
    const series = Array.from({ length: N }, (_, i) => ({
      base: 0.3 + (i / N) * 0.6,
      amp: 18 + Math.random() * 40,
      f1: 0.002 + Math.random() * 0.004,
      f2: 0.008 + Math.random() * 0.01,
      sp: 0.3 + Math.random() * 0.6,
      ph: Math.random() * 100,
      lead: i === 4,
      alt: i === 6,
    }))

    const y = (s, x) =>
      h * s.base +
      Math.sin(x * s.f1 + t * 0.01 * s.sp + s.ph) * s.amp +
      Math.sin(x * s.f2 - t * 0.02 * s.sp + s.ph * 2) * s.amp * 0.35 +
      Math.sin(x * 0.045 + t * 0.05 + s.ph) * 2.2

    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      t += reduce ? 0 : 1
      mouse.x += (mouse.tx - mouse.x) * 0.08
      mouse.y += (mouse.ty - mouse.y) * 0.08
      ctx.clearRect(0, 0, w, h)

      // grid
      ctx.strokeStyle = c.line
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let gx = 0; gx < w; gx += 80) {
        ctx.moveTo(gx + 0.5, 0)
        ctx.lineTo(gx + 0.5, h)
      }
      for (let gy = 0; gy < h; gy += 80) {
        ctx.moveTo(0, gy + 0.5)
        ctx.lineTo(w, gy + 0.5)
      }
      ctx.stroke()

      for (const s of series) {
        ctx.beginPath()
        for (let x = -10; x <= w + 10; x += 6) {
          let yy = y(s, x)
          const dx = x - mouse.x
          const dy = yy - mouse.y
          const d2 = dx * dx + dy * dy
          if (d2 < 40000) yy += (dy / Math.sqrt(d2 + 1)) * (1 - d2 / 40000) * 40
          if (x === -10) ctx.moveTo(x, yy)
          else ctx.lineTo(x, yy)
        }
        if (s.lead) {
          ctx.strokeStyle = c.gold
          ctx.lineWidth = 2
          ctx.shadowColor = c.gold
          ctx.shadowBlur = 18
          ctx.globalAlpha = 0.9
        } else if (s.alt) {
          ctx.strokeStyle = c.teal
          ctx.lineWidth = 1.4
          ctx.shadowBlur = 0
          ctx.globalAlpha = 0.55
        } else {
          ctx.strokeStyle = c.ink
          ctx.lineWidth = 1
          ctx.shadowBlur = 0
          ctx.globalAlpha = 0.28
        }
        ctx.stroke()
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
      }

      // travelling markers on the lead series
      const lead = series[4]
      for (let k = 0; k < 3; k++) {
        const mx = ((t * 1.4 + k * (w / 3)) % (w + 40)) - 20
        const my = y(lead, mx)
        ctx.beginPath()
        ctx.fillStyle = c.gold
        ctx.arc(mx, my, 3.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.strokeStyle = c.gold
        ctx.globalAlpha = 0.35
        ctx.arc(mx, my, 9 + Math.sin(t * 0.08 + k) * 3, 0, Math.PI * 2)
        ctx.stroke()
        ctx.globalAlpha = 1
      }
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
      themeObs.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />
}
