import { Link, useParams } from 'react-router-dom'
import { Tex } from '../components/Tex'
import { getChapter, LEVEL_LABEL, lessonKey } from '../data'
import { useProgress } from '../lib/progress'
import NotFound from './NotFound'

export default function ChapterPage() {
  const { cid } = useParams()
  const chapter = getChapter(cid)
  const { done, quiz } = useProgress()
  if (!chapter) return <NotFound />
  return (
    <div className="wrap page" style={{ '--c': chapter.color } as React.CSSProperties}>
      <nav className="crumbs" aria-label="Зам"><Link to="/">Хичээлүүд</Link> / <span>{chapter.title}</span></nav>
      <header className="page-head chapter-head">
        <h1>{chapter.title}</h1>
        <p className="lead">{chapter.description}</p>
        {(() => {
          const d = chapter.lessons.filter((l) => done[lessonKey(chapter.id, l.id)]).length
          const pct = Math.round((d / chapter.lessons.length) * 100)
          return (
            <p className="chapter-progress">
              <span className="bar"><span style={{ width: `${pct}%` }} /></span>
              <span>{d}/{chapter.lessons.length} хичээл · {pct}%</span>
            </p>
          )
        })()}
      </header>
      <div className="chapter-layout">
        <ol className="lesson-list">
          {chapter.lessons.map((l, i) => {
            const isDone = done[lessonKey(chapter.id, l.id)]
            return (
              <li key={l.id}>
                <Link to={`/chapter/${chapter.id}/${l.id}`} className={`lesson-row ${isDone ? 'done' : ''}`}>
                  <span className="lesson-num" aria-hidden="true">{isDone ? '✓' : i + 1}</span>
                  <span className="lesson-main">
                    <strong>{l.title}</strong>
                    <span>{l.summary}</span>
                  </span>
                  <span className="lesson-meta">
                    <span className={`level level-${l.level}`}>{LEVEL_LABEL[l.level]}</span>
                    <span>{l.minutes} мин</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
        <aside className="chapter-side">
          <div className="side-box">
            <h2>Гол томьёонууд</h2>
            <ul className="mini-formulas">
              {chapter.formulas.slice(0, 5).map((f) => (
                <li key={f.name}><span>{f.name}</span><Tex tex={f.tex} /></li>
              ))}
            </ul>
            <Link to="/formulas" className="text-link">Бүх томьёог харах</Link>
          </div>
          <div className="side-box">
            <h2>Тест</h2>
            <p>{chapter.quiz.length} асуулт. {quiz[chapter.id] !== undefined ? `Таны шилдэг оноо: ${quiz[chapter.id]}%.` : 'Бүлгээ үзэж дуусаад өөрийгөө шалгаарай.'}</p>
            <Link to={`/quiz/${chapter.id}`} className="btn primary">Тест эхлүүлэх</Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
