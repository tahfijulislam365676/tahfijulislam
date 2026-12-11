import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const a = await guard(req, true)
  if ('res' in a) return a.res
  const { id } = await params
  const out = await mutate((db) => {
    const t = db.users.find((u) => u.id === id)
    if (!t) return 'missing'
    if (t.role === 'owner') return 'owner'
    db.users = db.users.filter((u) => u.id !== id)
    return 'ok'
  })
  if (out === 'missing') return fail('Not found', 404)
  if (out === 'owner') return fail('The owner cannot be removed')
  return Response.json({ ok: true })
}
