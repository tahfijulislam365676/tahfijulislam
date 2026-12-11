import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Section({ id, eyebrow, title, subtitle, children }: {
  id: string; eyebrow: string; title: string; subtitle?: string; children: ReactNode
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal className="group mb-12">
        <div className="eyebrow mb-3 flex items-center gap-3 text-xs font-semibold text-violet-400">
          <span className="h-px w-8 bg-violet-500 transition-all duration-500 group-hover:w-20" /> {eyebrow}
        </div>
        <h2 className="title-hover font-display text-3xl text-white sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-2xl text-slate-400">{subtitle}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export const Empty = ({ text }: { text: string }) => (
  <div className="spot-card p-10 text-center text-slate-400">{text}</div>
)
