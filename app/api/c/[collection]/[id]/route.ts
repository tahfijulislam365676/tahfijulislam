import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'
import { removeUpload } from '@/lib/files'
import { COLLECTIONS } from '@/lib/sanitize'
import type { CollectionKey } from '@/lib/types'

type Ctx = { params: Promise<{ collection: string; id: string }> }
type Row = Record<string, unknown> & { id: string }

export async function PUT(req: Request, { params }: Ctx) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const { collection, id } = await params
  const cfg = COLLECTIONS[collection as CollectionKey]
  if (!cfg) return fail('Not found', 404)
  const data = cfg.clean(await req.json().catch(() => ({})))
  if (!cfg.valid(data)) return fail('A title or name is required')
  const out = await mutate((db) => {
    const list = db[collection as CollectionKey] as unknown as Row[]
    const i = list.findIndex((x) => x.id === id)
    if (i < 0) return null
    for (const f of cfg.files) if (list[i][f] && list[i][f] !== data[f]) removeUpload(list[i][f])
    list[i] = { id, ...data }
    return list[i]
  })
  return out ? Response.json(out) : fail('Not found', 404)
}

export async function DELETE(req: Request, { params }: Ctx) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const { collection, id } = await params
  const cfg = COLLECTIONS[collection as CollectionKey]
  if (!cfg) return fail('Not found', 404)
  const ok = await mutate((db) => {
    const list = db[collection as CollectionKey] as unknown as Row[]
    const item = list.find((x) => x.id === id)
    if (!item) return false
    for (const f of cfg.files) removeUpload(item[f])
    ;(db as unknown as Record<string, Row[]>)[collection] = list.filter((x) => x.id !== id)
    return true
  })
  return ok ? Response.json({ ok: true }) : fail('Not found', 404)
}
