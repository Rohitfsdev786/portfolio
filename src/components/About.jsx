import Frame from './Frame'
import { facts } from '../data'

export default function About({ photo }) {
  return (
    <section id="about">
      <div className="about">
        <div className="reveal"><div className="ring"><Frame photo={photo} /></div></div>
        <div className="reveal">
          <h2>About me</h2>
          <p>I’m a BCA 2026 graduate aiming for a full stack web developer role. I care about clean code, thoughtful design and building things that actually work, from the interface to the server.</p>
          <p>I build projects with HTML, CSS, JavaScript, React and Tailwind CSS, and I’m always learning new tools to ship better work.</p>
          <div className="facts">{facts.map((f) => <div key={f.s}><b>{f.b}</b><span>{f.s}</span></div>)}</div>
        </div>
      </div>
    </section>
  )
}
