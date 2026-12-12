'use client'
import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, Download, Mail, MapPin, MessageCircle } from 'lucide-react'
import type { D } from '@/lib/i18n'
import { tr, trList } from '@/lib/i18n'
import type { Lang, Profile } from '@/lib/types'
import { FacebookIcon, GithubIcon, LinkedinIcon } from './icons'

export const DEFAULT_PHOTO = '/tahfijul.png'
// The default portrait also exists as a much lighter WebP (23 KB instead of 210 KB). Custom uploaded photos are left untouched.
const lightPhoto = (src: string) => (/^(?:https?:\/\/(?:www\.)?tahfijulislam\.com)?\/tahfijul\.png$/.test(src) ? '/tahfijul.webp' : src)

/** Entrance animation helper: CSS only, runs once on load. */
const enter = (delay: number, x = 0, y = 0): CSSProperties => ({ '--d': `${delay}s`, '--x': `${x}px`, '--y': `${y}px` } as CSSProperties)

function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (roles.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % roles.length), 2800)
    return () => clearInterval(t)
  }, [roles.length])
  return (
    <div className="relative h-9 overflow-hidden text-xl font-semibold text-sky-300 sm:h-10 sm:text-2xl" aria-live="polite">
      <span key={i} className={`caret absolute left-0 top-0 whitespace-nowrap ${roles.length > 1 ? 'role-cycle' : ''}`}>{roles[i]}</span>
    </div>
  )
}

function HeroVisual({ lang, dict, profile, skills }: { lang: Lang; dict: D; profile: Profile; skills: string[] }) {
  const name = tr(profile.name, lang)
  const photo = lightPhoto(profile.photo || DEFAULT_PHOTO)
  const chips = skills.slice(0, 3)
  const glass = 'rounded-2xl border border-white/15 bg-[#0b1022]/85 shadow-[0_18px_40px_-18px_rgba(0,0,0,.8)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:bg-[#0f1630]/90'
  const float = (dur: number, dy: number) => ({ '--fd': `${dur}s`, '--fy': `${dy}px` } as CSSProperties)

  return (
    <div
      className="hero-visual relative mx-auto aspect-[4/5] w-full max-w-[30rem]"
      onMouseMove={(e) => {
        const el = e.currentTarget
        const r = el.getBoundingClientRect()
        const mx = (e.clientX - r.left) / r.width - 0.5
        const my = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty('--px', `${mx * 32}px`)
        el.style.setProperty('--py', `${my * 20}px`)
        el.style.setProperty('--dx', `${-mx * 28}px`)
        el.style.setProperty('--dy', `${-my * 20}px`)
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.setProperty('--px', '0px'); el.style.setProperty('--py', '0px')
        el.style.setProperty('--dx', '0px'); el.style.setProperty('--dy', '0px')
      }}
    >
      {/* soft light behind everything */}
      <div className="absolute inset-x-[8%] bottom-[6%] top-[22%] rounded-full bg-gradient-to-br from-violet-600/40 via-blue-500/25 to-cyan-400/20 blur-3xl" />

      {/* rotating rings */}
      <div className="hv-back absolute inset-x-[4%] bottom-[2%] aspect-square">
        <div className="orbit spin-slow h-full w-full border border-dashed border-violet-400/35">
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_20px_4px_rgba(167,139,250,.8)]" />
        </div>
        <div className="orbit spin-rev h-[82%] w-[82%] border border-sky-400/25">
          <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_18px_4px_rgba(56,189,248,.8)]" />
        </div>
        {/* gradient disc the photo stands on */}
        <div className="absolute inset-[16%] rounded-full bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 opacity-90 shadow-[0_30px_80px_-20px_rgba(99,102,241,.9)]" />
        <div className="absolute inset-[16%] rounded-full ring-1 ring-white/25" />
      </div>

      {/* photo */}
      <div className="absolute bottom-0 left-1/2 h-[98%] -translate-x-1/2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={name}
          fetchPriority="high"
          width={369}
          height={622}
          decoding="async"
          style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)' }}
          className="hv-photo h-full w-auto max-w-none select-none object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,.55)]"
          draggable={false}
        />
      </div>

      {/* floating glass cards */}
      <div className="floaty absolute left-0 top-[16%] z-10" style={float(4.2, -9)}>
        <div className={`${glass} flex items-center gap-2.5 px-4 py-3`}>
          <span className="relative flex h-2.5 w-2.5">
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${profile.available ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${profile.available ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          </span>
          <span className="text-sm font-medium text-white">{profile.available ? dict.hero.available : dict.hero.unavailable}</span>
        </div>
      </div>

      <div className="floaty absolute right-0 top-[34%] z-10" style={float(5, 10)}>
        <div className={`${glass} flex items-center gap-2.5 px-4 py-3`}>
          <MapPin size={16} className="text-violet-300" aria-hidden="true" />
          <span className="text-sm font-medium text-white">{tr(profile.location, lang)}</span>
        </div>
      </div>

      {chips.map((c, i) => (
        <div
          key={c}
          style={float(3.8 + i * 0.7, i % 2 ? 8 : -8)}
          className={`floaty absolute z-10 ${i === 0 ? 'bottom-[26%] left-[-2%]' : i === 1 ? 'bottom-[12%] right-[2%]' : 'bottom-[44%] right-[-3%]'}`}
        >
          <div className={`${glass} px-4 py-2 text-sm font-semibold text-white`}>{c}</div>
        </div>
      ))}
    </div>
  )
}

