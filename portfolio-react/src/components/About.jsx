import { facts, aboutCards } from '../data'

export default function About() {
  return (
    <section id="about">
      <div className="about">
        <div className="reveal acards">
          {aboutCards.map((c) => <div className="acard" key={c.t}><h3>{c.t}</h3><p>{c.d}</p></div>)}
        </div>
        <div className="reveal">
          <h2>About me</h2>
          <p>I’m a BCA 2026 graduate aiming for a full stack web developer role. I care about clean code, thoughtful design and building things that actually work, from the interface to the server.</p>
          <p>I build projects with HTML, CSS, JavaScript, React and Tailwind CSS, and I can also build and manage websites with the help of AI tools. I’m always learning new tools to ship better work.</p>
          <div className="facts">{facts.map((f) => <div key={f.s}><b>{f.b}</b><span>{f.s}</span></div>)}</div>
        </div>
      </div>
    </section>
  )
}
