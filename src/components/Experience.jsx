import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="reveal">Education &amp; training</h2>
      <div className="tl reveal">
        {experience.map((x) => (
          <div className="it" key={x.title}><small>{x.when}</small><h3>{x.title}</h3><p>{x.text}</p></div>
        ))}
      </div>
    </section>
  )
}
