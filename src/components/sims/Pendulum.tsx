import { useRef, useState } from 'react'
import { fmt, GravityPicker, Readout, SimFrame, Slider, useFrame } from './common'

export default function Pendulum() {
  const [L, setL] = useState(1)
  const [amp, setAmp] = useState(20)
  const [g, setG] = useState(9.8)
  const [theta, setTheta] = useState((20 * Math.PI) / 180)
  const omega = useRef(0)
  const time = useRef(0)
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(true)

  useFrame((dt) => {
    let th = theta
    const steps = 8
    const h = dt / steps
    for (let i = 0; i < steps; i++) {
      omega.current += (-g / L) * Math.sin(th) * h
      th += omega.current * h
    }
    time.current += dt
    setTheta(th)
    setElapsed(time.current)
  }, running)

  const restart = (na = amp) => {
    setTheta((na * Math.PI) / 180)
    omega.current = 0
    time.current = 0
    setElapsed(0)
  }
  const T = 2 * Math.PI * Math.sqrt(L / g)
  const px = 320
  const py = 24
  const len = 70 + (L / 3) * 200
  const bx = px + len * Math.sin(theta)
  const by = py + len * Math.cos(theta)
  const v = Math.abs(omega.current * L)
  const h = L * (1 - Math.cos(theta))
  return (
    <SimFrame
      title="Математик дүүжин"
      hint="Бага далайцтай үед үе нь далайцаас хамаарахгүй, зөвхөн уртаас хамаарна."
      controls={
        <>
          <Slider label="Утасны урт l" value={L} min={0.2} max={3} step={0.1} unit="м" onChange={(v) => { setL(v); restart() }} />
          <Slider label="Анхны хазайлт" value={amp} min={5} max={70} unit="°" onChange={(v) => { setAmp(v); restart(v) }} />
          <GravityPicker g={g} onChange={(v) => { setG(v); restart() }} />
          <div className="row">
            <button type="button" className="btn primary" onClick={() => setRunning((r) => !r)}>{running ? 'Зогсоох' : 'Үргэлжлүүлэх'}</button>
            <button type="button" className="btn" onClick={() => restart()}>Дахин эхлүүлэх</button>
          </div>
          <Readout items={[["Үе T = 2π√(l/g)", `${fmt(T)} с`], ["Давтамж ν", `${fmt(1 / T)} Гц`], ["Хурд v", `${fmt(v)} м/с`], ["Хугацаа", `${fmt(elapsed, 1)} с`]]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg grid-bg" role="img" aria-label="Дүүжин">
        <line x1={220} y1={py} x2={420} y2={py} className="axis thick" />
        <line x1={px} y1={py} x2={px} y2={py + len + 20} className="guide" />
        <line x1={px} y1={py} x2={bx} y2={by} className="string" />
        <circle cx={px} cy={py} r={4} className="pivot" />
        <circle cx={bx} cy={by} r={14} className="ball" />
        <text x={20} y={300} className="dim-text">h = {fmt(h * 100, 1)} см</text>
      </svg>
    </SimFrame>
  )
}
