import fs from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import jwt from 'jsonwebtoken'
import { cookies } from 'next/headers'
import { DATA_DIR, getDb } from './db'
import type { PublicUser, User } from './types'

export const SESSION_COOKIE = 'tf_session'
const WEEK = 60 * 60 * 24 * 7

let cachedSecret: string | null = null
async function secret(): Promise<string> {
  if (cachedSecret) return cachedSecret
  const fromEnv = process.env.JWT_SECRET || ''
  if (fromEnv.length >= 16) return (cachedSecret = fromEnv)
  const file = path.join(DATA_DIR, 'jwt-secret.txt')
  await fs.mkdir(DATA_DIR, { recursive: true })
  try {
    cachedSecret = (await fs.readFile(file, 'utf8')).trim()
  } catch {
    cachedSecret = randomUUID() + randomUUID()
    await fs.writeFile(file, cachedSecret, { mode: 0o600 })
  }
  return cachedSecret
}

export const publicUser = (u: User): PublicUser => ({ id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt })

export async function signToken(u: User) {
  return jwt.sign({ sub: u.id }, await secret(), { expiresIn: WEEK })
}

export const sessionCookie = {
  name: SESSION_COOKIE,
  options: {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: WEEK,
  },
}

export async function getSessionUser(): Promise<User | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  if (!token) return null
  try {
    const payload = jwt.verify(token, await secret()) as { sub: string }
    const db = await getDb()
    return db.users.find((u) => u.id === payload.sub) ?? null
  } catch {
    return null
  }
}

function sameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  if (!origin) return true
  const allowed = new Set<string>()
  const host = req.headers.get('host')
  const fwd = req.headers.get('x-forwarded-host')
  if (host) allowed.add(host)
  if (fwd) allowed.add(fwd.split(',')[0].trim())
  try { allowed.add(new URL(process.env.SITE_URL || 'https://tahfijulislam.com').host) } catch { /* ignore */ }
  try { return allowed.has(new URL(origin).host) } catch { return false }
}

export const fail = (error: string, status = 400) => Response.json({ error }, { status })

/** Check login (and origin for write requests). Usage: const a = await guard(req); if ('res' in a) return a.res */
export async function guard(req: Request, ownerOnly = false): Promise<{ user: User } | { res: Response }> {
  if (req.method !== 'GET' && !sameOrigin(req)) return { res: fail('Bad origin', 403) }
  const user = await getSessionUser()
  if (!user) return { res: fail('Not authorized', 401) }
  if (ownerOnly && user.role !== 'owner') return { res: fail('Owner only', 403) }
  return { user }
}