export function Hero({ lang, dict, profile, skills, hasResume }: { lang: Lang; dict: D; profile: Profile; skills: string[]; hasResume: boolean }) {
  const name = tr(profile.name, lang)
  const words = name.split(' ')
  const roles = trList(profile.roles, lang)
  const rolesList = roles.length ? roles : [tr(profile.title, lang)]
  const wa = profile.whatsapp.replace(/[^\d]/g, '')
  const socials = [
    { href: profile.github, label: 'GitHub', icon: <GithubIcon /> },
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon /> },
    { href: profile.facebook, label: 'Facebook', icon: <FacebookIcon /> },
    { href: wa ? `https://wa.me/${wa}` : '', label: 'WhatsApp', icon: <MessageCircle size={18} aria-hidden="true" /> },
    { href: profile.email ? `mailto:${profile.email}` : '', label: 'Email', icon: <Mail size={18} aria-hidden="true" /> },
  ].filter((s) => s.href)
  const marquee = skills.length ? [...skills, ...skills, ...skills, ...skills].slice(0, Math.max(skills.length * 4, 8)) : []

  return (
    <section id="home" className="relative">
      <div className="grid-bg" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-28 pt-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div style={enter(0, 0, 14)}
            className={`hero-in mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-sm ${profile.available ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' : 'border-amber-500/30 bg-amber-500/10 text-amber-300'}`}>
            <span className="relative flex h-2 w-2">
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${profile.available ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              <span className={`relative inline-flex h-2 w-2 rounded-full ${profile.available ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            </span>
            {profile.available ? dict.hero.available : dict.hero.unavailable}
          </div>

          <p style={enter(0.12, -20, 0)}
            className="hero-in mb-3 flex items-center gap-3 text-base font-medium text-violet-300 sm:text-lg">
            <span className="h-px w-10 bg-violet-400/70" />
            {tr(profile.welcome, lang)}
          </p>

          <h1 className="font-display text-4xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            <span className="mb-1 block text-2xl font-semibold text-slate-400 sm:text-3xl">{dict.hero.imIam}</span>
            {words.map((w, i) => (
              <span key={i} style={enter(0.3 + i * 0.12, 0, 34)}
                className={`hero-in tilt-word mr-3 inline-block cursor-default ${i >= words.length - 1 ? 'gradient-text' : ''}`}>
                {w}
              </span>
            ))}
          </h1>

          <div style={enter(0.8)} className="hero-in mt-5">
            <RoleRotator roles={rolesList} />
          </div>

          <p style={enter(0.95, 0, 10)}
            className="hero-in mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {tr(profile.tagline, lang)}
          </p>

          <div style={enter(1.1, 0, 16)} className="hero-in mt-9 flex flex-wrap gap-3">
            <a href="#project" className="btn-primary arrow-slide inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white">
              {dict.hero.viewProjects} <ArrowRight size={18} className="go" aria-hidden="true" />
            </a>
            <a href={hasResume ? '#resume' : '#contact'} className="btn-ghost inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 font-semibold text-white">
              {hasResume ? <><Download size={18} aria-hidden="true" /> {dict.hero.resume}</> : <><Mail size={18} aria-hidden="true" /> {dict.hero.contactMe}</>}
            </a>
          </div>

          {socials.length > 0 && (
            <div style={enter(1.3)} className="hero-in mt-9 flex flex-wrap items-center gap-3">
              <span className="mr-1 text-sm text-slate-500">{dict.hero.findMe}</span>
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} title={s.label}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"
                  className="social-btn flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                  {s.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        <div style={enter(0.2)} className="hero-in">
          <HeroVisual lang={lang} dict={dict} profile={profile} skills={skills} />
        </div>
      </div>

      {marquee.length > 0 && (
        <div className="marquee-wrap relative border-y border-white/10 bg-white/[0.02] py-5" aria-hidden="true">
          <div className="marquee">
            {[...marquee, ...marquee].map((s, i) => (
              <span key={i} className="mx-8 flex items-center gap-8 font-display text-lg text-slate-500 transition-all duration-300 hover:scale-110 hover:text-white">
                {s}
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500/60" />
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
