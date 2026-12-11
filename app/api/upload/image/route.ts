import { fail, guard } from '@/lib/auth'
import { IMAGE_TYPES, saveUpload } from '@/lib/files'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const form = await req.formData().catch(() => null)
  const file = form?.get('file')
  if (!(file instanceof File)) return fail('No file received')
  const saved = await saveUpload(file, IMAGE_TYPES, 5)
  if (!saved) return fail('Only PNG, JPG, WEBP, GIF or SVG up to 5MB')
  return Response.json({ url: saved.url })
}
