import { accents } from '../data'
import { applyAccent } from '../hooks'

export default function Navbar({ dark, onToggle, onPalette }) {
  const pick = (c) => { applyAccent(c); try { localStorage.setItem('acc', c) } catch {} }
  return (
    <nav>
      <div className="logo">YN.dev</div>
      <div className="nav-r">
        <a href="#about">About</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#stack">Stack</a><a href="#contact">Contact</a>
        <span className="dots">
          {accents.map((c) => <button key={c} style={{ background: c }} aria-label="Accent color" onClick={() => pick(c)} />)}
        </span>
        <button className="kbtn" onClick={onPalette}>Ctrl K</button>
        <button id="theme" aria-label="Toggle theme" onClick={onToggle}>{dark ? '☀' : '☾'}</button>
      </div>
    </nav>
  )
}
