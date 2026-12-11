import fs from 'node:fs/promises'
import path from 'node:path'
import { UPLOAD_DIR } from '@/lib/db'
import { MIME_BY_EXT } from '@/lib/files'

export const runtime = 'nodejs'

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  if (!/^[\w-]+\.[a-z]+$/.test(name)) return new Response('Not found', { status: 404 })
  const type = MIME_BY_EXT[path.extname(name)]
  if (!type) return new Response('Not found', { status: 404 })
  try {
    const buf = await fs.readFile(path.join(UPLOAD_DIR, name))
    return new Response(new Uint8Array(buf), {
      headers: {
        'Content-Type': type,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
        'Cross-Origin-Resource-Policy': 'same-origin',
      },
    })
  } catch {
    return new Response('Not found', { status: 404 })
  }
}
