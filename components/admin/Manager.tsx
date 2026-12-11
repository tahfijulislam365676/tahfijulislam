'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { call } from './client'
import { CONFIGS, type Item } from './configs'
import { FieldsForm } from './fields'

export function Manager({ section, items }: { section: string; items: Item[] }) {
  const cfg = CONFIGS[section]
  const router = useRouter()
  const [editing, setEditing] = useState<Item | 'new' | null>(null)
  const [values, setValues] = useState<Record<string, unknown>>({})
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const open = (it: Item | 'new') => {
    setEditing(it); setErr('')
    setValues(it === 'new' ? { ...cfg.defaults } : { ...it })
  }
  async function save() {
    setBusy(true); setErr('')
    try {
      if (editing === 'new') await call('POST', `/api/c/${cfg.collection}`, values)
      else if (editing) await call('PUT', `/api/c/${cfg.collection}/${editing.id}`, values)
      setEditing(null); router.refresh()
    } catch (e) { setErr((e as Error).message) }
    setBusy(false)
  }
  async function remove(it: Item) {
    if (!confirm(`Delete this ${cfg.noun}?`)) return
    try { await call('DELETE', `/api/c/${cfg.collection}/${it.id}`); router.refresh() } catch (e) { alert((e as Error).message) }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-slate-400">{items.length} {cfg.noun}{items.length === 1 ? '' : 's'}</p>
        <button onClick={() => open('new')} className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> Add {cfg.noun}</button>
      </div>

      <div className="space-y-3">
        {items.length === 0 && <div className="spot-card p-8 text-center text-slate-400">Nothing here yet.</div>}
        {items.map((it) => (
          <div key={it.id} className="spot-card flex items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{cfg.title(it) || '(untitled)'}</p>
              {cfg.subtitle && <p className="truncate text-sm text-slate-500">{cfg.subtitle(it)}</p>}
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => open(it)} className="btn-ghost rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300" aria-label="Edit"><Pencil size={16} /></button>
              <button onClick={() => remove(it)} className="btn-ghost rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300" aria-label="Delete"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) setEditing(null) }}>
          <div className="my-8 w-full max-w-3xl rounded-2xl border border-white/10 bg-[#0b1022] p-6">
            <h2 className="mb-6 text-xl font-bold text-white">{editing === 'new' ? `Add ${cfg.noun}` : `Edit ${cfg.noun}`}</h2>
            <FieldsForm fields={cfg.fields} values={values} set={(k, v) => setValues((p) => ({ ...p, [k]: v }))} />
            {err && <p className="mt-4 text-sm text-red-300">{err}</p>}
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="btn-ghost rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-slate-200">Cancel</button>
              <button onClick={save} disabled={busy} className="btn-primary rounded-xl px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{busy ? 'Saving...' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
