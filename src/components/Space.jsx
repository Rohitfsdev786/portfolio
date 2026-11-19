import { useEffect, useRef } from 'react'

export default function Space({ dark }) {
  const ref = useRef(null)
  const darkRef = useRef(dark)
  darkRef.current = dark

  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches
    let W, H, raf, next = 120, shots = []
    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + 0.3,
      p: Math.random() * 6.28, s: Math.random() * 0.02 + 0.005, z: Math.random() * 0.6 + 0.1,
    }))
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2)
      W = innerWidth; H = innerHeight
      cv.width = W * d; cv.height = H * d
      cx.setTransform(d, 0, 0, d, 0, 0)
    }
    const frame = () => {
      cx.clearRect(0, 0, W, H)
      const dk = darkRef.current, col = dk ? '255,255,255' : '60,60,130', m = dk ? 1 : 0.55
      stars.forEach((s) => {
        s.p += s.s
        const a = (0.25 + 0.65 * Math.abs(Math.sin(s.p))) * m
        const y = (((s.y * H - scrollY * s.z * 0.35) % H) + H) % H
        cx.fillStyle = `rgba(${col},${a})`
        cx.beginPath(); cx.arc(s.x * W, y, s.r, 0, 6.28); cx.fill()
      })
      if (--next < 0) { shots.push({ x: Math.random() * W * 0.8 + W * 0.2, y: Math.random() * H * 0.4, l: 0 }); next = 200 + Math.random() * 300 }
      shots = shots.filter((o) => {
        o.x -= 9; o.y += 5; o.l++
        const g = cx.createLinearGradient(o.x, o.y, o.x + 90, o.y - 50)
        g.addColorStop(0, `rgba(${col},${0.9 * m})`); g.addColorStop(1, `rgba(${col},0)`)
        cx.strokeStyle = g; cx.lineWidth = 1.6
        cx.beginPath(); cx.moveTo(o.x, o.y); cx.lineTo(o.x + 90, o.y - 50); cx.stroke()
        return o.l < 90
      })
      if (!still) raf = requestAnimationFrame(frame)
    }
    size(); frame()
    addEventListener('resize', size)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])

  return (<>
    <canvas id="space" ref={ref} />
    <div className="neb a" /><div className="neb b" />
  </>)
}
