// Real GitHub activity for the heatmap (last 26 weeks, Sunday-aligned).
// With GITHUB_TOKEN -> exact contribution calendar (GraphQL).
// Without a token  -> falls back to public events (GitHub only keeps ~90 days of those).
const DAY = 86400000
const WEEKS = 26
const TTL = 60 * 60 * 1000
let cache = { at: 0, key: '', data: null }

export function windowRange(now = new Date()) {
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  const start = new Date(today.getTime() - today.getUTCDay() * DAY - (WEEKS - 1) * 7 * DAY)
  return { today, start }
}

export function buildDays(counts, now = new Date()) {
  const { today, start } = windowRange(now)
  const days = []
  for (let d = start.getTime(); d <= today.getTime(); d += DAY) {
    const date = new Date(d).toISOString().slice(0, 10)
    days.push({ date, count: counts[date] || 0 })
  }
  return days
}

async function viaGraphQL(login, token) {
  const { start } = windowRange()
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'portfolio-backend' },
    body: JSON.stringify({
      query: `query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`,
      variables: { login, from: start.toISOString(), to: new Date().toISOString() },
    }),
  })
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`)
  const json = await res.json()
  const weeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks
  if (!weeks) throw new Error('GitHub GraphQL: user not found')
  const counts = {}
  for (const w of weeks) for (const d of w.contributionDays) counts[d.date] = d.contributionCount
  return counts
}

async function viaEvents(login) {
  const counts = {}
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(login)}/events/public?per_page=100&page=${page}`, {
      headers: { 'User-Agent': 'portfolio-backend', Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) throw new Error(`GitHub events ${res.status}`)
    const events = await res.json()
    if (!events.length) break
    for (const e of events) {
      const date = String(e.created_at || '').slice(0, 10)
      if (!date) continue
      counts[date] = (counts[date] || 0) + (e.type === 'PushEvent' ? e.payload?.size || 1 : 1)
    }
  }
  return counts
}

export async function getGithubActivity(login, token) {
  const key = `${login}:${token ? 't' : 'n'}`
  if (cache.data && cache.key === key && Date.now() - cache.at < TTL) return cache.data
  try {
    const source = token ? 'graphql' : 'events'
    const counts = token ? await viaGraphQL(login, token) : await viaEvents(login)
    const days = buildDays(counts)
    const data = { login, source, total: days.reduce((a, d) => a + d.count, 0), days }
    cache = { at: Date.now(), key, data }
    return data
  } catch (err) {
    if (cache.data && cache.key === key) return cache.data // serve stale rather than fail
    throw err
  }
}
