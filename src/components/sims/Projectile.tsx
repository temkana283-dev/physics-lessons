import { useMemo, useState } from 'react'
import { fmt, GravityPicker, Readout, SimFrame, Slider, useFrame } from './common'

const W = 640
const H = 320
const PAD = 36

export function useProjectile(v0: number, angle: number, g: number) {
  return useMemo(() => {
    const th = (angle * Math.PI) / 180
    const vx = v0 * Math.cos(th)
    const vy = v0 * Math.sin(th)
    const T = (2 * vy) / g
    const R = vx * T
    const Hm = (vy * vy) / (2 * g)
    return { th, vx, vy, T, R, Hm }
  }, [v0, angle, g])
}

function niceCeil(x: number) {
  const p = 10 ** Math.floor(Math.log10(x))
  const m = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find((k) => k * p >= x) ?? 10
  return m * p
}

export function ProjectileStage({ v0, angle, g, t, compact = false }: { v0: number; angle: number; g: number; t: number; compact?: boolean }) {
  const { vx, vy, T, R, Hm } = useProjectile(v0, angle, g)
  const span = niceCeil(Math.max(R * 1.08, (Hm * 1.15 * (W - PAD * 2)) / (H - PAD * 2), 20))
  const scale = (W - PAD * 2) / span
  const sx = (x: number) => PAD + x * scale
  const sy = (y: number) => H - PAD - y * scale
  const pts: string[] = []
  for (let i = 0; i <= 60; i++) {
    const tt = (T * i) / 60
    pts.push(`${sx(vx * tt).toFixed(1)},${sy(vy * tt - 0.5 * g * tt * tt).toFixed(1)}`)
  }
  const tc = Math.min(t, T)
  const x = vx * tc
  const y = Math.max(0, vy * tc - 0.5 * g * tc * tc)
  const vyt = vy - g * tc
  const k = 2.2
  const bx = sx(x)
  const by = sy(y)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`stage-svg grid-bg ${compact ? 'compact' : ''}`} role="img" aria-label="Биеийн шидэлтийн зам">
      <line x1={PAD} y1={sy(0)} x2={W - 8} y2={sy(0)} className="axis" />
      <line x1={PAD} y1={sy(0)} x2={PAD} y2={12} className="axis" />
      <polyline points={pts.join(' ')} className="path-ghost" />
      {Hm > 0 && (
        <g className="dim">
          <line x1={sx(R / 2)} y1={sy(0)} x2={sx(R / 2)} y2={sy(Hm)} />
          <text x={sx(R / 2) + 6} y={sy(Hm / 2)}>h = {fmt(Hm, 1)} м</text>
        </g>
      )}
      {R > 0 && (
        <text x={Math.min(sx(R), W - 60)} y={sy(0) + 22} className="dim-text" textAnchor="middle">
          L = {fmt(R, 1)} м
        </text>
      )}
      <line x1={bx} y1={by} x2={bx + vx * k} y2={by} className="vec vec-x" />
      <line x1={bx} y1={by} x2={bx} y2={by - vyt * k} className="vec vec-y" />
      <line x1={bx} y1={by} x2={bx + vx * k} y2={by - vyt * k} className="vec vec-v" markerEnd="url(#arrow)" />
      <circle cx={bx} cy={by} r={9} className="ball" />
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="arrow-head" />
        </marker>
      </defs>
    </svg>
  )
}

export default function Projectile() {
  const [v0, setV0] = useState(20)
  const [angle, setAngle] = useState(45)
  const [g, setG] = useState(9.8)
  const [t, setT] = useState(0)
  const [running, setRunning] = useState(false)
  const { T, R, Hm } = useProjectile(v0, angle, g)
  useFrame((dt) => {
    setT((cur) => {
      const n = cur + dt * Math.max(1, T / 3)
      if (n >= T) {
        setRunning(false)
        return T
      }
      return n
    })
  }, running)
  const reset = (fn: () => void) => {
    fn()
    setT(0)
    setRunning(false)
  }
  return (
    <SimFrame
      title="Хэвтээтэй өнцөг үүсгэн шидсэн бие"
      hint="Шар сум хурдны вектор, түүний хэвтээ ба босоо байгуулагчийг харуулна."
      controls={
        <>
          <Slider label="Анхны хурд v₀" value={v0} min={5} max={40} unit="м/с" onChange={(v) => reset(() => setV0(v))} />
          <Slider label="Шидэлтийн өнцөг α" value={angle} min={5} max={85} unit="°" onChange={(v) => reset(() => setAngle(v))} />
          <GravityPicker g={g} onChange={(v) => reset(() => setG(v))} />
          <div className="row">
            <button type="button" className="btn primary" onClick={() => { setT(0); setRunning(true) }}>
              Шидэх
            </button>
            <button type="button" className="btn" onClick={() => reset(() => {})}>Буцаах</button>
          </div>
          <Readout items={[["Нислэгийн хугацаа", `${fmt(T)} с`], ["Хамгийн их өндөр", `${fmt(Hm, 1)} м`], ["Тусах зай", `${fmt(R, 1)} м`], ["Одоогийн t", `${fmt(t)} с`]]} />
        </>
      }
    >
      <ProjectileStage v0={v0} angle={angle} g={g} t={t} />
    </SimFrame>
  )
}
