import { useState } from 'react'
import { accents } from '../data'
import { applyAccent } from '../hooks'

const links = [['about', 'About'], ['work', 'Work'], ['experience', 'Experience'], ['stack', 'Stack'], ['contact', 'Contact']]

export default function Navbar({ onPalette }) {
  const [open, setOpen] = useState(false)
  const pick = (c) => { applyAccent(c); try { localStorage.setItem('acc', c) } catch {} }
  return (
    <nav>
      <a className="logo" href="#top" aria-label="Home">Rohitfsdev</a>
      <div className="nav-r">
        {links.map(([id, label]) => <a key={id} className="nl" href={`#${id}`}>{label}</a>)}
        <span className="dots">
          {accents.map((c) => <button key={c} style={{ background: c }} aria-label={`Accent color ${c}`} onClick={() => pick(c)} />)}
        </span>
        <button className="kbtn" onClick={onPalette}>Ctrl K</button>
        <a className="rbtn" href="/resume.pdf" target="_blank" rel="noopener">Resume</a>
        <a className="hire" href="#contact">Hire me</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? '✕' : '☰'}</button>
      </div>
      {open && (
        <div className="mnav" onClick={() => setOpen(false)}>
          {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a href="/resume.pdf" target="_blank" rel="noopener">Resume</a>
        </div>
      )}
    </nav>
  )
}
