import { useState } from 'react'

const bits = Array.from({ length: 36 }, (_, i) => ({
  type: i % 3 === 0 ? 'petal' : i % 3 === 1 ? 'spark' : 'star',
  style: { left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `-${(i * 7) % 13}s`, animationDuration: `${9 + (i % 7)}s` },
}))

export default function Backdrop() {
  const [state, setState] = useState('loading')
  return (
    <div className="backdrop" aria-hidden="true">
      {state !== 'missing' && (
        <video autoPlay muted loop playsInline onCanPlay={() => setState('ready')}>
          <source src="/videos/background.mp4" type="video/mp4" onError={() => setState('missing')} />
        </video>
      )}
      {bits.map((b, i) => <i key={i} className={b.type} style={b.style} />)}
      {state === 'loading' && <small>Loading the night sky…</small>}
    </div>
  )
}
