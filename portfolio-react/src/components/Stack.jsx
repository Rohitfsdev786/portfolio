import { useEffect, useMemo, useState } from 'react'
import { stack, profile } from '../data'
import { api } from '../api'

const level = (n) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4)

export default function Stack() {
  const [data, setData] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => { api('/api/github/activity').then(setData).catch(() => setFailed(true)) }, [])

  const cells = useMemo(() => {
    if (!data) return null
    const lead = new Date(data.days[0].date + 'T00:00:00Z').getUTCDay() // weekday offset so columns are Sun–Sat
    return [...Array(lead).fill(null), ...data.days]
  }, [data])

  return (
    <section id="stack">
      <h2 className="reveal">Tech stack</h2>
      <div className="stack reveal">{stack.map((s) => <span key={s}>{s}</span>)}</div>
      {cells && (
        <div className="heat reveal" role="img" aria-label="GitHub activity over the last 6 months">
          {cells.map((d, i) => d
            ? <i key={i} className={'l' + level(d.count)} title={`${d.count} on ${d.date}`} />
            : <i key={i} className="x" />)}
        </div>
      )}
      <p className="cap">
        {cells && <>{data.total} {data.source === 'graphql' ? 'contributions' : 'recent public events'} in the last 6 months · </>}
        {failed && 'GitHub activity unavailable right now · '}
        <a href={profile.github} target="_blank" rel="noopener noreferrer">@{profile.githubUser} on GitHub</a>
      </p>
    </section>
  )
}
