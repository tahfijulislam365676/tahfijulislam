import { notFound } from 'next/navigation'
import { Shell } from '@/components/admin/Shell'
import { CONFIGS } from '@/components/admin/configs'
import { Manager } from '@/components/admin/Manager'
import { MessagesPanel, PasswordPanel, ProfilePanel, ResumePanel, UsersPanel } from '@/components/admin/Panels'
import { requireAdmin } from '@/lib/admin'
import { publicUser } from '@/lib/auth'

export const dynamic = 'force-dynamic'
const TITLES: Record<string, string> = {
  profile: 'Profile and hero', about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience',
  services: 'Services', resume: 'Resume files', messages: 'Messages', users: 'Users', password: 'Password',
}

export default async function Section({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!TITLES[section]) notFound()
  const { user, db, unread } = await requireAdmin()
  if (section === 'users' && user.role !== 'owner') notFound()

  let body: React.ReactNode
  if (section === 'profile') body = <ProfilePanel profile={db.profile} />
  else if (section === 'resume') body = <ResumePanel items={db.resumes} />
  else if (section === 'messages') body = <MessagesPanel items={db.messages} />
  else if (section === 'users') body = <UsersPanel items={db.users.map(publicUser)} meId={user.id} />
  else if (section === 'password') body = <PasswordPanel />
  else if (CONFIGS[section]) body = <Manager section={section} items={db[section as 'about'] as unknown as { id: string }[]} />
  else notFound()

  return <Shell user={user} unread={unread} title={TITLES[section]}>{body}</Shell>
}
