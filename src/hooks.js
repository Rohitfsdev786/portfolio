import { useEffect, useState } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') } catch { return null }
  })
  useEffect(() => {
    if (!theme) return
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches
  return { dark, toggle: () => setTheme(dark ? 'light' : 'dark') }
}

export function applyAccent(c) {
  const r = document.documentElement
  r.style.setProperty('--accent', c)
  r.style.setProperty('--glow', `color-mix(in srgb,${c} 22%,transparent)`)
}

export function useTypewriter(roles) {
  const [text, setText] = useState('')
  useEffect(() => {
    let ri = 0, ci = 0, del = false, id
    const tick = () => {
      const w = roles[ri]
      ci += del ? -1 : 1
      setText(w.slice(0, ci))
      let d = del ? 35 : 75
      if (!del && ci === w.length) { del = true; d = 1400 }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 300 }
      id = setTimeout(tick, d)
    }
    tick()
    return () => clearTimeout(id)
  }, [roles])
  return text
}

export function useRevealAndEffects() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 80 + 'ms'
      io.observe(el)
    })

    const bar = document.getElementById('bar')
    const onScroll = () => {
      const h = document.documentElement
      bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100 + '%'
    }
    const glow = document.getElementById('glow')
    const onMove = (e) => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px' }
    addEventListener('scroll', onScroll)
    addEventListener('pointermove', onMove)
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove) }
  }, [])
}
