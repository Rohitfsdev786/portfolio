import { profile } from '../data'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="reveal">Have an idea? Let’s build it.</h2>
      <a className="mail reveal" href={`mailto:${profile.email}`}>{profile.email}</a>
    </section>
  )
}
