import { useState } from 'react'
import { fmt, Readout, SimFrame, Slider } from './common'

const MEDIA = [
  { name: 'Агаар', n: 1.0 },
  { name: 'Ус', n: 1.33 },
  { name: 'Шил', n: 1.5 },
  { name: 'Алмаз', n: 2.42 },
]

export default function Refraction() {
  const [n1, setN1] = useState(1.0)
  const [n2, setN2] = useState(1.5)
  const [a, setA] = useState(40)
  const cx = 320
  const cy = 160
  const r = 150
  const ai = (a * Math.PI) / 180
  const s = (n1 / n2) * Math.sin(ai)
  const tir = s > 1
  const b = tir ? NaN : Math.asin(s)
  const crit = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : NaN
  const picker = (val: number, set: (n: number) => void, label: string) => (
    <div className="seg" role="radiogroup" aria-label={label}>
      {MEDIA.map((m) => (
        <button key={m.name} type="button" role="radio" aria-checked={val === m.n} className={val === m.n ? 'on' : ''} onClick={() => set(m.n)}>
          {m.name}
        </button>
      ))}
    </div>
  )
  return (
    <SimFrame
      title="Гэрлийн хугарал (Снеллийн хууль)"
      hint="Гэрэл нягт орчноос сийрэг орчин руу шилжихэд бүтэн ойлт үүсэж болно. Үүнийг туршиж үзээрэй."
      controls={
        <>
          <span className="ctl-label">Дээд орчин (n₁)</span>
          {picker(n1, setN1, 'Дээд орчин')}
          <span className="ctl-label">Доод орчин (n₂)</span>
          {picker(n2, setN2, 'Доод орчин')}
          <Slider label="Тусгалын өнцөг α" value={a} min={0} max={89} unit="°" onChange={setA} />
          <Readout items={[["Хугарлын өнцөг β", tir ? 'Бүтэн ойлт' : `${fmt((b * 180) / Math.PI, 1)}°`], ["Ойлтын өнцөг", `${a}°`], ["Хязгаар өнцөг", Number.isNaN(crit) ? 'байхгүй' : `${fmt(crit, 1)}°`]]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg" role="img" aria-label="Гэрлийн туяа хугарах нь">
        <rect x={0} y={cy} width={640} height={160} className="medium" style={{ opacity: 0.08 + (n2 - 1) * 0.18 }} />
        <rect x={0} y={0} width={640} height={cy} className="medium" style={{ opacity: (n1 - 1) * 0.18 }} />
        <line x1={0} y1={cy} x2={640} y2={cy} className="axis" />
        <line x1={cx} y1={10} x2={cx} y2={310} className="guide" />
        <line x1={cx - r * Math.sin(ai)} y1={cy - r * Math.cos(ai)} x2={cx} y2={cy} className="ray" />
        <line x1={cx} y1={cy} x2={cx + r * Math.sin(ai)} y2={cy - r * Math.cos(ai)} className={`ray reflect ${tir ? 'strong' : ''}`} />
        {!tir && <line x1={cx} y1={cy} x2={cx + r * Math.sin(b)} y2={cy + r * Math.cos(b)} className="ray" />}
        <text x={16} y={28} className="dim-text">n₁ = {n1}</text>
        <text x={16} y={300} className="dim-text">n₂ = {n2}</text>
        {tir && <text x={cx + 20} y={cy + 40} className="dim-text warn">Бүтэн дотоод ойлт</text>}
      </svg>
    </SimFrame>
  )
}
