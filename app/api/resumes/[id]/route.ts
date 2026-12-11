import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'
import { removeUpload } from '@/lib/files'

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const { id } = await params
  const ok = await mutate((db) => {
    const item = db.resumes.find((x) => x.id === id)
    if (!item) return false
    removeUpload(item.file)
    db.resumes = db.resumes.filter((x) => x.id !== id)
    return true
  })
  return ok ? Response.json({ ok: true }) : fail('Not found', 404)
}
