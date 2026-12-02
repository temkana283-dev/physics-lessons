import { useMemo, useRef, useState } from 'react'
import { fmt, Readout, SimFrame, Slider, useFrame } from './common'

const N = 60
type P = { x: number; y: number; vx: number; vy: number }

export default function Gas() {
  const [T, setT] = useState(300)
  const [V, setV] = useState(1)
  const parts = useRef<P[]>(
    Array.from({ length: N }, () => {
      const a = Math.random() * Math.PI * 2
      return { x: Math.random(), y: Math.random(), vx: Math.cos(a), vy: Math.sin(a) }
    }),
  )
  const [, force] = useState(0)
  const width = 200 + V * 200
  const speed = useMemo(() => 0.35 * Math.sqrt(T / 300), [T])
  useFrame((dt) => {
    for (const p of parts.current) {
      p.x += (p.vx * speed * dt * 400) / width
      p.y += p.vy * speed * dt * 1.6
      if (p.x < 0) { p.x = -p.x; p.vx *= -1 }
      if (p.x > 1) { p.x = 2 - p.x; p.vx *= -1 }
      if (p.y < 0) { p.y = -p.y; p.vy *= -1 }
      if (p.y > 1) { p.y = 2 - p.y; p.vy *= -1 }
    }
    force((x) => x + 1)
  })
  // n = 1 моль үед pV = nRT
  const R = 8.31
  const p = (R * T) / (V * 0.0224) / 1000
  const h = 220
  const top = 50
  const left = 40
  return (
    <SimFrame
      title="Идеал хийн төлөв"
      hint="Температур өсөхөд молекулууд хурдан хөдөлж, ханыг илүү хүчтэй мөргөнө. Тиймээс даралт ихэснэ."
      controls={
        <>
          <Slider label="Температур T" value={T} min={100} max={900} step={10} unit="К" onChange={setT} />
          <Slider label="Эзлэхүүн V" value={V} min={0.5} max={2} step={0.1} unit="× 22.4 л" onChange={setV} />
          <Readout items={[["Даралт p = nRT/V", `${fmt(p, 1)} кПа`], ["Температур", `${T - 273} °C`], ["Дундаж хурд ∝ √T", `${fmt(Math.sqrt(T / 300), 2)}×`]]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg" role="img" aria-label="Хийн молекулууд саванд">
        <rect x={left} y={top} width={width} height={h} className="vessel" />
        <rect x={left + width} y={top - 10} width={10} height={h + 20} className="piston" />
        {parts.current.map((q, i) => (
          <circle key={i} cx={left + 6 + q.x * (width - 12)} cy={top + 6 + q.y * (h - 12)} r={4} className="molecule" style={{ opacity: 0.55 + 0.45 * Math.min(1, T / 900) }} />
        ))}
        <text x={left} y={top - 18} className="dim-text">1 моль хий</text>
      </svg>
    </SimFrame>
  )
}
