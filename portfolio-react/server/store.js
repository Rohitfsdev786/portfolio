// Saves every contact message to a JSON-lines file so nothing is lost even if email fails.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import crypto from 'node:crypto'

const here = path.dirname(fileURLToPath(import.meta.url))
const DIR = process.env.DATA_DIR || (process.env.VERCEL ? '/tmp/portfolio-data' : path.join(here, 'data'))
const FILE = path.join(DIR, 'messages.jsonl')

export async function saveMessage({ name, email, message }, meta = {}) {
  await fs.mkdir(DIR, { recursive: true })
  const row = { id: crypto.randomUUID(), at: new Date().toISOString(), name, email, message, ...meta }
  await fs.appendFile(FILE, JSON.stringify(row) + '\n', 'utf8')
  return row
}

export async function readMessages(limit = 100) {
  try {
    const raw = await fs.readFile(FILE, 'utf8')
    return raw.split('\n').filter(Boolean).slice(-limit).reverse().map((l) => JSON.parse(l))
  } catch (e) {
    if (e.code === 'ENOENT') return []
    throw e
  }
}
