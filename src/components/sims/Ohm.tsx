import { useState } from 'react'
import { fmt, Readout, SimFrame, Slider, useFrame } from './common'

export default function Ohm() {
  const [U, setU] = useState(12)
  const [R1, setR1] = useState(10)
  const [R2, setR2] = useState(20)
  const [mode, setMode] = useState<'series' | 'parallel'>('series')
  const [phase, setPhase] = useState(0)
  const R = mode === 'series' ? R1 + R2 : (R1 * R2) / (R1 + R2)
  const I = U / R
  const P = U * I
  const I1 = mode === 'series' ? I : U / R1
  const I2 = mode === 'series' ? I : U / R2
  useFrame((dt) => setPhase((p) => (p + dt * I * 60) % 40))

  const loop = 'M 80 60 H 560 V 260 H 80 Z'
  return (
    <SimFrame
      title="Омын хууль ба холболт"
      hint="Цэгүүд цэнэгийн хөдөлгөөнийг төлөөлнө: гүйдэл их байх тусам хурдан гүйнэ."
      controls={
        <>
          <div className="seg" role="radiogroup" aria-label="Холболт">
            <button type="button" role="radio" aria-checked={mode === 'series'} className={mode === 'series' ? 'on' : ''} onClick={() => setMode('series')}>Цуваа</button>
            <button type="button" role="radio" aria-checked={mode === 'parallel'} className={mode === 'parallel' ? 'on' : ''} onClick={() => setMode('parallel')}>Зэрэгцээ</button>
          </div>
          <Slider label="Хүчдэл U" value={U} min={1} max={24} unit="В" onChange={setU} />
          <Slider label="Эсэргүүцэл R₁" value={R1} min={1} max={100} unit="Ом" onChange={setR1} />
          <Slider label="Эсэргүүцэл R₂" value={R2} min={1} max={100} unit="Ом" onChange={setR2} />
          <Readout items={[["Нийт эсэргүүцэл", `${fmt(R)} Ом`], ["Гүйдэл I = U/R", `${fmt(I, 3)} А`], ["I₁ / I₂", `${fmt(I1, 3)} / ${fmt(I2, 3)} А`], ["Чадал P = UI", `${fmt(P)} Вт`]]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg" role="img" aria-label="Цахилгаан хэлхээ">
        <path d={loop} className="wire" />
        <path d={loop} className="charges" style={{ strokeDashoffset: -phase }} />
        {/* battery */}
        <g transform="translate(80 160)">
          <rect x={-14} y={-34} width={28} height={68} className="mask" />
          <line x1={-16} y1={-8} x2={16} y2={-8} className="bat-long" />
          <line x1={-9} y1={8} x2={9} y2={8} className="bat-short" />
          <text x={-28} y={4} textAnchor="end" className="dim-text">{U} В</text>
        </g>
        {mode === 'series' ? (
          <>
            <Resistor x={250} y={60} label={`R₁ = ${R1} Ом`} />
            <Resistor x={410} y={60} label={`R₂ = ${R2} Ом`} />
          </>
        ) : (
          <>
            <path d="M 260 60 V 130 H 380 V 60" className="wire" />
            <path d="M 260 60 V 130 H 380 V 60" className="charges" style={{ strokeDashoffset: -phase * (I2 / I) }} />
            <Resistor x={320} y={60} label={`R₁ = ${R1} Ом`} />
            <Resistor x={320} y={130} label={`R₂ = ${R2} Ом`} below />
          </>
        )}
        <g transform="translate(560 160)">
          <circle r={24} className="meter" />
          <text y={-2} textAnchor="middle" className="meter-t">A</text>
          <text y={14} textAnchor="middle" className="meter-v">{fmt(I, 2)}</text>
        </g>
      </svg>
    </SimFrame>
  )
}

function Resistor({ x, y, label, below = false }: { x: number; y: number; label: string; below?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-34} y={-11} width={68} height={22} rx={3} className="resistor" />
      {label && (
        <text y={below ? 34 : -20} textAnchor="middle" className="dim-text">
          {label}
        </text>
      )}
    </g>
  )
}
