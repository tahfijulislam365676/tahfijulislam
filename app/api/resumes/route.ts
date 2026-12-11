import { fail, guard } from '@/lib/auth'
import { mutate } from '@/lib/db'
import { DOC_TYPES, saveUpload } from '@/lib/files'
import { newId, str } from '@/lib/sanitize'
import type { Resume } from '@/lib/types'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) return fail('No file received')
  const saved = await saveUpload(file, DOC_TYPES, 15)
  if (!saved) return fail('Only PDF, DOC or DOCX up to 15MB')
  const langRaw = str(form?.get('lang'), 10)
  const item: Resume = {
    id: newId(),
    label: str(form?.get('label'), 100) || file.name.slice(0, 100),
    lang: langRaw === 'en' || langRaw === 'bn' ? langRaw : 'all',
    file: saved.url,
    originalName: file.name.slice(0, 150),
    size: saved.size,
    createdAt: new Date().toISOString(),
  }
  await mutate((db) => { db.resumes.push(item) })
  return Response.json(item, { status: 201 })
}
