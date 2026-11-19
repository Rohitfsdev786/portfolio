export default function Frame({ photo }) {
  return (
    <div className="frame" style={photo ? { backgroundImage: `url(${photo})` } : undefined}>
      {!photo && (
        <svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="38" r="18" /><path d="M10 100c0-24 18-38 40-38s40 14 40 38z" /></svg>
      )}
    </div>
  )
}
