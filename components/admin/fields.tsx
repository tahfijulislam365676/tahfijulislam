'use client'
import { useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { ICON_NAMES, COLOR_NAMES } from '../icons'
import { uploadImage } from './client'

export type FieldType = 'text' | 'textarea' | 'select' | 'image' | 'tags' | 'lines' | 'bool' | 'icon' | 'color' | 'url'
export interface Field {
  key: string; label: string; type: FieldType
  bilingual?: boolean; options?: string[]; hint?: string
}
type Vals = Record<string, unknown>
type L = { en: string; bn: string }
type LL = { en: string[]; bn: string[] }

const Label = ({ children, hint }: { children: React.ReactNode; hint?: string }) => (
  <div className="mb-1.5">
    <span className="text-sm font-medium text-slate-300">{children}</span>
    {hint && <span className="ml-2 text-xs text-slate-500">{hint}</span>}
  </div>
)

export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function pick(f: File | undefined) {
    if (!f) return
    setBusy(true); setErr('')
    try { onChange(await uploadImage(f)) } catch (e) { setErr((e as Error).message) }
    setBusy(false)
  }
  return (
    <div>
      <div className="flex items-center gap-3">
        {value && (
          <div className="relative">
            <img src={value} alt="" className="h-16 w-16 rounded-xl border border-white/10 object-cover" />
            <button type="button" onClick={() => onChange('')} aria-label="Remove" className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white"><X size={12} /></button>
          </div>
        )}
        <label className="btn-ghost inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
          <ImagePlus size={16} /> {busy ? 'Uploading...' : value ? 'Replace image' : 'Upload image'}
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" className="hidden" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = '' }} />
        </label>
      </div>
      {err && <p className="mt-2 text-sm text-red-300">{err}</p>}
    </div>
  )
}

export function FieldInput({ f, values, set }: { f: Field; values: Vals; set: (k: string, v: unknown) => void }) {
  const v = values[f.key]
  const text = (val: string, on: (s: string) => void, ph?: string) =>
    f.type === 'textarea'
      ? <textarea className="input min-h-24 resize-y" rows={3} value={val} onChange={(e) => on(e.target.value)} placeholder={ph} />
      : <input className="input" value={val} onChange={(e) => on(e.target.value)} placeholder={ph} />

  if (f.type === 'bool') {
    return (
      <label className="flex cursor-pointer items-center gap-3">
        <input type="checkbox" className="h-4 w-4 accent-violet-500" checked={Boolean(v)} onChange={(e) => set(f.key, e.target.checked)} />
        <span className="text-sm font-medium text-slate-300">{f.label}</span>
      </label>
    )
  }
  if (f.type === 'image') return <div><Label hint={f.hint}>{f.label}</Label><ImageField value={(v as string) || ''} onChange={(x) => set(f.key, x)} /></div>
  if (f.type === 'select' || f.type === 'icon' || f.type === 'color') {
    const opts = f.type === 'icon' ? ICON_NAMES : f.type === 'color' ? COLOR_NAMES : f.options || []
    return (
      <div><Label hint={f.hint}>{f.label}</Label>
        <select className="input" value={(v as string) || opts[0]} onChange={(e) => set(f.key, e.target.value)}>
          {opts.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
    )
  }
  if (f.type === 'tags') {
    const arr = (v as string[]) || []
    return (
      <div><Label hint={f.hint || 'Separate with commas'}>{f.label}</Label>
        <input className="input" defaultValue={arr.join(', ')} onBlur={(e) => set(f.key, e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} />
      </div>
    )
  }
  if (f.type === 'lines') {
    const val = (v as LL) || { en: [], bn: [] }
    return (
      <div><Label hint={f.hint || 'One item per line'}>{f.label}</Label>
        <div className="grid gap-3 md:grid-cols-2">
          {(['en', 'bn'] as const).map((lng) => (
            <div key={lng}>
              <span className="mb-1 block text-xs text-slate-500">{lng === 'en' ? 'English' : 'বাংলা'}</span>
              <textarea className="input min-h-24 resize-y" rows={3} defaultValue={(val[lng] || []).join('\n')}
                onBlur={(e) => set(f.key, { ...val, [lng]: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) })} />
            </div>
          ))}
        </div>
      </div>
    )
  }
  if (f.bilingual) {
    const val = (v as L) || { en: '', bn: '' }
    return (
      <div><Label hint={f.hint}>{f.label}</Label>
        <div className="grid gap-3 md:grid-cols-2">
          {(['en', 'bn'] as const).map((lng) => (
            <div key={lng}>
              <span className="mb-1 block text-xs text-slate-500">{lng === 'en' ? 'English' : 'বাংলা'}</span>
              {text(val[lng] || '', (s) => set(f.key, { ...val, [lng]: s }))}
            </div>
          ))}
        </div>
      </div>
    )
  }
  return <div><Label hint={f.hint}>{f.label}</Label>{text((v as string) || '', (s) => set(f.key, s))}</div>
}

export function FieldsForm({ fields, values, set }: { fields: Field[]; values: Vals; set: (k: string, v: unknown) => void }) {
  return <div className="space-y-5">{fields.map((f) => <FieldInput key={f.key} f={f} values={values} set={set} />)}</div>
}
