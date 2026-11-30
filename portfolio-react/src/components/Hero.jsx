import Frame from './Frame'
import { profile } from '../data'
import { useTypewriter } from '../hooks'

export default function Hero({ photo }) {
  const text = useTypewriter(profile.roles)
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-text">
          <span className="tag reveal"><i className="dot" /> Seeking full-time roles · 2027</span>
          <h1 className="reveal">Full stack developer building <em>reliable</em> web products.</h1>
          <p className="role reveal">I’m a <b>{text}</b><span className="caret" /></p>
          <p className="lead reveal">I’m {profile.name}, a BCA 2026 graduate looking for a full stack developer role starting in 2027. I build clean, responsive, user-focused web apps with React, JavaScript and Tailwind CSS.</p>
          <div className="cta reveal">
            <a className="btn p" href="#work">View my work</a>
            <a className="btn s" href="#contact">Contact me</a>
            <a className="btn s" href="/resume.pdf" target="_blank" rel="noopener">Resume ↓</a>
          </div>
        </div>
        <div className="photo reveal">
          <div className="ring"><Frame photo={photo} /></div>
          <span className="badge"><b>BCA 2026</b>Full stack fresher</span>
        </div>
      </div>
    </section>
  )
}
