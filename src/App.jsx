import { useEffect, useState } from 'react'
import { profile } from './data'
import { applyAccent, useRevealAndEffects, usePhoto, useSiteConfig } from './hooks'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Experience from './components/Experience'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Palette from './components/Palette'

export default function App() {
  const photo = usePhoto()
  const cfg = useSiteConfig()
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

  const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const commands = [
    { label: 'Go to About', run: go('about') },
    { label: 'Go to Work', run: go('work') },
    { label: 'Go to Experience', run: go('experience') },
    { label: 'Go to Tech stack', run: go('stack') },
    { label: 'Go to Contact', run: go('contact') },
    ...(cfg.resume ? [{ label: 'Download resume', run: () => (location.href = '/resume.pdf') }] : []),
    { label: 'Open GitHub', run: () => window.open(profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
    { label: 'Send me an email', run: () => (location.href = `mailto:${profile.email}`) },
  ]

  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <div className="bar" id="bar" />
    <div className="glow" id="glow" />
    <Navbar onPalette={() => setPalOpen(true)} />
    <main id="main">
      <Hero photo={photo} resume={cfg.resume} />
      <About photo={photo} />
      <Work />
      <Experience />
      <Stack />
      <Contact />
    </main>
    <footer>
      <a className="fmail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div>© {new Date().getFullYear()} {profile.name} ·{' '}
      <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a> ·{' '}
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
    </footer>
    <Palette open={palOpen} onClose={() => setPalOpen(false)} commands={commands} />
  </>)
}
