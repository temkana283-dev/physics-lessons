import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Tex } from '../components/Tex'
import { CHAPTERS } from '../data'

export default function Formulas() {
  const [ch, setCh] = useState('all')
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const [copied, setCopied] = useState('')
  const copy = (name: string, tex: string) => {
    navigator.clipboard?.writeText(tex).then(() => {
      setCopied(name)
      setTimeout(() => setCopied((c) => (c === name ? '' : c)), 1500)
    })
  }
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return CHAPTERS.filter((c) => ch === 'all' || c.id === ch)
      .map((c) => ({ c, items: c.formulas.filter((f) => !s || `${f.name} ${f.vars}`.toLowerCase().includes(s)) }))
      .filter((x) => x.items.length)
  }, [ch, q])
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Томьёоны хуудас</h1>
        <p className="lead">Шалгалтын өмнө давтахад зориулсан бүх гол томьёо. Хэвлэхэд зөвхөн томьёонууд цэвэрхэн гарна.</p>
      </header>
      <div className="filters no-print">
        <div className="seg wrapable" role="radiogroup" aria-label="Бүлэг">
          <button type="button" role="radio" aria-checked={ch === 'all'} className={ch === 'all' ? 'on' : ''} onClick={() => setCh('all')}>Бүгд</button>
          {CHAPTERS.map((c) => (
            <button type="button" role="radio" aria-checked={ch === c.id} key={c.id} className={ch === c.id ? 'on' : ''} onClick={() => setCh(c.id)}>{c.title}</button>
          ))}
        </div>
        <input type="search" className="input" placeholder="Томьёо хайх, жишээ нь: энерги" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Томьёо хайх" />
        <button type="button" className="btn" onClick={() => window.print()}>Хэвлэх</button>
      </div>
      {list.length === 0 && <p className="empty-state">"{q}" гэсэн томьёо олдсонгүй. Өөр үгээр хайх эсвэл "Бүгд"-ийг сонгоно уу.</p>}
      {list.map(({ c, items }) => (
        <section key={c.id} className="formula-group" style={{ '--c': c.color } as React.CSSProperties}>
          <h2>{c.title}</h2>
          <div className="formula-grid">
            {items.map((f) => (
              <div key={f.name} className="formula-card">
                <span className="fc-name">{f.name}</span>
                <button type="button" className="fc-copy no-print" onClick={() => copy(f.name, f.tex)} aria-label={`${f.name} томьёог LaTeX хэлбэрээр хуулах`}>{copied === f.name ? 'хуулсан ✓' : 'хуулах'}</button>
                <Tex tex={f.tex} block />
                {f.vars && <span className="fc-vars">{f.vars}</span>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
