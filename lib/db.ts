import fs from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import bcrypt from 'bcryptjs'
import type { PublicData, Schema } from './types'
import { defaults } from './seed'

export const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(process.cwd(), 'data'))
export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')
const DB_FILE = path.join(DATA_DIR, 'db.json')

const g = globalThis as unknown as { __tfDb?: Promise<Schema>; __tfLock?: Promise<unknown> }

async function write(db: Schema) {
  const tmp = DB_FILE + '.tmp'
  await fs.writeFile(tmp, JSON.stringify(db, null, 2))
  await fs.rename(tmp, DB_FILE)
}

async function seedOwner(db: Schema): Promise<boolean> {
  const email = (process.env.OWNER_EMAIL || '').trim().toLowerCase()
  const password = process.env.OWNER_PASSWORD || ''
  if (!email || !password) return false
  const owner = db.users.find((u) => u.role === 'owner')
  if (!owner) {
    db.users.push({
      id: randomUUID(),
      name: process.env.OWNER_NAME || 'Owner',
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: 'owner',
      createdAt: new Date().toISOString(),
    })
    return true
  }
  if (process.env.FORCE_OWNER_RESET === '1') {
    owner.email = email
    owner.passwordHash = await bcrypt.hash(password, 12)
    return true
  }
  return false
}

async function load(): Promise<Schema> {
  await fs.mkdir(UPLOAD_DIR, { recursive: true })
  const base = defaults()
  let db: Schema
  let fresh = false
  try {
    const saved = JSON.parse(await fs.readFile(DB_FILE, 'utf8'))
    db = { ...base, ...saved, profile: { ...base.profile, ...(saved.profile || {}) } }
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e
    db = base
    fresh = true
  }
  const changed = await seedOwner(db)
  if (fresh || changed) await write(db)
  return db
}

export function getDb(): Promise<Schema> {
  if (!g.__tfDb) g.__tfDb = load().catch((e) => { g.__tfDb = undefined; throw e })
  return g.__tfDb
}

/** Run a change against the database one at a time and save it to disk. */
export async function mutate<T>(fn: (db: Schema) => T | Promise<T>): Promise<T> {
  const run = async () => {
    const db = await getDb()
    const out = await fn(db)
    await write(db)
    return out
  }
  const p = (g.__tfLock ?? Promise.resolve()).then(run, run)
  g.__tfLock = p.catch(() => undefined)
  return p
}

export async function getPublic(): Promise<PublicData> {
  const { profile, about, skills, projects, experience, services, resumes } = await getDb()
  return { profile, about, skills, projects, experience, services, resumes }
}
