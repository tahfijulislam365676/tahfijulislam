'use client'
import { useEffect, useRef } from 'react'

/** Fixed, page-wide background: soft lights, grid, a lightweight particle network that reacts to the cursor, grain and a vignette. */
export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    type P = { x: number; y: number; vx: number; vy: number; r: number }
    let w = 0, h = 0, raf = 0
    let pts: P[] = []
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const small = w < 768
      const n = Math.min(small ? 28 : 60, Math.floor((w * h) / 24000))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.32, vy: (Math.random() - 0.5) * 0.32, r: Math.random() * 1.3 + 0.6,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
          if (d > 0 && d < 150) { p.x += (dx / d) * 0.7; p.y += (dy / d) * 0.7 }
        }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 135) {
            ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 135) * 0.22})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (dm < 190) {
          ctx.strokeStyle = `rgba(56,189,248,${(1 - dm / 190) * 0.4})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
        ctx.fillStyle = 'rgba(167,139,250,.75)'
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill()
      }
    }

    // ~40 frames per second is plenty for slow-drifting dots and saves battery and CPU.
    let last = 0
    const loop = (t = 0) => {
      raf = requestAnimationFrame(loop)
      if (document.hidden || t - last < 24) return
      last = t
      draw()
    }

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY
      const g = glowRef.current
      if (g) { g.style.opacity = '1'; g.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)` }
    }
    const onLeave = () => {
      mouse.x = -9999; mouse.y = -9999
      if (glowRef.current) glowRef.current.style.opacity = '0'
    }

    resize()
    if (reduce) draw(); else raf = requestAnimationFrame(loop)
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div className="bg-base" />
      <div className="bg-orb a" />
      <div className="bg-orb b" />
      <div className="bg-grid" />
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0" />
      <div ref={glowRef} className="bg-glow" />
      <div className="bg-noise" />
      <div className="bg-vignette" />
    </div>
  )
}
