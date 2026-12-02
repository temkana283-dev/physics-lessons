import { useState } from 'react'
import { CONSTANTS } from '../data'

const UNITS: Record<string, { label: string; units: [string, number][] }> = {
  length: { label: 'Урт', units: [['м', 1], ['км', 1000], ['см', 0.01], ['мм', 0.001], ['мкм', 1e-6], ['нм', 1e-9]] },
  speed: { label: 'Хурд', units: [['м/с', 1], ['км/ц', 1 / 3.6], ['см/с', 0.01]] },
  mass: { label: 'Масс', units: [['кг', 1], ['г', 0.001], ['мг', 1e-6], ['тн', 1000]] },
  time: { label: 'Хугацаа', units: [['с', 1], ['мин', 60], ['ц', 3600], ['хоног', 86400], ['мс', 0.001]] },
  energy: { label: 'Энерги', units: [['Ж', 1], ['кЖ', 1000], ['кал', 4.186], ['кВт·ц', 3.6e6], ['эВ', 1.602e-19]] },
  pressure: { label: 'Даралт', units: [['Па', 1], ['кПа', 1000], ['атм', 101325], ['мм.муб', 133.322], ['бар', 1e5]] },
}

function fmtNum(n: number) {
  if (!Number.isFinite(n)) return '—'
  if (n !== 0 && (Math.abs(n) >= 1e7 || Math.abs(n) < 1e-4)) {
    const [m, e] = n.toExponential(3).split('e')
    const sup: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
    return `${parseFloat(m)}·10${e.replace('+', '').split('').map((c) => sup[c] ?? c).join('')}`
  }
  return n.toLocaleString('en-US', { maximumFractionDigits: 6 })
}

function TempConverter() {
  const [c, setC] = useState(20)
  return (
    <div className="converter">
      <h3>Температур</h3>
      <div className="conv-row three">
        <label>°C<input className="input" type="number" value={c} onChange={(e) => setC(+e.target.value)} /></label>
        <label>К<input className="input" type="number" value={+(c + 273.15).toFixed(2)} onChange={(e) => setC(+e.target.value - 273.15)} /></label>
        <label>°F<input className="input" type="number" value={+(c * 1.8 + 32).toFixed(2)} onChange={(e) => setC((+e.target.value - 32) / 1.8)} /></label>
      </div>
    </div>
  )
}

function Converter({ kind }: { kind: keyof typeof UNITS }) {
  const def = UNITS[kind]
  const [val, setVal] = useState(1)
  const [from, setFrom] = useState(def.units[1]?.[0] ?? def.units[0][0])
  const base = val * (def.units.find((u) => u[0] === from)?.[1] ?? 1)
  return (
    <div className="converter">
      <h3>{def.label}</h3>
      <div className="conv-row">
        <input className="input" type="number" value={val} onChange={(e) => setVal(+e.target.value)} aria-label={`${def.label} утга`} />
        <select className="input" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Нэгж">
          {def.units.map(([u]) => <option key={u}>{u}</option>)}
        </select>
      </div>
      <ul className="conv-out">
        {def.units.filter(([u]) => u !== from).map(([u, f]) => (
          <li key={u}><span>{fmtNum(base / f)}</span> {u}</li>
        ))}
      </ul>
    </div>
  )
}

export default function Tools() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Хэрэгсэл</h1>
        <p className="lead">Бодлого бодохдоо хамгийн их хэрэг болдог нэгж хувиргалт ба физикийн тогтмолууд.</p>
      </header>
      <div className="conv-grid">
        {(Object.keys(UNITS) as (keyof typeof UNITS)[]).map((k) => <Converter key={k} kind={k} />)}
        <TempConverter />
      </div>
      <section className="section">
        <h2>Физикийн тогтмолууд</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Нэр</th><th>Тэмдэг</th><th>Утга</th></tr></thead>
            <tbody>{CONSTANTS.map(([n, s, v]) => <tr key={n}><td>{n}</td><td><i>{s}</i></td><td>{v}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
