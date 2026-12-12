'use client'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { D } from '@/lib/i18n'
import type { Lang } from '@/lib/types'
import { LangSwitch } from './LangSwitch'

const IDS = ['home', 'about', 'skills', 'project', 'experience', 'services', 'resume'] as const
const KEYS = ['home', 'about', 'skills', 'projects', 'experience', 'services', 'resume'] as const

export function Header({ lang, dict, name }: { lang: Lang; dict: D; name: string }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      const sc = window.scrollY > 20
      setScrolled((v) => (v === sc ? v : sc))
      let current = 'home'
      for (const id of [...IDS, 'contact']) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) current = id
      }
      setActive((v) => (v === current ? v : current))
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl' : ''}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#home" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 font-display text-sm font-bold text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">TI</span>
          <span className="gradient-text truncate font-display text-lg sm:text-xl">{name}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {IDS.map((id, i) => (
            <a key={id} href={`#${id}`}
              className={`nav-link relative rounded-full px-4 py-2 text-sm font-medium ${active === id ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
              {active === id && <span className="absolute inset-0 -z-10 rounded-full bg-white/10" />}
              {dict.nav[KEYS[i]]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LangSwitch other={dict.switchTo as Lang} label={dict.switchLabel} />
          <a href="#contact" className="btn-primary hidden rounded-xl px-5 py-2 text-sm font-semibold text-white sm:inline-block">{dict.nav.contact}</a>
          <button onClick={() => setOpen(!open)} aria-label={dict.menu} aria-expanded={open}
            className="btn-ghost rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[#050816]/95 px-5 py-3 backdrop-blur-xl lg:hidden" aria-label="Mobile">
          {[...IDS, 'contact'].map((id, i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-slate-300 transition hover:translate-x-1 hover:bg-white/5 hover:text-white">
              {i < KEYS.length ? dict.nav[KEYS[i]] : dict.nav.contact}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
