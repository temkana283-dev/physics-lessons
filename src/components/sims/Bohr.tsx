import { useState } from 'react'
import { fmt, Readout, SimFrame } from './common'
import { wlColor } from './Photo'

const En = (n: number) => -13.6 / (n * n)
const SERIES: Record<number, string> = { 1: 'Лайманы (УЯ)', 2: 'Бальмерын (үзэгдэх)', 3: 'Пашены (ИУ)', 4: 'Брэккетийн (ИУ)', 5: 'Пфундын (ИУ)' }

export default function Bohr() {
  const [hi, setHi] = useState(3)
  const [lo, setLo] = useState(2)
  const top = Math.max(hi, lo)
  const bot = Math.min(hi, lo)
  const E = En(top) - En(bot)
  const lam = 1240 / E
  const y = (n: number) => 30 + Math.pow(-En(n) / 13.6, 0.35) * 250
  const visible = lam >= 380 && lam <= 750
  const balmer = [3, 4, 5, 6].map((n) => 1240 / (En(n) - En(2)))
  const sx = (l: number) => 380 + ((l - 380) / (750 - 380)) * 240
  const pick = (val: number, set: (n: number) => void, label: string) => (
    <div className="seg" role="radiogroup" aria-label={label}>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={val === n} className={val === n ? 'on' : ''} onClick={() => set(n)}>{n}</button>
      ))}
    </div>
  )
  return (
    <SimFrame
      title="Борын атом ба шугаман спектр"
      hint="Электроныг нэг түвшнээс нөгөөд шилжүүл. Доош шилжихэд фотон цацарна, дээш шилжихэд шингээнэ."
      controls={
        <>
          <span className="ctl-label">Эхний түвшин n₁</span>
          {pick(hi, setHi, 'Эхний түвшин')}
          <span className="ctl-label">Эцсийн түвшин n₂</span>
          {pick(lo, setLo, 'Эцсийн түвшин')}
          <Readout items={[
            ['Фотоны энерги', hi === lo ? '—' : `${fmt(E)} эВ`],
            ['Долгионы урт', hi === lo ? '—' : `${fmt(lam, 0)} нм`],
            ['Цуврал', hi === lo ? '—' : SERIES[bot] ?? ''],
            ['Үйл явц', hi === lo ? 'шилжилтгүй' : hi > lo ? 'цацруулалт' : 'шингээлт'],
          ]} />
        </>
      }
    >
      <svg viewBox="0 0 640 320" className="stage-svg" role="img" aria-label="Устөрөгчийн энергийн түвшингүүд">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <g key={n}>
            <line x1={40} x2={300} y1={y(n)} y2={y(n)} className={`level-line ${n === hi || n === lo ? 'on' : ''}`} />
            <text x={308} y={y(n) + 5} className="lvl-t">n={n} · {fmt(En(n), 2)} эВ</text>
          </g>
        ))}
        {hi !== lo && (
          <g>
            <line x1={170} x2={170} y1={y(hi)} y2={y(lo) + (hi > lo ? -8 : 8)} className="ray" />
            <path d={hi > lo ? `M162,${y(lo) - 12} L170,${y(lo)} L178,${y(lo) - 12}` : `M162,${y(lo) + 12} L170,${y(lo)} L178,${y(lo) + 12}`} className="ray" fill="none" />
            <circle cx={170} cy={y(hi)} r={7} className="ball" />
            <path d={`M185,${(y(hi) + y(lo)) / 2} q6,-9 12,0 t12,0 t12,0 t12,0`} stroke={wlColor(Math.min(Math.max(lam, 300), 760))} strokeWidth={3} fill="none" />
          </g>
        )}
        <text x={460} y={210} className="dim-text">Бальмерын спектр</text>
        <defs>
          <linearGradient id="vis" x1="0" x2="1">
            {[380, 440, 490, 530, 580, 620, 700, 750].map((w) => <stop key={w} offset={(w - 380) / 370} stopColor={wlColor(w)} />)}
          </linearGradient>
        </defs>
        <rect x={380} y={225} width={240} height={36} fill="#111" />
        <rect x={380} y={268} width={240} height={8} fill="url(#vis)" />
        {balmer.map((l) => <line key={l} x1={sx(l)} x2={sx(l)} y1={225} y2={261} stroke={wlColor(l)} strokeWidth={3} />)}
        {visible && hi !== lo && <path d={`M${sx(lam) - 7},214 L${sx(lam)},223 L${sx(lam) + 7},214`} className="ray" fill="none" />}
        <text x={380} y={298} className="lvl-t">380 нм</text>
        <text x={570} y={298} className="lvl-t">750 нм</text>
      </svg>
    </SimFrame>
  )
}
