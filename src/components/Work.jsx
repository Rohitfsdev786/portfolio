import { useEffect, useRef, useState } from 'react'
import { work } from '../data'

function Counter({ n }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    let t
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      let i = 0
      t = setInterval(() => { i++; setV(i); if (i >= n) clearInterval(t) }, 60)
      io.disconnect()
    })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(t) }
  }, [n])
  return <div className="big" ref={ref}>{v}+</div>
}

function tilt(e) {
  const c = e.currentTarget, r = c.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
  c.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`
}

export default function Work() {
  return (
    <section id="work">
      <h2 className="reveal">Selected work</h2>
      <div className="bento">
        {work.map((w) => (
          <div key={w.title} className={'card reveal' + (w.wide ? ' w2' : '')} onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}>
            {w.thumb && <div className="thumb" />}
            {w.type === 'stat' && <Counter n={w.n} />}
            <h3>{w.title}</h3>
            <p>{w.text}</p>
            {w.tags && <div className="chips">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>}
          </div>
        ))}
      </div>
    </section>
  )
}
