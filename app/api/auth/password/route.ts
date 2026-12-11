import bcrypt from 'bcryptjs'
import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'

export async function POST(req: Request) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const b = await req.json().catch(() => ({}))
  const current = typeof b?.current === 'string' ? b.current : ''
  const next = typeof b?.next === 'string' ? b.next : ''
  if (next.length < 8) return fail('New password must be at least 8 characters')
  if (!(await bcrypt.compare(current, a.user.passwordHash))) return fail('Current password is wrong')
  const hash = await bcrypt.hash(next, 12)
  await mutate((db) => { const u = db.users.find((x) => x.id === a.user.id); if (u) u.passwordHash = hash })
  return Response.json({ ok: true })
}
