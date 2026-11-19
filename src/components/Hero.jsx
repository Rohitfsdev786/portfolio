import Frame from './Frame'
import { profile } from '../data'
import { useTypewriter } from '../hooks'

export default function Hero({ photo, onPhoto }) {
  const text = useTypewriter(profile.roles)
  const upload = (e) => {
    const f = e.target.files[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => onPhoto(r.result)
    r.readAsDataURL(f)
  }
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-text">
          <span className="tag reveal"><i className="dot" /> Available for work in 2027</span>
          <h1 className="reveal">I build fast, <em>scalable</em> products end to end.</h1>
          <p className="role reveal">I’m a <b>{text}</b><span className="caret" /></p>
          <p className="lead reveal">Hi, I’m {profile.name} — a full stack web developer. From pixel-perfect interfaces to reliable APIs and databases, I ship products that people enjoy using.</p>
          <div className="cta reveal"><a className="btn p" href="#work">View my work</a><a className="btn s" href="#contact">Let’s talk</a></div>
        </div>
        <label className="photo reveal">
          <input type="file" accept="image/*" hidden onChange={upload} />
          <div className="orbit"><i /></div><div className="orbit o2"><i /></div>
          <div className="ring"><Frame photo={photo} /></div>
          <span className="badge"><b>{profile.years}+ years</b>Full stack experience</span>
          <span className="hint">Click to preview your photo</span>
        </label>
      </div>
    </section>
  )
}
