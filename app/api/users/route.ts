import bcrypt from 'bcryptjs'
import { fail, guard, publicUser } from '@/lib/auth'
import { getDb, mutate } from '@/lib/db'
import { newId, str } from '@/lib/sanitize'
import type { User } from '@/lib/types'

export async function GET(req: Request) {
  const a = await guard(req, true)
  if ('res' in a) return a.res
  return Response.json((await getDb()).users.map(publicUser))
}

export async function POST(req: Request) {
  const a = await guard(req, true)
  if ('res' in a) return a.res
  const b = await req.json().catch(() => ({}))
  const name = str(b?.name, 100)
  const email = str(b?.email, 200).toLowerCase()
  const password = typeof b?.password === 'string' ? b.password : ''
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return fail('Valid name and email required')
  if (password.length < 8) return fail('Password must be at least 8 characters')
  const hash = await bcrypt.hash(password, 12)
  const result = await mutate((db) => {
    if (db.users.some((u) => u.email === email)) return null
    const user: User = { id: newId(), name, email, passwordHash: hash, role: 'editor', createdAt: new Date().toISOString() }
    db.users.push(user)
    return user
  })
  if (!result) return fail('Email already exists', 409)
  return Response.json(publicUser(result), { status: 201 })
}
