'use client'
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** Fade-and-rise when scrolled into view. Pure CSS animation + one shared IntersectionObserver (no animation library). */
let observer: IntersectionObserver | null = null
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            observer?.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -40px 0px' },
    )
  }
  return observer
}

export function Reveal({ children, delay = 0, y = 28, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') { el.classList.add('in'); return }
    const io = getObserver()
    io.observe(el)
    return () => io.unobserve(el)
  }, [])
  const style = { '--rv-y': `${y}px`, '--rv-d': `${Math.min(delay * 0.08, 0.4)}s` } as CSSProperties
  return <div ref={ref} className={`rv ${className}`} style={style}>{children}</div>
}
