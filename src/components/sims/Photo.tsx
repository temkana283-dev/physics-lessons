import { useState } from 'react'
import { fmt, Readout, SimFrame, Slider, useFrame } from './common'

const METALS = [
  { name: 'Цези', A: 2.14 },
  { name: 'Натри', A: 2.28 },
  { name: 'Кальци', A: 2.87 },
  { name: 'Цайр', A: 4.33 },
]

export function wlColor(nm: number) {
  if (nm < 380) return '#8a5cf6'
  const stops: [number, [number, number, number]][] = [
    [380, [120, 0, 200]], [440, [40, 60, 255]], [490, [0, 190, 230]], [530, [40, 200, 60]],
    [580, [240, 220, 0]], [620, [255, 120, 0]], [700, [220, 20, 20]], [760, [140, 0, 0]],
  ]
  for (let i = 1; i < stops.length; i++) {
    const [w1, c1] = stops[i - 1]
    const [w2, c2] = stops[i]
    if (nm <= w2) {
      const k = (nm - w1) / (w2 - w1)
      return `rgb(${c1.map((c, j) => Math.round(c + (c2[j] - c) * k)).join(',')})`
    }
  }
  return '#8c0000'
}

export default function Photo() {
  const [lam, setLam] = useState(420)
  const [I, setI] = useState(60)
  const [A, setA] = useState(2.28)
  const [t, setT] = useState(0)
  useFrame((dt) => setT((x) => x + dt))
  const E = 1240 / lam
  const Ek = E - A
  const emits = Ek > 0
  const lam0 = 1240 / A
  const nPh = Math.round(I / 10)
  const color = wlColor(lam)
  const plateX = 470
  const photons = Array.from({ length: nPh }, (_, i) => {
    const s = ((t * 0.9 + i / nPh) % 1)
    return { x: 120 + s * (plateX - 130), y: 70 + ((i * 37) % 170) }
  })
  const vE = 0.25 + Math.sqrt(Math.max(Ek, 0)) * 0.6
  const electrons = emits
    ? Array.from({ length: nPh }, (_, i) => {
        const s = ((t * vE + i / nPh) % 1)
        return { x: plateX + 10 + s * 150, y: 80 + ((i * 53) % 150) - s * 20 }
      })
    : []
  return (
    <SimFrame
      title="Фотоэффект"
      hint="Улаан гэрлийн эрчмийг хэчнээн ихэсгэсэн ч электрон гарахгүй. Харин долгионы уртыг багасгаад үз."
      controls={
        <>
          <Slider label="Долгионы урт λ" value={lam} min={200} max={750} step={5} unit="нм" onChange={setLam} />
          <Slider label="Гэрлийн эрчим" value={I} min={0} max={100} step={10} unit="%" onChange={setI} />
          <span className="ctl-label">Металл (гаргах ажил A)</span>
          <div className="seg wrapable" role="radiogroup" aria-label="Металл">
            {METALS.map((m) => (
              <button key={m.name} type="button" role="radio" aria-checked={A === m.A} className={A === m.A ? 'on' : ''} onClick={() => setA(m.A)}>
                {m.name} {m.A}
              </button>
            ))}
          </div>
          <Readout items={[
            ['Фотоны энерги hν', `${fmt(E)} эВ`],
            ['Электроны Eₖ max', emits ? `${fmt(Ek)} эВ` : 'гарахгүй'],
            ['Улаан хил λ₀', `${fmt(lam0, 0)} нм`],
            ['Гүйдэл', emits ? `${I}%` : '0'],
          ]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg" role="img" aria-label="Гэрэл металл ялтсанд тусах нь">
        <rect x={40} y={60} width={70} height={190} className="lamp" />
        <text x={46} y={50} className="dim-text">{lam < 380 ? 'УЯ гэрэл' : 'гэрэл'}</text>
        {photons.map((p, i) => (
          <path key={i} d={`M${p.x - 18},${p.y} q4.5,-7 9,0 t9,0`} stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" />
        ))}
        <rect x={plateX} y={50} width={14} height={220} className="plate" />
        <text x={plateX - 20} y={295} className="dim-text">металл</text>
        {electrons.map((e, i) => <circle key={i} cx={e.x} cy={e.y} r={5} className="electron" />)}
        {emits && <text x={plateX + 40} y={40} className="dim-text">e⁻ гарч байна</text>}
        {!emits && I > 0 && <text x={plateX + 30} y={160} className="dim-text warn">hν &lt; A</text>}
      </svg>
    </SimFrame>
  )
}
