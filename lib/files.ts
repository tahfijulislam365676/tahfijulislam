import fs from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { UPLOAD_DIR } from './db'

export const IMAGE_TYPES: Record<string, string> = {
  'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'image/gif': '.gif', 'image/svg+xml': '.svg',
}
export const DOC_TYPES: Record<string, string> = {
  'application/pdf': '.pdf', 'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
}
export const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf', '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

export const safeUploadPath = (p: unknown): string => (typeof p === 'string' && /^\/uploads\/[\w-]+\.[a-z]+$/.test(p) ? p : '')

export async function saveUpload(file: File, types: Record<string, string>, maxMb: number): Promise<{ url: string; size: number } | null> {
  const ext = types[file.type]
  if (!ext || file.size === 0 || file.size > maxMb * 1024 * 1024) return null
  await fs.mkdir(UPLOAD_DIR, { recursive: true })
  const name = `${randomUUID()}${ext}`
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()))
  return { url: `/uploads/${name}`, size: file.size }
}

export function removeUpload(p: unknown) {
  const safe = safeUploadPath(p)
  if (!safe) return
  fs.rm(path.join(UPLOAD_DIR, path.basename(safe)), { force: true }).catch(() => undefined)
}
