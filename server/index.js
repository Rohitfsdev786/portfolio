import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { validateContact } from './validate.js'
import { saveMessage, readMessages } from './store.js'
import { sendContactMail, mailConfigured } from './mailer.js'
import { getGithubActivity } from './github.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.resolve(here, '../dist')
const PORT = Number(process.env.PORT) || 5000
const isProd = process.env.NODE_ENV === 'production'
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'Rohitfsdev786'

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1) // correct client IP behind Render/Railway/Nginx (needed for rate limiting)

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: {
      'default-src': ["'self'"],
      'script-src': ["'self'"],
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
      'img-src': ["'self'", 'data:', 'https:'],
      'connect-src': ["'self'"],
      'object-src': ["'none'"],
      'base-uri': ["'self'"],
      'form-action': ["'self'"],
      'frame-ancestors': ["'none'"],
    },
  },
}))

if (process.env.CLIENT_ORIGIN) {
  app.use('/api', cors({ origin: process.env.CLIENT_ORIGIN.split(',').map((s) => s.trim()), methods: ['GET', 'POST'] }))
}

if (!isProd) app.use((req, _res, next) => { console.log(req.method, req.url); next() })

app.use(express.json({ limit: '10kb' }))

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: true, legacyHeaders: false })
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false,
  message: { ok: false, error: 'Too many messages. Please try again in a few minutes.' },
})
app.use('/api', apiLimiter)

// ---------- API ----------
app.get('/api/health', (_req, res) => res.json({ ok: true, uptime: Math.round(process.uptime()) }))

app.get('/api/config', (_req, res) => {
  res.json({
    resume: fs.existsSync(path.join(DIST, 'resume.pdf')) || fs.existsSync(path.resolve(here, '../public/resume.pdf')),
    mail: mailConfigured(),
  })
})

app.post('/api/contact', contactLimiter, async (req, res) => {
  const result = validateContact(req.body)
  if (result.spam) return res.json({ ok: true }) // pretend success to bots
  if (!result.ok) return res.status(400).json({ ok: false, errors: result.errors })

  const { value } = result
  const [saved, mailed] = await Promise.allSettled([
    saveMessage(value, { ip: req.ip, ua: String(req.get('user-agent') || '').slice(0, 200) }),
    sendContactMail(value),
  ])
  if (saved.status === 'rejected') console.error('save failed:', saved.reason?.message)
  if (mailed.status === 'rejected') console.error('mail failed:', mailed.reason?.message)

  const stored = saved.status === 'fulfilled'
  const emailed = mailed.status === 'fulfilled' && mailed.value === 'sent'
  if (!stored && !emailed) return res.status(500).json({ ok: false, error: 'Could not send your message. Please email me directly.' })
  res.json({ ok: true })
})

app.get('/api/github/activity', async (_req, res) => {
  try {
    res.set('Cache-Control', 'public, max-age=600')
    res.json(await getGithubActivity(GITHUB_USERNAME, process.env.GITHUB_TOKEN))
  } catch (err) {
    console.error('github failed:', err.message)
    res.status(502).json({ ok: false, error: 'GitHub activity is unavailable right now.' })
  }
})

app.get('/api/admin/messages', async (req, res) => {
  const token = process.env.ADMIN_TOKEN
  if (!token) return res.status(404).json({ ok: false, error: 'Not found' })
  const given = Buffer.from((req.get('authorization') || '').replace(/^Bearer\s+/i, ''))
  const want = Buffer.from(token)
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) return res.status(401).json({ ok: false, error: 'Unauthorized' })
  res.set('Cache-Control', 'no-store')
  res.json({ ok: true, messages: await readMessages(200) })
})

app.use('/api', (_req, res) => res.status(404).json({ ok: false, error: 'Not found' }))

// ---------- Frontend (built by `npm run build`) ----------
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST, { maxAge: isProd ? '7d' : 0, setHeaders: (r, f) => { if (f.endsWith('.html')) r.setHeader('Cache-Control', 'no-cache') } }))
  app.get('*', (req, res) => {
    if (path.extname(req.path)) return res.status(404).type('text').send('Not found')
    res.sendFile(path.join(DIST, 'index.html'))
  })
} else {
  app.get('/', (_req, res) => res.type('text').send('API is running. Run `npm run build` to serve the website from here, or use `npm run dev`.'))
}

// ---------- Errors ----------
app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, error: 'Invalid JSON.' })
  if (err.type === 'entity.too.large') return res.status(413).json({ ok: false, error: 'Request too large.' })
  console.error(err)
  res.status(500).json({ ok: false, error: 'Something went wrong.' })
})

const server = app.listen(PORT, () => console.log(`Portfolio server on http://localhost:${PORT}  (mail ${mailConfigured() ? 'ON' : 'OFF - messages saved to file only'})`))
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => server.close(() => process.exit(0)))
