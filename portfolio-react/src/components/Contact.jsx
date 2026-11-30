import { useState } from 'react'
import { profile } from '../data'
import { api } from '../api'

const empty = { name: '', email: '', message: '', website: '' }

export default function Contact() {
  const [f, setF] = useState(empty)
  const [state, setState] = useState('idle') // idle | sending | ok | error
  const [errors, setErrors] = useState({})
  const [msg, setMsg] = useState('')

  const set = (k) => (e) => setF((o) => ({ ...o, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending'); setErrors({}); setMsg('')
    try {
      await api('/api/contact', { method: 'POST', body: JSON.stringify(f) })
      setState('ok'); setF(empty)
    } catch (err) {
      setErrors(err.errors || {})
      setMsg(err.errors ? 'Please fix the highlighted fields.' : err.message || 'Could not send. Please email me directly.')
      setState('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <h2 className="reveal">Let’s work together.</h2>
      <form className="cform reveal" onSubmit={submit} noValidate>
        <div className="row">
          <label>Name
            <input value={f.name} onChange={set('name')} autoComplete="name" required minLength={2} maxLength={80} aria-invalid={!!errors.name} />
            {errors.name && <small className="err">{errors.name}</small>}
          </label>
          <label>Email
            <input type="email" value={f.email} onChange={set('email')} autoComplete="email" required maxLength={254} aria-invalid={!!errors.email} />
            {errors.email && <small className="err">{errors.email}</small>}
          </label>
        </div>
        <label>Message
          <textarea rows={5} value={f.message} onChange={set('message')} required minLength={10} maxLength={2000} aria-invalid={!!errors.message} />
          {errors.message && <small className="err">{errors.message}</small>}
        </label>
        {/* honeypot: hidden from people, bots fill it */}
        <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={f.website} onChange={set('website')} />
        <button className="btn p" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
        <p className={'status ' + state} role="status" aria-live="polite">
          {state === 'ok' && 'Thanks! Your message was sent. I’ll reply soon.'}
          {state === 'error' && msg}
        </p>
      </form>
      <p className="or">or email me directly</p>
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
    </section>
  )
}
