// Input validation + sanitising for the contact form.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const clean = (v) => (typeof v === 'string' ? v.replace(CONTROL, '').trim() : '')
const oneLine = (v) => clean(v).replace(/[\r\n]+/g, ' ')

export function validateContact(body = {}) {
  // Honeypot: real users never see/fill this field, bots do.
  if (typeof body.website === 'string' && body.website.trim() !== '') return { ok: false, spam: true, errors: {} }

  const value = {
    name: oneLine(body.name),
    email: oneLine(body.email).toLowerCase(),
    message: clean(body.message),
  }
  const errors = {}
  if (value.name.length < 2 || value.name.length > 80) errors.name = 'Name must be 2–80 characters.'
  if (value.email.length > 254 || !EMAIL.test(value.email)) errors.email = 'Please enter a valid email address.'
  if (value.message.length < 10 || value.message.length > 2000) errors.message = 'Message must be 10–2000 characters.'

  return { ok: Object.keys(errors).length === 0, spam: false, errors, value }
}
