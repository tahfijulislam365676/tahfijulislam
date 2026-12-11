'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Briefcase, FileText, FolderKanban, LayoutDashboard, Globe, KeyRound, LogOut, Mail, Menu, Sparkles, UserRound, Users, Wrench, X, Home } from 'lucide-react'
import { Background } from '../Background'
import { call } from './client'

const NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/profile', label: 'Profile and hero', icon: UserRound },
  { href: '/admin/about', label: 'About', icon: Home },
  { href: '/admin/skills', label: 'Skills', icon: Sparkles },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/experience', label: 'Experience', icon: Briefcase },
  { href: '/admin/services', label: 'Services', icon: Wrench },
  { href: '/admin/resume', label: 'Resume files', icon: FileText },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/users', label: 'Users', icon: Users, owner: true },
  { href: '/admin/password', label: 'Password', icon: KeyRound },
]

export function Shell({ user, unread, title, children }: { user: { name: string; role: string }; unread: number; title: string; children: React.ReactNode }) {
  const path = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  async function logout() { await call('POST', '/api/auth/logout').catch(() => undefined); router.push('/admin/login'); router.refresh() }

  const nav = (
    <nav className="space-y-1">
      {NAV.filter((n) => !n.owner || user.role === 'owner').map((n) => {
        const active = path === n.href
        return (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 hover:translate-x-1 ${active ? 'bg-violet-500/15 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
            <n.icon size={17} /> {n.label}
            {n.href === '/admin/messages' && unread > 0 && <span className="ml-auto rounded-full bg-violet-500 px-2 py-0.5 text-xs text-white">{unread}</span>}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <div className="page-bg min-h-screen">
      <Background />
      <div className="relative z-10 flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-black/20 p-5 backdrop-blur-xl lg:block">
          <p className="mb-6 font-display text-lg font-bold text-white">Dashboard</p>
          {nav}
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/10 bg-[#050816]/80 px-5 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <button onClick={() => setOpen(true)} className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden" aria-label="Menu"><Menu size={18} /></button>
              <h1 className="font-display text-lg font-bold text-white">{title}</h1>
            </div>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" className="btn-ghost hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 sm:inline-flex"><Globe size={15} /> View site</a>
              <span className="hidden text-sm text-slate-400 sm:block">{user.name}</span>
              <button onClick={logout} className="btn-ghost inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200"><LogOut size={15} /> Log out</button>
            </div>
          </header>
          <div className="p-5 sm:p-8">{children}</div>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/70 lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-72 bg-[#0b1022] p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between"><p className="font-display text-lg font-bold text-white">Dashboard</p>
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-slate-300"><X size={18} /></button></div>
            {nav}
          </aside>
        </div>
      )}
    </div>
  )
}
