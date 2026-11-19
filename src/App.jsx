import { useEffect, useState } from 'react'
import { profile } from './data'
import { applyAccent, useRevealAndEffects, useTheme } from './hooks'
import Space from './components/Space'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Experience from './components/Experience'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Palette from './components/Palette'

export default function App() {
  const { dark, toggle } = useTheme()
  const [photo, setPhoto] = useState(null)
  const [palOpen, setPalOpen] = useState(false)

  useRevealAndEffects()

  useEffect(() => {
    try { const c = localStorage.getItem('acc'); if (c) applyAccent(c) } catch {}
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalOpen((o) => !o) }
      else if (e.key === 'Escape') setPalOpen(false)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const go = (id) => () => { location.hash = id }
  const commands = [
    { label: 'Go to About', run: go('about') },
    { label: 'Go to Work', run: go('work') },
    { label: 'Go to Experience', run: go('experience') },
    { label: 'Go to Tech stack', run: go('stack') },
    { label: 'Go to Contact', run: go('contact') },
    { label: 'Toggle dark / light theme', run: toggle },
    { label: 'Send me an email', run: () => (location.href = `mailto:${profile.email}`) },
  ]

  return (<>
    <div className="bar" id="bar" />
    <Space dark={dark} />
    <div className="glow" id="glow" />
    <Navbar dark={dark} onToggle={toggle} onPalette={() => setPalOpen(true)} />
    <main>
      <Hero photo={photo} onPhoto={setPhoto} />
      <About photo={photo} />
      <Work />
      <Experience />
      <Stack />
      <Contact />
    </main>
    <footer>© 2027 {profile.name} · GitHub · LinkedIn · X</footer>
    <Palette open={palOpen} onClose={() => setPalOpen(false)} commands={commands} />
  </>)
}
