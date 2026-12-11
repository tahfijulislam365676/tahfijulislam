import { fail, guard } from '@/lib/auth'
import { getDb, mutate } from '@/lib/db'
import { email, newId, str } from '@/lib/sanitize'

const hits = new Map<string, number[]>()
const WINDOW = 60 * 60 * 1000
const MAX = 5

export async function GET(req: Request) {
  const a = await guard(req)
  if ('res' in a) return a.res
  return Response.json((await getDb()).messages)
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}))
  if (str(b?.website, 100)) return Response.json({ ok: true }, { status: 201 }) // honeypot
  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
  if (recent.length >= MAX) return fail('rate', 429)
  const name = str(b?.name, 100)
  const mail = email(b?.email)
  const message = str(b?.message, 3000)
  if (!name || !mail || !message) return fail('invalid', 400)
  recent.push(now)
  hits.set(ip, recent)
  await mutate((db) => {
    db.messages.unshift({ id: newId(), name, email: mail, subject: str(b?.subject, 150), message, read: false, createdAt: new Date().toISOString() })
    db.messages = db.messages.slice(0, 500)
  })
  return Response.json({ ok: true }, { status: 201 })
}
