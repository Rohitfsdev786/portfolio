import { useMemo } from 'react'
import { stack } from '../data'

export default function Stack() {
  const cells = useMemo(() => Array.from({ length: 26 * 7 }, () => {
    const v = Math.random()
    return v < 0.35 ? 0 : v < 0.6 ? 1 : v < 0.8 ? 2 : v < 0.93 ? 3 : 4
  }), [])
  return (
    <section id="stack">
      <h2 className="reveal">Tech stack</h2>
      <div className="stack reveal">{stack.map((s) => <span key={s}>{s}</span>)}</div>
      <div className="heat reveal">{cells.map((l, i) => <i key={i} className={'l' + l} />)}</div>
      <p className="cap">Coding activity (sample data — connect your GitHub later)</p>
    </section>
  )
}
