import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'
import { COLLECTIONS, newId } from '@/lib/sanitize'
import type { CollectionKey } from '@/lib/types'

export async function POST(req: Request, { params }: { params: Promise<{ collection: string }> }) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const { collection } = await params
  const cfg = COLLECTIONS[collection as CollectionKey]
  if (!cfg) return fail('Not found', 404)
  const data = cfg.clean(await req.json().catch(() => ({})))
  if (!cfg.valid(data)) return fail('A title or name is required')
  const item = { id: newId(), ...data }
  await mutate((db) => { (db[collection as CollectionKey] as unknown[]).push(item) })
  return Response.json(item, { status: 201 })
}
