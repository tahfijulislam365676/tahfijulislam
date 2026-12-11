'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Download, FileText, Mail, Trash2, UserPlus } from 'lucide-react'
import type { Message, Profile, PublicUser, Resume } from '@/lib/types'
import { call } from './client'
import { FieldsForm, type Field } from './fields'

const Btn = ({ children, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button {...p} className="btn-primary rounded-xl px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{children}</button>
)
const Note = ({ ok, text }: { ok: boolean; text: string }) => text ? <p className={`text-sm ${ok ? 'text-emerald-300' : 'text-red-300'}`}>{text}</p> : null

/* ---------- Profile ---------- */
const PROFILE_FIELDS: Field[] = [
  { key: 'name', label: 'Full name', type: 'text', bilingual: true },
  { key: 'title', label: 'Professional title', type: 'text', bilingual: true },
  { key: 'welcome', label: 'Welcome line', type: 'text', bilingual: true },
  { key: 'tagline', label: 'Short introduction', type: 'textarea', bilingual: true },
  { key: 'roles', label: 'Rotating lines under the name', type: 'lines', hint: 'One per line, shown one after another' },
  { key: 'location', label: 'Location', type: 'text', bilingual: true },
  { key: 'photo', label: 'Photo (optional)', type: 'image', hint: 'If empty, the default photo (public/tahfijul.png) is shown' },
  { key: 'available', label: 'Available for work', type: 'bool' },
  { key: 'email', label: 'Email', type: 'text' },
  { key: 'phone', label: 'Phone', type: 'text' },
  { key: 'whatsapp', label: 'WhatsApp number', type: 'text', hint: 'With country code, e.g. +8801...' },
  { key: 'github', label: 'GitHub link', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn link', type: 'url' },
  { key: 'facebook', label: 'Facebook link', type: 'url' },
]

export function ProfilePanel({ profile }: { profile: Profile }) {
  const router = useRouter()
  const [values, setValues] = useState<Record<string, unknown>>({ ...profile })
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ ok: true, text: '' })
  async function save() {
    setBusy(true); setMsg({ ok: true, text: '' })
    try { await call('PUT', '/api/profile', values); setMsg({ ok: true, text: 'Saved.' }); router.refresh() }
    catch (e) { setMsg({ ok: false, text: (e as Error).message }) }
    setBusy(false)
  }
  return (
    <div className="spot-card max-w-3xl p-6">
      <FieldsForm fields={PROFILE_FIELDS} values={values} set={(k, v) => setValues((p) => ({ ...p, [k]: v }))} />
      <div className="mt-6 flex items-center gap-4"><Btn onClick={save} disabled={busy}>{busy ? 'Saving...' : 'Save profile'}</Btn><Note {...msg} /></div>
    </div>
  )
}

