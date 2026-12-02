import { useEffect, useRef, type ReactNode } from 'react'

export function Slider(props: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (v: number) => void
}) {
  const { label, value, min, max, step = 1, unit, onChange } = props
  return (
    <label className="slider">
      <span className="slider-top">
        <span>{label}</span>
        <output>
          {Number.isInteger(step) ? value : value.toFixed(String(step).split('.')[1]?.length ?? 1)}
          {unit ? ` ${unit}` : ''}
        </output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}

export function Readout({ items }: { items: [string, string][] }) {
  return (
    <dl className="readout">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function SimFrame({ title, hint, children, controls }: { title: string; hint?: string; children: ReactNode; controls: ReactNode }) {
  return (
    <figure className="sim">
      <figcaption>
        <span className="sim-badge">Туршилт</span>
        <strong>{title}</strong>
        {hint && <span className="sim-hint">{hint}</span>}
      </figcaption>
      <div className="sim-stage">{children}</div>
      <div className="sim-controls">{controls}</div>
    </figure>
  )
}

/** Calls cb(dt seconds) every animation frame while active. */
export function useFrame(cb: (dt: number) => void, active = true) {
  const ref = useRef(cb)
  useEffect(() => {
    ref.current = cb
  })
  useEffect(() => {
    if (!active) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ref.current(dt)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [active])
}

export const fmt = (n: number, d = 2) =>
  Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 }) : '—'

export const G_OPTIONS: { label: string; g: number }[] = [
  { label: 'Дэлхий', g: 9.8 },
  { label: 'Сар', g: 1.62 },
  { label: 'Ангараг', g: 3.71 },
]

export function GravityPicker({ g, onChange }: { g: number; onChange: (g: number) => void }) {
  return (
    <div className="seg" role="radiogroup" aria-label="Таталцлын хурдатгал">
      {G_OPTIONS.map((o) => (
        <button key={o.label} type="button" role="radio" aria-checked={g === o.g} className={g === o.g ? 'on' : ''} onClick={() => onChange(o.g)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
