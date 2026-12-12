import { ArrowRight, Check, Download, ExternalLink, Eye, FileText, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { D } from '@/lib/i18n'
import { numberFmt, tr, trList } from '@/lib/i18n'
import type { AboutItem, Experience, Lang, Profile, Project, Resume, Service, Skill } from '@/lib/types'
import { ContactForm } from './ContactForm'
import { COLORS, FacebookIcon, GithubIcon, Icon, LinkedinIcon } from './icons'
import { Reveal } from './Reveal'
import { Empty, Section } from './Section'
import { SpotlightCard } from './SpotlightCard'

type P<T> = { lang: Lang; dict: D; items: T[] }
const TONES = ['sky', 'indigo', 'cyan', 'emerald', 'violet', 'pink']

/* ---------- About ---------- */
export function About({ lang, dict, items }: P<AboutItem>) {
  const d = dict.about
  return (
    <Section id="about" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      {items.length === 0 ? <Empty text={d.empty} /> : (
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((it, i) => {
            const c = COLORS[TONES[i % TONES.length]]
            return (
              <Reveal key={it.id} delay={i}>
                <SpotlightCard className="group h-full p-7">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div className={`icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${c.box}`}>
                      <Icon name={it.icon} className={`h-5 w-5 ${c.text}`} />
                    </div>
                    <span className="font-display text-4xl leading-none text-white/[0.14] transition-colors duration-500 group-hover:text-white/[0.3] sm:text-5xl" aria-hidden="true">{numberFmt(i + 1, lang, { minimumIntegerDigits: 2 })}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white">{tr(it.title, lang)}</h3>
                  <p className="leading-relaxed text-slate-400">{tr(it.text, lang)}</p>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      )}
    </Section>
  )
}

/* ---------- Skills ---------- */
const LEVEL_STEPS: Record<string, number> = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 }
const LEVEL_TONE: Record<string, string> = {
  Beginner: 'bg-slate-400', Intermediate: 'bg-yellow-400', Advanced: 'bg-sky-400', Expert: 'bg-emerald-400',
}

export function Skills({ lang, dict, items }: P<Skill>) {
  const d = dict.skills
  return (
    <Section id="skills" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      {items.length === 0 ? <Empty text={d.empty} /> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => {
            const steps = LEVEL_STEPS[s.level] ?? 2
            return (
              <Reveal key={s.id} delay={i}>
                <SpotlightCard className="flex h-full flex-col items-center p-6 text-center">
                  <div className="icon-box mb-5 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-800/60">
                    {s.logo
                      ? <img src={s.logo} alt={`${s.name} logo`} loading="lazy" className="h-14 w-14 object-contain" />
                      : <span className="font-display text-3xl font-extrabold text-slate-400">{s.name.slice(0, 2)}</span>}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{s.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{tr(s.category, lang)}</p>
                  <div className="bar mt-5 flex items-center gap-1.5" aria-hidden="true">
                    {[1, 2, 3, 4].map((n) => (
                      <span key={n} className={`h-1.5 w-7 rounded-full ${n <= steps ? LEVEL_TONE[s.level] ?? 'bg-yellow-400' : 'bg-white/10'}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-xs font-semibold text-slate-300">{d.levels[s.level] ?? s.level}</p>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      )}
    </Section>
  )
}

/* ---------- Projects ---------- */
const STATUS_TONE: Record<string, string> = {
  Completed: 'bg-emerald-500 text-white', 'In progress': 'bg-orange-500 text-white', Planned: 'bg-slate-500 text-white',
}
const TAG_TONES = [
  'border-orange-500/30 bg-orange-500/10 text-orange-300', 'border-sky-500/30 bg-sky-500/10 text-sky-300',
  'border-yellow-500/30 bg-yellow-500/10 text-yellow-300', 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
]

export function Projects({ lang, dict, items }: P<Project>) {
  const d = dict.projects
  return (
    <Section id="project" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      {items.length === 0 ? <Empty text={d.empty} /> : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i}>
              <SpotlightCard className="flex h-full flex-col">
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                  {p.image
                    ? <img src={p.image} alt={tr(p.title, lang)} loading="lazy" className="zoom h-full w-full object-cover" />
                    : <div className="zoom flex h-full items-center justify-center px-6 text-center font-display text-2xl font-bold text-slate-600">{tr(p.title, lang)}</div>}
                  <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_TONE[p.status] ?? STATUS_TONE.Completed}`}>
                    {d.statuses[p.status] ?? p.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-white">{tr(p.title, lang)}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-slate-400">{tr(p.description, lang)}</p>
                  {p.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-b border-white/10 pb-4">
                      {p.tags.map((t, j) => <span key={t} className={`chip rounded-md border px-2.5 py-1 text-xs ${TAG_TONES[j % TAG_TONES.length]}`}>{t}</span>)}
                    </div>
                  )}
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {p.liveUrl
                      ? <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary arrow-slide inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white"><ExternalLink size={15} className="up" aria-hidden="true" /> {d.live}</a>
                      : <span className="inline-flex items-center justify-center rounded-xl bg-slate-700/40 py-2.5 text-sm text-slate-500">{d.noDemo}</span>}
                    {p.githubUrl
                      ? <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-semibold text-white"><GithubIcon size={15} /> {d.code}</a>
                      : <span className="inline-flex items-center justify-center rounded-xl bg-slate-700/40 py-2.5 text-sm text-slate-500">{d.private}</span>}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}

/* ---------- Experience ---------- */
export function ExperienceSection({ lang, dict, items }: P<Experience>) {
  const d = dict.experience
  return (
    <Section id="experience" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      {items.length === 0 ? <Empty text={d.empty} /> : (
        <div className="relative space-y-8 pl-8 sm:pl-12">
          <div className="tl-line absolute bottom-2 left-[11px] top-2 w-px sm:left-[19px]" aria-hidden="true" />
          {items.map((e, i) => {
            const points = trList(e.points, lang)
            return (
              <Reveal key={e.id} delay={i} className="group relative">
                <span className={`absolute -left-8 top-8 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-125 sm:-left-12 sm:h-10 sm:w-10 ${e.current ? 'border-violet-400 bg-violet-500/30' : 'border-slate-600 bg-slate-800'}`} aria-hidden="true">
                  <span className={`h-2 w-2 rounded-full sm:h-3 sm:w-3 ${e.current ? 'animate-pulse bg-violet-300' : 'bg-slate-500'}`} />
                </span>
                <SpotlightCard className="p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">{tr(e.period, lang)}</span>
                    {e.current && <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">{d.current}</span>}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">{tr(e.title, lang)}</h3>
                  <p className="mt-1 font-medium text-violet-300">{tr(e.company, lang)}</p>
                  {tr(e.description, lang) && <p className="mt-3 leading-relaxed text-slate-400">{tr(e.description, lang)}</p>}
                  {points.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {points.map((p) => (
                        <li key={p} className="hover-item flex items-start gap-3 text-slate-300">
                          <Check size={16} className="mt-1.5 shrink-0 text-emerald-400" aria-hidden="true" />{p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {e.tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.tags.map((t) => <span key={t} className="chip rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{t}</span>)}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      )}
    </Section>
  )
}

/* ---------- Services ---------- */
export function Services({ lang, dict, items }: P<Service>) {
  const d = dict.services
  return (
    <Section id="services" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      {items.length === 0 ? <Empty text={d.empty} /> : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((s, i) => {
              const c = COLORS[s.color] ?? COLORS.sky
              return (
                <Reveal key={s.id} delay={i}>
                  <SpotlightCard className="h-full p-7">
                    <div className={`icon-box mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border ${c.box}`}>
                      <Icon name={s.icon} className={`h-6 w-6 ${c.text}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{tr(s.title, lang)}</h3>
                    <p className="mt-2 leading-relaxed text-slate-400">{tr(s.description, lang)}</p>
                    <ul className="mt-4 space-y-2">
                      {trList(s.points, lang).map((p) => (
                        <li key={p} className="hover-item flex items-center gap-2.5 text-sm text-slate-300">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full bg-current ${c.text}`} />{p}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              )
            })}
          </div>
          <Reveal className="mt-10 text-center">
            <a href="#contact" className="btn-primary arrow-slide inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white">
              {d.cta} <ArrowRight size={18} className="go" aria-hidden="true" />
            </a>
          </Reveal>
        </>
      )}
    </Section>
  )
}

/* ---------- Resume ---------- */
export function ResumeSection({ lang, dict, items }: P<Resume>) {
  const d = dict.resume
  const list = items.filter((r) => r.lang === 'all' || r.lang === lang)
  return (
    <Section id="resume" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      {list.length === 0 ? <Empty text={d.empty} /> : (
        <div className="grid gap-5 md:grid-cols-2">
          {list.map((r, i) => (
            <Reveal key={r.id} delay={i}>
              <SpotlightCard className="flex h-full flex-col gap-5 p-6 sm:flex-row sm:items-center">
                <div className="icon-box flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-500/25 bg-violet-500/10">
                  <FileText className="text-violet-300" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-lg font-semibold text-white">{r.label}</h3>
                  <p className="text-sm text-slate-500">{numberFmt(Math.max(r.size / 1048576, 0.01), lang, { maximumFractionDigits: 1 })} {lang === 'bn' ? 'এমবি' : 'MB'}</p>
                </div>
                <div className="flex gap-2">
                  <a href={r.file} target="_blank" rel="noopener noreferrer" className="btn-ghost inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white">
                    <Eye size={16} aria-hidden="true" /> {d.view}
                  </a>
                  <a href={r.file} download={r.originalName} className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white">
                    <Download size={16} aria-hidden="true" /> {d.download}
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  )
}

/* ---------- Contact ---------- */
export function Contact({ lang, dict, profile }: { lang: Lang; dict: D; profile: Profile }) {
  const d = dict.contact
  const wa = profile.whatsapp.replace(/[^\d]/g, '')
  const rows = [
    profile.email && { icon: <Mail size={20} aria-hidden="true" />, label: d.emailLabel, value: profile.email, href: `mailto:${profile.email}` },
    wa && { icon: <MessageCircle size={20} aria-hidden="true" />, label: d.whatsapp, value: profile.whatsapp, href: `https://wa.me/${wa}` },
    profile.phone && { icon: <Phone size={20} aria-hidden="true" />, label: d.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    tr(profile.location, lang) && { icon: <MapPin size={20} aria-hidden="true" />, label: d.location, value: tr(profile.location, lang), href: '' },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string; href: string }[]
  const socials = [
    { href: profile.github, label: 'GitHub', icon: <GithubIcon size={20} /> },
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon size={20} /> },
    { href: profile.facebook, label: 'Facebook', icon: <FacebookIcon size={20} /> },
  ].filter((s) => s.href)

  return (
    <Section id="contact" eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle}>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="space-y-4">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="icon-box flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">{r.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-500">{r.label}</span>
                    <span className="block break-words font-medium text-white">{r.value}</span>
                  </span>
                </>
              )
              return r.href
                ? <SpotlightCard key={r.label} href={r.href} className="flex items-center gap-4 p-4">{inner}</SpotlightCard>
                : <SpotlightCard key={r.label} className="flex items-center gap-4 p-4">{inner}</SpotlightCard>
            })}
            {socials.length > 0 && (
              <div className="pt-3">
                <p className="mb-3 text-sm text-slate-500">{d.social}</p>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}
                      className="social-btn flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
        <Reveal delay={2}>
          <div className="spot-card p-7">
            <h3 className="mb-5 text-xl font-bold text-white">{d.formTitle}</h3>
            <ContactForm labels={d} />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
