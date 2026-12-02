import { useState } from 'react'
import { fmt, Readout, SimFrame, Slider, useFrame } from './common'

const N0 = 400
const COLS = 20

function makeLives() {
  return Array.from({ length: N0 }, () => -Math.log2(1 - Math.random()))
}

export default function Decay() {
  const [T, setT] = useState(4)
  const [t, setTime] = useState(0)
  const [run, setRun] = useState(false)
  const [lives, setLives] = useState(makeLives)
  useFrame((dt) => setTime((x) => Math.min(x + dt, 6 * T)), run)
  const left = lives.filter((u) => u * T > t).length
  const theory = N0 * Math.pow(2, -t / T)
  const tMax = 6 * T
  const gx = (s: number) => 350 + (s / tMax) * 270
  const gy = (n: number) => 280 - (n / N0) * 240
  let curve = ''
  for (let i = 0; i <= 60; i++) {
    const s = (i / 60) * tMax
    curve += `${i ? 'L' : 'M'}${gx(s).toFixed(1)},${gy(N0 * Math.pow(2, -s / T)).toFixed(1)} `
  }
  const reset = () => { setRun(false); setTime(0); setLives(makeLives()) }
  return (
    <SimFrame
      title="Цацраг идэвхт задрал"
      hint="Аль цөм хэзээ задрахыг таах боломжгүй. Гэхдээ олон цөмийн тал хувь нь T хугацаанд яг задардаг."
      controls={
        <>
          <Slider label="Хагас задралын хугацаа T" value={T} min={1} max={10} unit="с" onChange={(v) => { setT(v); setTime(0); setRun(false) }} />
          <div className="row">
            <button type="button" className="btn primary" onClick={() => setRun((r) => !r)} disabled={t >= tMax}>{run ? 'Зогсоох' : 'Эхлүүлэх'}</button>
            <button type="button" className="btn" onClick={reset}>Шинээр</button>
          </div>
          <Readout items={[
            ['Хугацаа t', `${fmt(t, 1)} с`],
            ['Үлдсэн цөм', `${left}`],
            ['Онолоор N₀·2^(−t/T)', `${fmt(theory, 0)}`],
            ['Хагас задралын тоо', fmt(t / T, 1)],
          ]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg" role="img" aria-label="Задарч буй цөмүүд ба задралын муруй">
        {lives.map((u, i) => (
          <circle key={i} cx={30 + (i % COLS) * 14} cy={40 + Math.floor(i / COLS) * 12.5} r={4.6} className={u * T > t ? 'nuc' : 'nuc gone'} />
        ))}
        <line x1={350} y1={280} x2={625} y2={280} className="axis" />
        <line x1={350} y1={30} x2={350} y2={280} className="axis" />
        {[1, 2, 3, 4, 5].map((k) => <line key={k} x1={gx(k * T)} x2={gx(k * T)} y1={40} y2={280} className="guide" />)}
        <path d={curve} className="wave w2" />
        <circle cx={gx(t)} cy={gy(left)} r={6} className="ball" />
        <text x={356} y={30} className="dim-text">N</text>
        <text x={600} y={305} className="dim-text">t</text>
        <text x={gx(T) - 6} y={300} className="lvl-t">T</text>
        <text x={gx(2 * T) - 10} y={300} className="lvl-t">2T</text>
      </svg>
    </SimFrame>
  )
}
