import { useState } from 'react'
import type { Block, Problem } from '../data/types'
import { SIMS } from './sims'
import { Rich, Tex } from './Tex'

function Steps({ steps, answer }: { steps: string[]; answer: string }) {
  const [shown, setShown] = useState(1)
  const all = shown >= steps.length
  return (
    <div className="solution">
      <ol>{steps.slice(0, shown).map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
      {all ? (
        <p className="answer"><span>Хариу:</span> <Rich text={answer} /></p>
      ) : (
        <div className="row">
          <button type="button" className="btn small" onClick={() => setShown((n) => n + 1)}>Дараагийн алхам ({shown}/{steps.length})</button>
          <button type="button" className="text-link plain" onClick={() => setShown(steps.length)}>Бүгдийг харах</button>
        </div>
      )}
    </div>
  )
}

function Example({ q, steps, answer, n }: { q: string; steps: string[]; answer: string; n: number }) {
  const [open, setOpen] = useState(false)
  return (
    <section className="example">
      <div className="example-head">
        <span className="example-n">Жишээ {n}</span>
        <p><Rich text={q} /></p>
      </div>
      <button type="button" className="btn small" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? 'Бодолтыг нуух' : 'Бодолтыг харах'}
      </button>
      {open && <Steps steps={steps} answer={answer} />}
    </section>
  )
}

export const LEVELS = { 1: 'Амархан', 2: 'Дунд', 3: 'Хэцүү' } as const

export function ProblemCard({ p, n }: { p: Problem; n: number }) {
  const [hint, setHint] = useState(false)
  const [open, setOpen] = useState(false)
  return (
    <li className="problem">
      <span className="problem-n">{n}.</span>
      {p.level && <span className={`diff diff-${p.level}`}>{LEVELS[p.level]}</span>}
      <p><Rich text={p.q} /></p>
      <div className="row">
        <button type="button" className="btn small" aria-expanded={hint} onClick={() => setHint((h) => !h)}>
          {hint ? 'Зөвлөгөөг нуух' : 'Зөвлөгөө'}
        </button>
        <button type="button" className="btn small" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? 'Бодолтыг нуух' : 'Бодолтыг харах'}
        </button>
      </div>
      {hint && <p className="problem-hint"><Rich text={p.hint} /></p>}
      {open && <Steps steps={p.steps} answer={p.answer} />}
    </li>
  )
}

export function Problems({ items }: { items: Problem[] }) {
  return (
    <section className="homework" aria-labelledby="homework-title">
      <h2 id="homework-title">Бие даан бодох бодлого</h2>
      <p className="homework-sub">Эхлээд өөрөө бодоод үз. Гацвал зөвлөгөөг, дараа нь бодолтыг хар.</p>
      <ol className="problems">{items.map((p, i) => <ProblemCard key={i} p={p} n={i + 1} />)}</ol>
    </section>
  )
}

export function slug(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  let ex = 0
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <p key={i}><Rich text={b.text} /></p>
          case 'h':
            return <h2 key={i} id={slug(b.text)}>{b.text}</h2>
          case 'f':
            return (
              <div key={i} className="formula">
                <Tex tex={b.tex} block />
                {b.label && <span className="formula-label"><Rich text={b.label} /></span>}
              </div>
            )
          case 'list':
            return <ul key={i} className="prose-list">{b.items.map((it, j) => <li key={j}><Rich text={it} /></li>)}</ul>
          case 'note':
            return <aside key={i} className="note"><Rich text={b.text} /></aside>
          case 'ex':
            ex += 1
            return <Example key={i} n={ex} {...b} />
          case 'sim': {
            const S = SIMS[b.id].Component
            return <S key={i} />
          }
          case 'table':
            return (
              <div key={i} className="table-wrap">
                <table>
                  <thead><tr>{b.head.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                  <tbody>{b.rows.map((row, j) => <tr key={j}>{row.map((c, k) => <td key={k}><Rich text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            )
        }
      })}
    </>
  )
}
