import Frame from './Frame'
import { facts } from '../data'

export default function About({ photo }) {
  return (
    <section id="about">
      <div className="about">
        <div className="reveal"><div className="ring"><Frame photo={photo} /></div></div>
        <div className="reveal">
          <h2>About me</h2>
          <p>I’m a full stack web developer who cares about clean code, thoughtful design and measurable results. I work across the whole product: interface, API, database and deployment.</p>
          <p>I enjoy turning rough ideas into reliable products, and I’m always learning new tools to deliver better work.</p>
          <div className="facts">{facts.map((f) => <div key={f.s}><b>{f.b}</b><span>{f.s}</span></div>)}</div>
        </div>
      </div>
    </section>
  )
}
