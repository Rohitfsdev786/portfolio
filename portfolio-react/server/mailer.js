// Sends the contact message to your inbox through SMTP (Gmail app password works).
import nodemailer from 'nodemailer'

const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

let transporter
function getTransporter() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465
    transporter = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  }
  return transporter
}

export const mailConfigured = () => Boolean(getTransporter())

/** @returns {Promise<'sent'|'skipped'>} */
export async function sendContactMail({ name, email, message }) {
  const t = getTransporter()
  if (!t) return 'skipped'
  await t.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO || process.env.SMTP_USER,
    replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
    subject: `New portfolio message from ${name}`.slice(0, 150),
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
  })
  return 'sent'
}
