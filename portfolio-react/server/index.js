import app from './app.js'

const PORT = Number(process.env.PORT) || 5000
const server = app.listen(PORT, () => {
  const mail = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS ? 'ON' : 'OFF - messages saved only'
  console.log(`Portfolio server on http://localhost:${PORT} (mail ${mail})`)
})

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => server.close(() => process.exit(0)))
}
