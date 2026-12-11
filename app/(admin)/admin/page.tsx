import Link from 'next/link'
import { Shell } from '@/components/admin/Shell'
import { requireAdmin } from '@/lib/admin'

export const dynamic = 'force-dynamic'

export default async function Overview() {
  const { user, db, unread } = await requireAdmin()
  const cards = [
    ['Projects', db.projects.length, '/admin/projects'],
    ['Skills', db.skills.length, '/admin/skills'],
    ['Services', db.services.length, '/admin/services'],
    ['Experience', db.experience.length, '/admin/experience'],
    ['Resume files', db.resumes.length, '/admin/resume'],
    ['Unread messages', unread, '/admin/messages'],
  ] as const
  return (
    <Shell user={user} unread={unread} title="Overview">
      <p className="mb-6 max-w-2xl text-slate-400">Everything on the public site is edited here. Every text has an English and a Bangla field, so both language versions stay in sync.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([label, n, href]) => (
          <Link key={label} href={href} className="spot-card block p-6">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-2 font-display text-4xl font-bold text-white">{n}</p>
          </Link>
        ))}
      </div>
    </Shell>
  )
}
