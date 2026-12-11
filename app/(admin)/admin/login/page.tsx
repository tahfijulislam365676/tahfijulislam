import { redirect } from 'next/navigation'
import { Background } from '@/components/Background'
import { getSessionUser } from '@/lib/auth'
import { getDb } from '@/lib/db'
import { LoginForm } from './LoginForm'

export const dynamic = 'force-dynamic'

export default async function LoginPage() {
  if (await getSessionUser()) redirect('/admin')
  const setup = (await getDb()).users.length === 0
  return (
    <div className="page-bg flex min-h-screen items-center justify-center p-5">
      <Background />
      <LoginForm setup={setup} />
    </div>
  )
}
