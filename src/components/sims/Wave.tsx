import { useState } from 'react'
import { fmt, Readout, SimFrame, Slider, useFrame } from './common'

const W = 640
const H = 320

export default function Wave() {
  const [A1, setA1] = useState(40)
  const [A2, setA2] = useState(40)
  const [lam, setLam] = useState(160)
  const [lam2, setLam2] = useState(160)
  const [phi, setPhi] = useState(0)
  const [t, setT] = useState(0)
  const v = 80
  useFrame((dt) => setT((x) => x + dt))
  const y1 = (x: number) => A1 * Math.sin((2 * Math.PI * (x - v * t)) / lam)
  const y2 = (x: number) => A2 * Math.sin((2 * Math.PI * (x - v * t)) / lam2 + (phi * Math.PI) / 180)
  const path = (f: (x: number) => number, base: number, s = 1) => {
    let d = ''
    for (let x = 0; x <= W; x += 4) d += `${x === 0 ? 'M' : 'L'}${x},${(base - f(x) * s).toFixed(1)} `
    return d
  }
  return (
    <SimFrame
      title="Долгионы суперпозиц (давхцал)"
      hint="Ижил долгионы урттай, фазын зөрөө 180° үед долгионууд бие биеэ унтраана."
      controls={
        <>
          <Slider label="1-р долгионы далайц A₁" value={A1} min={0} max={60} onChange={setA1} />
          <Slider label="2-р долгионы далайц A₂" value={A2} min={0} max={60} onChange={setA2} />
          <Slider label="1-р долгионы урт λ₁" value={lam} min={60} max={320} step={10} onChange={setLam} />
          <Slider label="2-р долгионы урт λ₂" value={lam2} min={60} max={320} step={10} onChange={setLam2} />
          <Slider label="Фазын зөрөө Δφ" value={phi} min={0} max={360} step={15} unit="°" onChange={setPhi} />
          <Readout items={[["Давтамж ν₁ = v/λ₁", `${fmt(v / lam)} Гц`], ["Давтамж ν₂", `${fmt(v / lam2)} Гц`]]} />
        </>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="stage-svg grid-bg" role="img" aria-label="Долгионууд">
        <line x1={0} y1={60} x2={W} y2={60} className="guide" />
        <line x1={0} y1={140} x2={W} y2={140} className="guide" />
        <line x1={0} y1={240} x2={W} y2={240} className="guide" />
        <path d={path(y1, 60, 0.6)} className="wave w1" />
        <path d={path(y2, 140, 0.6)} className="wave w2" />
        <path d={path((x) => y1(x) + y2(x), 240, 0.6)} className="wave wsum" />
        <text x={8} y={20} className="dim-text">y₁</text>
        <text x={8} y={102} className="dim-text">y₂</text>
        <text x={8} y={190} className="dim-text">y₁ + y₂</text>
      </svg>
    </SimFrame>
  )
}
