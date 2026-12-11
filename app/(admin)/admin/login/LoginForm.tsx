'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock } from 'lucide-react'
import { call } from '@/components/admin/client'

export function LoginForm({ setup }: { setup: boolean }) {
  const router = useRouter()
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    if (setup && f.password !== f.confirm) { setErr('The two passwords do not match'); return }
    setBusy(true)
    try {
      if (setup) await call('POST', '/api/auth/setup', { name: f.name, email: f.email, password: f.password })
      else await call('POST', '/api/auth/login', { email: f.email, password: f.password })
      router.push('/admin'); router.refresh()
    } catch (x) { setErr((x as Error).message); setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="spot-card relative z-10 w-full max-w-md space-y-5 p-8">
      <div>
        <h1 className="font-display text-2xl text-white">{setup ? 'Create your admin account' : 'Dashboard login'}</h1>
        <p className="mt-1 text-sm text-slate-400">
          {setup ? 'This is the first start. Choose the email and password you will use to log in. Remember them.' : 'Sign in to manage your portfolio.'}
        </p>
      </div>
      {setup && (
        <div><span className="mb-1.5 block text-sm text-slate-300">Your name</span>
          <input className="input" required value={f.name} onChange={set('name')} autoComplete="name" /></div>
      )}
      <div><span className="mb-1.5 block text-sm text-slate-300">Email</span>
        <input className="input" type="email" required autoComplete="username" value={f.email} onChange={set('email')} /></div>
      <div><span className="mb-1.5 block text-sm text-slate-300">Password{setup ? ' (8 or more characters)' : ''}</span>
        <input className="input" type="password" required minLength={setup ? 8 : undefined} autoComplete={setup ? 'new-password' : 'current-password'} value={f.password} onChange={set('password')} /></div>
      {setup && (
        <div><span className="mb-1.5 block text-sm text-slate-300">Repeat password</span>
          <input className="input" type="password" required autoComplete="new-password" value={f.confirm} onChange={set('confirm')} /></div>
      )}
      {err && <p className="text-sm text-red-300">{err}</p>}
      <button disabled={busy} className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white disabled:opacity-60">
        <Lock size={17} /> {busy ? 'Please wait...' : setup ? 'Create account and sign in' : 'Sign in'}
      </button>
    </form>
  )
}
