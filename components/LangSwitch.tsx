'use client'
import { Globe } from 'lucide-react'
import type { Lang } from '@/lib/types'

export function LangSwitch({ other, label }: { other: Lang; label: string }) {
  return (
    <a
      href={`/${other}`}
      hrefLang={other}
      lang={other}
      onClick={(e) => {
        e.preventDefault()
        document.cookie = `lang=${other}; path=/; max-age=31536000; SameSite=Lax`
        window.location.assign(`/${other}${window.location.hash}`)
      }}
      className="btn-ghost inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-200"
    >
      <Globe size={16} aria-hidden="true" />
      {label}
    </a>
  )
}
