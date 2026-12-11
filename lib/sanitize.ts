import { randomUUID } from 'node:crypto'
import type { CollectionKey, L, LL } from './types'
import { safeUploadPath } from './files'

export const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export const bool = (v: unknown) => v === true || v === 'true'
export const url = (v: unknown) => { const s = str(v, 300); return /^https?:\/\//i.test(s) ? s : '' }
export const phone = (v: unknown) => str(v, 40).replace(/[^\d+\s-]/g, '')
export const email = (v: unknown) => { const s = str(v, 200); return /^\S+@\S+\.\S+$/.test(s) ? s : '' }
const obj = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {})
export const l = (v: unknown, max = 2000): L => ({ en: str(obj(v).en, max), bn: str(obj(v).bn, max) })
export const strList = (v: unknown, maxItems = 30, max = 300) =>
  Array.isArray(v) ? v.map((x) => str(x, max)).filter(Boolean).slice(0, maxItems) : []
export const ll = (v: unknown, maxItems = 12, max = 300): LL => ({ en: strList(obj(v).en, maxItems, max), bn: strList(obj(v).bn, maxItems, max) })
const oneOf = (v: unknown, list: string[], fallback: string) => (list.includes(str(v)) ? str(v) : fallback)
const hasL = (x: L) => Boolean(x.en || x.bn)

type Cleaner = { clean: (b: Record<string, unknown>) => Record<string, unknown>; valid: (d: Record<string, unknown>) => boolean; files: string[] }

export const COLLECTIONS: Record<CollectionKey, Cleaner> = {
  about: {
    files: [],
    clean: (b) => ({ icon: str(b.icon, 30) || 'code', title: l(b.title, 120), text: l(b.text, 2000) }),
    valid: (d) => hasL(d.title as L),
  },
  skills: {
    files: ['logo'],
    clean: (b) => ({
      name: str(b.name, 80), category: l(b.category, 80),
      level: oneOf(b.level, ['Beginner', 'Intermediate', 'Advanced', 'Expert'], 'Intermediate'),
      logo: safeUploadPath(str(b.logo, 200)),
    }),
    valid: (d) => Boolean(d.name),
  },
  projects: {
    files: ['image'],
    clean: (b) => ({
      title: l(b.title, 120), description: l(b.description, 1000),
      status: oneOf(b.status, ['Completed', 'In progress', 'Planned'], 'Completed'),
      tags: strList(b.tags, 12, 40), image: safeUploadPath(str(b.image, 200)),
      liveUrl: url(b.liveUrl), githubUrl: url(b.githubUrl),
    }),
    valid: (d) => hasL(d.title as L),
  },
  experience: {
    files: [],
    clean: (b) => ({
      period: l(b.period, 80), current: bool(b.current), title: l(b.title, 120), company: l(b.company, 160),
      description: l(b.description, 1000), points: ll(b.points, 12, 300), tags: strList(b.tags, 12, 40),
    }),
    valid: (d) => hasL(d.title as L),
  },
  services: {
    files: [],
    clean: (b) => ({
      icon: str(b.icon, 30) || 'code',
      color: oneOf(b.color, ['sky', 'indigo', 'cyan', 'emerald', 'orange', 'pink', 'violet', 'amber'], 'sky'),
      title: l(b.title, 120), description: l(b.description, 600), points: ll(b.points, 8, 120),
    }),
    valid: (d) => hasL(d.title as L),
  },
}

export const newId = () => randomUUID()
