import { guard } from '@/lib/auth'
import { mutate } from '@/lib/db'
import { removeUpload, safeUploadPath } from '@/lib/files'
import { bool, email, l, ll, phone, url } from '@/lib/sanitize'

export async function PUT(req: Request) {
  const a = await guard(req)
  if ('res' in a) return a.res
  const b = await req.json().catch(() => ({}))
  const out = await mutate((db) => {
    const p = db.profile
    const old = p.photo
    const name = l(b.name, 100)
    if (name.en || name.bn) p.name = name
    p.title = l(b.title, 150)
    p.welcome = l(b.welcome, 200)
    p.tagline = l(b.tagline, 500)
    p.roles = ll(b.roles, 8, 100)
    p.location = l(b.location, 100)
    p.photo = typeof b.photo === 'string' ? safeUploadPath(b.photo) : p.photo
    p.available = bool(b.available)
    p.email = email(b.email)
    p.phone = phone(b.phone)
    p.whatsapp = phone(b.whatsapp)
    p.github = url(b.github)
    p.facebook = url(b.facebook)
    p.linkedin = url(b.linkedin)
    if (old && old !== p.photo) removeUpload(old)
    return p
  })
  return Response.json(out)
}
