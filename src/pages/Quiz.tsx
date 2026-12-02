import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CHAPTERS, getChapter } from '../data'
import type { QuizQuestion } from '../data/types'
import { useProgress } from '../lib/progress'

export default function Quiz() {
  const { cid } = useParams()
  const chapter = getChapter(cid)
  const { quiz } = useProgress()
  if (!chapter)
    return (
      <div className="wrap page">
        <header className="page-head">
          <h1>Өөрийгөө шалга</h1>
          <p className="lead">Бүлгээ сонгоод тест өг. Хариулт бүрийн дараа зөв хариу, тайлбарыг шууд харуулна. Хамгийн сайн оноо тань энэ төхөөрөмж дээр хадгалагдана.</p>
        </header>
        <ul className="quiz-pick">
          {CHAPTERS.map((c) => (
            <li key={c.id} style={{ '--c': c.color } as React.CSSProperties}>
              <Link to={`/quiz/${c.id}`}>
                <strong>{c.title}</strong>
                <span>{c.quiz.length} асуулт</span>
                {quiz[c.id] !== undefined && <span className="badge">Шилдэг: {quiz[c.id]}%</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  return <QuizRun key={chapter.id} chapterId={chapter.id} />
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

const PINNED = /^(Бүгд|Аль нь ч|Дээрх)/

function shuffleQuiz(qs: QuizQuestion[]): QuizQuestion[] {
  return shuffle(qs).map((q) => {
    const idx = q.options.map((_, k) => k)
    const order = [...shuffle(idx.filter((k) => !PINNED.test(q.options[k]))), ...idx.filter((k) => PINNED.test(q.options[k]))]
    return { ...q, options: order.map((k) => q.options[k]), correct: order.indexOf(q.correct) }
  })
}

function QuizRun({ chapterId }: { chapterId: string }) {
  const chapter = getChapter(chapterId)!
  const { setQuiz } = useProgress()
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [qs, setQs] = useState(() => shuffleQuiz(chapter.quiz))
  const q = qs[i]
  const pick = (k: number) => {
    if (picked !== null) return
    setPicked(k)
    if (k === q.correct) setScore((s) => s + 1)
  }
  const nextQ = () => {
    if (i + 1 >= qs.length) {
      setFinished(true)
      setQuiz(chapter.id, Math.round((score / qs.length) * 100))
    } else {
      setI(i + 1)
      setPicked(null)
    }
  }
  const restart = () => { setQs(shuffleQuiz(chapter.quiz)); setI(0); setPicked(null); setScore(0); setFinished(false) }
  useEffect(() => {
    if (finished || picked !== null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).tagName === 'INPUT') return
      const k = Number(e.key) - 1
      if (k >= 0 && k < q.options.length) {
        e.preventDefault()
        setPicked(k)
        if (k === q.correct) setScore((s) => s + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [finished, picked, q])
  const pct = Math.round((score / qs.length) * 100)
  return (
    <div className="wrap page narrow" style={{ '--c': chapter.color } as React.CSSProperties}>
      <nav className="crumbs" aria-label="Зам"><Link to="/quiz">Тест</Link> / <span>{chapter.title}</span></nav>
      {finished ? (
        <div className="quiz-result">
          <h1>{pct >= 80 ? 'Маш сайн!' : pct >= 50 ? 'Сайн байна, бага зэрэг давтаарай' : 'Хичээлээ дахин үзээд оролдоорой'}</h1>
          <p className="score-big">{score} / {qs.length}</p>
          <p className="lead">{pct}% зөв хариулсан.</p>
          <div className="row center">
            <button type="button" className="btn primary" onClick={restart}>Дахин өгөх</button>
            <Link to={`/chapter/${chapter.id}`} className="btn">Бүлэг рүү буцах</Link>
          </div>
        </div>
      ) : (
        <div className="quiz-card">
          <div className="quiz-top">
            <span>Асуулт {i + 1} / {qs.length}</span>
            <span className="bar thin"><span style={{ width: `${(i / qs.length) * 100}%` }} /></span>
          </div>
          <h1 className="quiz-q">{q.q}</h1>
          <div className="options">
            {q.options.map((o, k) => {
              const state = picked === null ? '' : k === q.correct ? 'right' : k === picked ? 'wrong' : 'dim'
              return (
                <button type="button" key={k} className={`option ${state}`} onClick={() => pick(k)} disabled={picked !== null}>
                  <span className="opt-letter">{'АБВГ'[k]}</span>
                  <span className="opt-text">{o}</span>
                  <kbd className="opt-key" aria-hidden="true">{k + 1}</kbd>
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <div className={`feedback ${picked === q.correct ? 'ok' : 'bad'}`} role="status">
              <strong>{picked === q.correct ? 'Зөв!' : `Буруу. Зөв хариу: ${q.options[q.correct]}`}</strong>
              <p>{q.explain}</p>
              <button type="button" className="btn primary" onClick={nextQ} autoFocus>{i + 1 >= qs.length ? 'Дүнгээ харах' : 'Дараагийн асуулт'}</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
