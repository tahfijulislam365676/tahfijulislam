import bcrypt from 'bcryptjs'
import { NextResponse } from 'next/server'
import { fail, publicUser, sessionCookie, signToken } from '@/lib/auth'
import { getDb } from '@/lib/db'
import { str } from '@/lib/sanitize'

export const runtime = 'nodejs'
const attempts = new Map<string, { count: number; first: number }>()
const WINDOW = 15 * 60 * 1000
const MAX = 8
const DUMMY = '$2a$12$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ0123'

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
  const now = Date.now()
  const rec = attempts.get(ip)
  if (rec && now - rec.first < WINDOW && rec.count >= MAX) return fail('Too many attempts. Try again later.', 429)

  const body = await req.json().catch(() => ({}))
  const email = str(body?.email, 200).toLowerCase()
  const password = typeof body?.password === 'string' ? body.password : ''
  const db = await getDb()
  const user = db.users.find((u) => u.email === email)
  const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY).catch(() => false)
  if (!user || !ok) {
    const fresh = rec && now - rec.first < WINDOW ? rec : { count: 0, first: now }
    fresh.count += 1
    attempts.set(ip, fresh)
    return fail('Invalid email or password', 401)
  }
  attempts.delete(ip)
  const res = NextResponse.json({ user: publicUser(user) })
  res.cookies.set(sessionCookie.name, await signToken(user), sessionCookie.options)
  return res
}
