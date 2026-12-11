import { redirect } from 'next/navigation'
import { getSessionUser, publicUser } from './auth'
import { getDb } from './db'

export async function requireAdmin() {
  const user = await getSessionUser()
  if (!user) redirect('/admin/login')
  const db = await getDb()
  return { user: publicUser(user), db, unread: db.messages.filter((m) => !m.read).length }
}