/* ---------- Resume ---------- */
export function ResumePanel({ items }: { items: Resume[] }) {
  const router = useRouter()
  const [label, setLabel] = useState('')
  const [lang, setLang] = useState('all')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ ok: true, text: '' })
  async function upload(f: File | undefined) {
    if (!f) return
    setBusy(true); setMsg({ ok: true, text: '' })
    const fd = new FormData(); fd.append('file', f); fd.append('label', label); fd.append('lang', lang)
    try { await call('POST', '/api/resumes', fd); setLabel(''); setMsg({ ok: true, text: 'Uploaded.' }); router.refresh() }
    catch (e) { setMsg({ ok: false, text: (e as Error).message }) }
    setBusy(false)
  }
  async function remove(r: Resume) {
    if (!confirm('Delete this file?')) return
    try { await call('DELETE', `/api/resumes/${r.id}`); router.refresh() } catch (e) { alert((e as Error).message) }
  }
  return (
    <div className="max-w-3xl space-y-6">
      <div className="spot-card space-y-4 p-6">
        <h2 className="font-bold text-white">Upload a resume (PDF, DOC or DOCX, up to 15 MB)</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><span className="mb-1.5 block text-sm text-slate-300">Label</span><input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Resume (English)" /></div>
          <div><span className="mb-1.5 block text-sm text-slate-300">Show on</span>
            <select className="input" value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="all">Both languages</option><option value="en">English site only</option><option value="bn">Bangla site only</option>
            </select>
          </div>
        </div>
        <label className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white">
          <Download size={16} className="rotate-180" /> {busy ? 'Uploading...' : 'Choose file'}
          <input type="file" className="hidden" accept=".pdf,.doc,.docx" disabled={busy} onChange={(e) => { upload(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        <Note {...msg} />
      </div>
      {items.map((r) => (
        <div key={r.id} className="spot-card flex items-center justify-between gap-4 p-4">
          <div className="flex min-w-0 items-center gap-3"><FileText className="shrink-0 text-violet-300" />
            <div className="min-w-0"><p className="truncate font-semibold text-white">{r.label}</p><p className="truncate text-sm text-slate-500">{r.originalName} - {r.lang === 'all' ? 'both languages' : r.lang === 'en' ? 'English' : 'Bangla'}</p></div>
          </div>
          <button onClick={() => remove(r)} className="btn-ghost rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300" aria-label="Delete"><Trash2 size={16} /></button>
        </div>
      ))}
    </div>
  )
}

/* ---------- Messages ---------- */
export function MessagesPanel({ items }: { items: Message[] }) {
  const router = useRouter()
  const [open, setOpen] = useState<string | null>(null)
  async function view(m: Message) {
    setOpen(open === m.id ? null : m.id)
    if (!m.read) { await call('PUT', `/api/messages/${m.id}`).catch(() => undefined); router.refresh() }
  }
  async function remove(m: Message) {
    if (!confirm('Delete this message?')) return
    await call('DELETE', `/api/messages/${m.id}`).catch(() => undefined); router.refresh()
  }
  if (!items.length) return <div className="spot-card p-8 text-center text-slate-400">No messages yet.</div>
  return (
    <div className="max-w-3xl space-y-3">
      {items.map((m) => (
        <div key={m.id} className="spot-card">
          <button onClick={() => view(m)} className="flex w-full items-center justify-between gap-4 p-4 text-left">
            <div className="min-w-0">
              <p className="flex items-center gap-2 font-semibold text-white">{!m.read && <span className="h-2 w-2 rounded-full bg-violet-400" />}{m.name}</p>
              <p className="truncate text-sm text-slate-500">{m.subject || m.message}</p>
            </div>
            <span className="shrink-0 text-xs text-slate-500">{new Date(m.createdAt).toLocaleString()}</span>
          </button>
          {open === m.id && (
            <div className="border-t border-white/10 p-4">
              <p className="whitespace-pre-wrap text-slate-300">{m.message}</p>
              <div className="mt-4 flex gap-3">
                <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + (m.subject || ''))}`} className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"><Mail size={15} /> Reply to {m.email}</a>
                <button onClick={() => remove(m)} className="btn-ghost inline-flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm text-red-300"><Trash2 size={15} /> Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

/* ---------- Users ---------- */
export function UsersPanel({ items, meId }: { items: PublicUser[]; meId: string }) {
  const router = useRouter()
  const [f, setF] = useState({ name: '', email: '', password: '' })
  const [msg, setMsg] = useState({ ok: true, text: '' })
  async function add() {
    try { await call('POST', '/api/users', f); setF({ name: '', email: '', password: '' }); setMsg({ ok: true, text: 'Editor added.' }); router.refresh() }
    catch (e) { setMsg({ ok: false, text: (e as Error).message }) }
  }
  async function remove(u: PublicUser) {
    if (!confirm(`Remove ${u.name}?`)) return
    try { await call('DELETE', `/api/users/${u.id}`); router.refresh() } catch (e) { alert((e as Error).message) }
  }
  return (
    <div className="max-w-3xl space-y-6">
      <div className="spot-card space-y-4 p-6">
        <h2 className="font-bold text-white">Add an editor</h2>
        <p className="text-sm text-slate-400">Editors can change the content but cannot manage users.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <input className="input" placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input className="input" placeholder="Email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <input className="input" placeholder="Password (8+ characters)" type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        </div>
        <div className="flex items-center gap-4"><Btn onClick={add}><span className="inline-flex items-center gap-2"><UserPlus size={15} /> Add editor</span></Btn><Note {...msg} /></div>
      </div>
      {items.map((u) => (
        <div key={u.id} className="spot-card flex items-center justify-between gap-4 p-4">
          <div><p className="font-semibold text-white">{u.name}{u.id === meId && <span className="ml-2 text-xs text-slate-500">(you)</span>}</p><p className="text-sm text-slate-500">{u.email} - {u.role}</p></div>
          {u.role !== 'owner' && <button onClick={() => remove(u)} className="btn-ghost rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300" aria-label="Remove"><Trash2 size={16} /></button>}
        </div>
      ))}
    </div>
  )
}

/* ---------- Password ---------- */
export function PasswordPanel() {
  const [f, setF] = useState({ current: '', next: '' })
  const [msg, setMsg] = useState({ ok: true, text: '' })
  async function save() {
    try { await call('POST', '/api/auth/password', f); setF({ current: '', next: '' }); setMsg({ ok: true, text: 'Password changed.' }) }
    catch (e) { setMsg({ ok: false, text: (e as Error).message }) }
  }
  return (
    <div className="spot-card max-w-md space-y-4 p-6">
      <div><span className="mb-1.5 block text-sm text-slate-300">Current password</span><input className="input" type="password" value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} /></div>
      <div><span className="mb-1.5 block text-sm text-slate-300">New password (8+ characters)</span><input className="input" type="password" value={f.next} onChange={(e) => setF({ ...f, next: e.target.value })} /></div>
      <div className="flex items-center gap-4"><Btn onClick={save}>Change password</Btn><Note {...msg} /></div>
    </div>
  )
}
