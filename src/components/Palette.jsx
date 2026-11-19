import { useEffect, useRef, useState } from 'react'

export default function Palette({ open, onClose, commands }) {
  const [q, setQ] = useState('')
  const input = useRef(null)
  useEffect(() => { if (open) { setQ(''); input.current?.focus() } }, [open])
  const list = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()))
  const run = (c) => { onClose(); c.run() }
  return (
    <div className={'pal' + (open ? ' on' : '')} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pbox">
        <input ref={input} value={q} placeholder="Type a command…" autoComplete="off"
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && list[0] && run(list[0])} />
        <ul>{list.map((c) => <li key={c.label} onClick={() => run(c)}>{c.label}</li>)}</ul>
      </div>
    </div>
  )
}
