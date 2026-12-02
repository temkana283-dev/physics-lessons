import { Link, useParams } from 'react-router-dom'
import Blocks, { Problems, slug } from '../components/Blocks'
import { EXTRAS } from '../data/extras'
import { PROBLEMS } from '../data/problems'
import { Rich } from '../components/Tex'
import { ALL_LESSONS, getLesson, LEVEL_LABEL, lessonKey } from '../data'
import { useProgress } from '../lib/progress'
import NotFound from './NotFound'

export default function LessonPage() {
  const { cid, lid } = useParams()
  const found = getLesson(cid, lid)
  const { done, toggleDone } = useProgress()
  if (!found) return <NotFound />
  const { chapter, lesson } = found
  const key = lessonKey(chapter.id, lesson.id)
  const gi = ALL_LESSONS.findIndex((x) => x.chapter.id === chapter.id && x.lesson.id === lesson.id)
  const prev = ALL_LESSONS[gi - 1]
  const next = ALL_LESSONS[gi + 1]
  const problems = PROBLEMS[`${chapter.id}/${lesson.id}`]
  const extra = EXTRAS[key]
  const headings = lesson.blocks.filter((b) => b.t === 'h').map((b) => (b as { text: string }).text)
  return (
    <div className="wrap page lesson-page" style={{ '--c': chapter.color } as React.CSSProperties}>
      <aside className="lesson-nav" aria-label="Бүлгийн хичээлүүд">
        <Link to={`/chapter/${chapter.id}`} className="lesson-nav-title">{chapter.title}</Link>
        <ol>
          {chapter.lessons.map((l) => (
            <li key={l.id}>
              <Link to={`/chapter/${chapter.id}/${l.id}`} aria-current={l.id === lesson.id ? 'page' : undefined} className={done[lessonKey(chapter.id, l.id)] ? 'done' : ''}>
                {l.title}
              </Link>
            </li>
          ))}
        </ol>
        {headings.length > 1 && (
          <>
            <span className="lesson-nav-sub">Энэ хичээлд</span>
            <ul>{headings.map((h) => <li key={h}><a href={`#${slug(h)}`} onClick={(e) => { e.preventDefault(); document.getElementById(slug(h))?.scrollIntoView({ behavior: 'smooth' }) }}>{h}</a></li>)}</ul>
          </>
        )}
      </aside>
      <article className="lesson">
        <nav className="crumbs" aria-label="Зам"><Link to="/">Хичээлүүд</Link> / <Link to={`/chapter/${chapter.id}`}>{chapter.title}</Link></nav>
        <header className="lesson-head">
          <h1>{lesson.title}</h1>
          <p className="lead">{lesson.summary}</p>
          <p className="lesson-tags">
            <span className={`level level-${lesson.level}`}>{LEVEL_LABEL[lesson.level]}</span>
            <span>Унших хугацаа {lesson.minutes} мин</span>
            <button type="button" className="text-link plain no-print" onClick={() => window.print()}>Хэвлэх / PDF</button>
          </p>
        </header>
        <div className="prose">
          <Blocks blocks={lesson.blocks} />
          {extra && (
            <div className="recap">
              <section className="takeaways">
                <h2>Гол санаа</h2>
                <ul>{extra.takeaways.map((t) => <li key={t}><Rich text={t} /></li>)}</ul>
              </section>
              <section className="uses">
                <h2>Хаана хэрэглэгддэг вэ?</h2>
                <ul>{extra.uses.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            </div>
          )}
          {problems && <Problems items={problems} />}
        </div>
        <div className="lesson-done">
          <button type="button" className={`btn ${done[key] ? '' : 'primary'}`} onClick={() => toggleDone(key)} aria-pressed={!!done[key]}>
            {done[key] ? '✓ Үзсэн гэж тэмдэглэсэн' : 'Үзсэн гэж тэмдэглэх'}
          </button>
          <Link to={`/quiz/${chapter.id}`} className="text-link">Энэ бүлгийн тест өгөх</Link>
        </div>
        <nav className="pager" aria-label="Хичээл шилжих">
          {prev ? (
            <Link to={`/chapter/${prev.chapter.id}/${prev.lesson.id}`} className="pager-link">
              <small>Өмнөх</small>
              <span>{prev.lesson.title}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link to={`/chapter/${next.chapter.id}/${next.lesson.id}`} className="pager-link next">
              <small>Дараах</small>
              <span>{next.lesson.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </div>
  )
}
