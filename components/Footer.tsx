import { ArrowRight } from 'lucide-react'
import { numberFmt, type D } from '@/lib/i18n'
import type { Lang } from '@/lib/types'

export function Footer({ lang, dict, name }: { lang: Lang; dict: D; name: string }) {
  const year = numberFmt(new Date().getFullYear(), lang, { useGrouping: false })
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row">
        <p>&copy; {year} {name}. {dict.footer.rights}</p>
        <p>{dict.footer.built}</p>
        <a href="#home" className="arrow-slide link-underline inline-flex items-center gap-2 text-slate-400 hover:text-white">
          {dict.footer.top} <ArrowRight size={14} className="-rotate-90" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
