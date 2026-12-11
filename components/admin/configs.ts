import type { Field } from './fields'

export type Item = Record<string, unknown> & { id: string }
const lv = (v: unknown) => { const o = v as { en?: string; bn?: string } | undefined; return o?.en || o?.bn || '' }

export interface ManagerConfig {
  collection: string
  noun: string
  fields: Field[]
  defaults: Record<string, unknown>
  title: (i: Item) => string
  subtitle?: (i: Item) => string
}

export const CONFIGS: Record<string, ManagerConfig> = {
  about: {
    collection: 'about', noun: 'about card',
    defaults: { icon: 'code', title: { en: '', bn: '' }, text: { en: '', bn: '' } },
    fields: [
      { key: 'icon', label: 'Icon', type: 'icon' },
      { key: 'title', label: 'Title', type: 'text', bilingual: true },
      { key: 'text', label: 'Text', type: 'textarea', bilingual: true },
    ],
    title: (i) => lv(i.title), subtitle: (i) => lv(i.text),
  },
  skills: {
    collection: 'skills', noun: 'skill',
    defaults: { name: '', category: { en: '', bn: '' }, level: 'Intermediate', logo: '' },
    fields: [
      { key: 'name', label: 'Name', type: 'text', hint: 'Same in both languages' },
      { key: 'category', label: 'Category', type: 'text', bilingual: true },
      { key: 'level', label: 'Level', type: 'select', options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] },
      { key: 'logo', label: 'Logo (optional)', type: 'image' },
    ],
    title: (i) => String(i.name), subtitle: (i) => `${lv(i.category)} - ${i.level}`,
  },
  projects: {
    collection: 'projects', noun: 'project',
    defaults: { title: { en: '', bn: '' }, description: { en: '', bn: '' }, status: 'Completed', tags: [], image: '', liveUrl: '', githubUrl: '' },
    fields: [
      { key: 'title', label: 'Title', type: 'text', bilingual: true },
      { key: 'description', label: 'Description', type: 'textarea', bilingual: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Completed', 'In progress', 'Planned'] },
      { key: 'tags', label: 'Technologies', type: 'tags' },
      { key: 'image', label: 'Screenshot', type: 'image' },
      { key: 'liveUrl', label: 'Live demo link', type: 'url', hint: 'Starts with https://' },
      { key: 'githubUrl', label: 'GitHub link', type: 'url', hint: 'Starts with https://' },
    ],
    title: (i) => lv(i.title), subtitle: (i) => String(i.status),
  },
  experience: {
    collection: 'experience', noun: 'experience',
    defaults: { period: { en: '', bn: '' }, current: false, title: { en: '', bn: '' }, company: { en: '', bn: '' }, description: { en: '', bn: '' }, points: { en: [], bn: [] }, tags: [] },
    fields: [
      { key: 'title', label: 'Role', type: 'text', bilingual: true },
      { key: 'company', label: 'Company or context', type: 'text', bilingual: true },
      { key: 'period', label: 'Period', type: 'text', bilingual: true },
      { key: 'current', label: 'This is my current position', type: 'bool' },
      { key: 'description', label: 'Description', type: 'textarea', bilingual: true },
      { key: 'points', label: 'Highlights', type: 'lines' },
      { key: 'tags', label: 'Technologies', type: 'tags' },
    ],
    title: (i) => lv(i.title), subtitle: (i) => lv(i.period),
  },
  services: {
    collection: 'services', noun: 'service',
    defaults: { icon: 'code', color: 'sky', title: { en: '', bn: '' }, description: { en: '', bn: '' }, points: { en: [], bn: [] } },
    fields: [
      { key: 'icon', label: 'Icon', type: 'icon' },
      { key: 'color', label: 'Color', type: 'color' },
      { key: 'title', label: 'Title', type: 'text', bilingual: true },
      { key: 'description', label: 'Description', type: 'textarea', bilingual: true },
      { key: 'points', label: 'Bullet points', type: 'lines' },
    ],
    title: (i) => lv(i.title), subtitle: (i) => lv(i.description),
  },
}
