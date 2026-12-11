'use client'
import { useState } from 'react'
import { Check, Send } from 'lucide-react'
import type { D } from '@/lib/i18n'

export function ContactForm({ labels }: { labels: D['contact'] }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form).entries())
    setState('sending')
    try {
      const res = await fetch('/api/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      if (res.ok) { form.reset(); setState('ok'); return }
      const data = await res.json().catch(() => ({}))
      setError(data?.error === 'rate' ? labels.rate : data?.error === 'invalid' ? labels.invalid : labels.network)
    } catch {
      setError(labels.network)
    }
    setState('error')
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-slate-400">{labels.name}</span>
          <input name="name" required maxLength={100} autoComplete="name" className="input" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-slate-400">{labels.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className="input" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm text-slate-400">{labels.subject}</span>
        <input name="subject" maxLength={150} className="input" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm text-slate-400">{labels.message}</span>
        <textarea name="message" required rows={5} maxLength={3000} className="input resize-y" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={state === 'sending'} className="btn-primary arrow-slide inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-white disabled:opacity-60">
        {state === 'sending' ? labels.sending : labels.send} <Send size={17} className="go" aria-hidden="true" />
      </button>
      <div aria-live="polite">
        {state === 'ok' && <p className="flex items-center gap-2 text-emerald-300"><Check size={18} aria-hidden="true" />{labels.success}</p>}
        {state === 'error' && <p className="text-red-300">{error}</p>}
      </div>
    </form>
  )
}
