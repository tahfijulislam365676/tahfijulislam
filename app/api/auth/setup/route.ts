import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import { fail, publicUser, sessionCookie, signToken } from '@/lib/auth'
import { mutate } from '@/lib/db'
import { newId, str } from '@/lib/sanitize'
import type { User } from '@/lib/types'

/** Creates the first (owner) account. Works only while there are no users at all. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}))
  const name = str(b?.name, 100)
  const email = str(b?.email, 200).toLowerCase()
  const password = typeof b?.password === 'string' ? b.password : ''
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return fail('Please enter a valid name and email')
  if (password.length < 8) return fail('Password must be at least 8 characters')
  const hash = await bcrypt.hash(password, 12)
  const user = await mutate((db) => {
    if (db.users.length > 0) return null
    const u: User = { id: newId(), name, email, passwordHash: hash, role: 'owner', createdAt: new Date().toISOString() }
    db.users.push(u)
    return u
  })
  if (!user) return fail('Setup is already complete. Please log in.', 403)
  const res = NextResponse.json({ user: publicUser(user) }, { status: 201 })
  res.cookies.set(sessionCookie.name, await signToken(user), sessionCookie.options)
  return res
}
