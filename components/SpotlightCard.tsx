'use client'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string; href?: string; external?: boolean }

export function SpotlightCard({ children, className = '', href, external }: Props) {
  const handlers = {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      el.style.setProperty('--ry', `${(x / r.width - 0.5) * 7}deg`)
      el.style.setProperty('--rx', `${-(y / r.height - 0.5) * 7}deg`)
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      e.currentTarget.style.setProperty('--rx', '0deg')
      e.currentTarget.style.setProperty('--ry', '0deg')
    },
  }
  if (href) {
    return (
      <a href={href} className={`spot-card ${className}`} {...handlers} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return <div className={`spot-card ${className}`} {...handlers}>{children}</div>
}
