import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'

type Ctx = { params: Promise<{ id: string }> }

export async function PUT(req: Request, { params }: Ctx) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const { id } = await params
  const ok = await mutate((db) => { const m = db.messages.find((x) => x.id === id); if (m) m.read = true; return Boolean(m) })
  return ok ? Response.json({ ok: true }) : fail('Not found', 404)
}

export async function DELETE(req: Request, { params }: Ctx) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const { id } = await params
  await mutate((db) => { db.messages = db.messages.filter((x) => x.id !== id) })
  return Response.json({ ok: true })
}
