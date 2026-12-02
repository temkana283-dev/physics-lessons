import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LEVELS, ProblemCard } from '../components/Blocks'
import { ALL_LESSONS, CHAPTERS } from '../data'
import { PROBLEMS } from '../data/problems'

export default function Problems() {
  const [ch, setCh] = useState('all')
  const [lv, setLv] = useState(0)
  const groups = useMemo(
    () =>
      ALL_LESSONS.filter(({ chapter }) => ch === 'all' || chapter.id === ch)
        .map(({ chapter, lesson }) => ({
          chapter,
          lesson,
          items: (PROBLEMS[`${chapter.id}/${lesson.id}`] ?? []).filter((p) => !lv || p.level === lv),
        }))
        .filter((g) => g.items.length),
    [ch, lv],
  )
  const total = groups.reduce((n, g) => n + g.items.length, 0)
  return (
    <div className="wrap page narrow">
      <header className="page-head">
        <h1>Бодлогын банк</h1>
        <p className="lead">Бүх хичээлийн бодлого нэг дор. Бүлэг, хүндийн зэргээр шүүгээд, эхлээд өөрөө бодож үзээрэй.</p>
      </header>
      <div className="filters no-print">
        <div className="seg wrapable" role="radiogroup" aria-label="Бүлэг">
          <button type="button" role="radio" aria-checked={ch === 'all'} className={ch === 'all' ? 'on' : ''} onClick={() => setCh('all')}>Бүгд</button>
          {CHAPTERS.map((c) => (
            <button type="button" role="radio" aria-checked={ch === c.id} key={c.id} className={ch === c.id ? 'on' : ''} onClick={() => setCh(c.id)}>{c.title}</button>
          ))}
        </div>
        <div className="seg" role="radiogroup" aria-label="Хүндийн зэрэг">
          <button type="button" role="radio" aria-checked={lv === 0} className={lv === 0 ? 'on' : ''} onClick={() => setLv(0)}>Бүх түвшин</button>
          {([1, 2, 3] as const).map((l) => (
            <button type="button" role="radio" aria-checked={lv === l} key={l} className={lv === l ? 'on' : ''} onClick={() => setLv(l)}>{LEVELS[l]}</button>
          ))}
        </div>
      </div>
      <p className="hand count-note">{total} бодлого олдлоо</p>
      {groups.map(({ chapter, lesson, items }) => (
        <section key={chapter.id + lesson.id} className="homework bank">
          <h2><Link to={`/chapter/${chapter.id}/${lesson.id}`}>{lesson.title}</Link></h2>
          <p className="homework-sub">{chapter.title}</p>
          <ol className="problems">{items.map((p, i) => <ProblemCard key={lesson.id + p.q} p={p} n={i + 1} />)}</ol>
        </section>
      ))}
    </div>
  )
}
