import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectileStage, useProjectile } from '../components/sims/Projectile'
import { useFrame } from '../components/sims/common'
import { Tex } from '../components/Tex'
import { ALL_LESSONS, CHAPTERS, lessonKey } from '../data'
import { useProgress } from '../lib/progress'

function HeroLab() {
  const [angle, setAngle] = useState(52)
  const [v0, setV0] = useState(24)
  const [t, setT] = useState(0)
  const { T, R } = useProjectile(v0, angle, 9.8)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useFrame((dt) => setT((x) => (x + dt * 1.2 > T + 0.8 ? 0 : x + dt * 1.2)), !reduce)
  return (
    <div className="hero-lab">
      <ProjectileStage v0={v0} angle={angle} g={9.8} t={reduce ? T / 2 : t} compact />
      <div className="hero-lab-controls">
        <label>
          <span>Өнцөг <b>{angle}°</b></span>
          <input type="range" min={10} max={80} value={angle} onChange={(e) => { setAngle(+e.target.value); setT(0) }} />
        </label>
        <label>
          <span>Хурд <b>{v0} м/с</b></span>
          <input type="range" min={8} max={40} value={v0} onChange={(e) => { setV0(+e.target.value); setT(0) }} />
        </label>
        <span className="hero-lab-out"><Tex tex={String.raw`L = \frac{v_0^2 \sin 2\alpha}{g} =`} /> <b>{R.toFixed(1)} м</b></span>
      </div>
    </div>
  )
}

export default function Home() {
  const { done, quiz } = useProgress()
  const total = ALL_LESSONS.length
  const doneCount = ALL_LESSONS.filter(({ chapter, lesson }) => done[lessonKey(chapter.id, lesson.id)]).length
  const next = ALL_LESSONS.find(({ chapter, lesson }) => !done[lessonKey(chapter.id, lesson.id)])
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Физикийг томьёогоор цээжлэх биш, өөрөө туршиж ойлго</h1>
            <p className="lead">Механикаас цөмийн физик хүртэл {total} хичээл. Бүгд монгол хэл дээр, тайлбар, бодсон жишээ, интерактив туршилт, тесттэй. Ахлах ангийн сурагч, оюутан хэн ч үнэгүй үзэж болно.</p>
            <div className="row">
              {next ? (
                <Link className="btn primary lg" to={`/chapter/${next.chapter.id}/${next.lesson.id}`}>
                  {doneCount === 0 ? 'Эхний хичээлээс эхлэх' : `Үргэлжлүүлэх: ${next.lesson.title}`}
                </Link>
              ) : (
                <Link className="btn primary lg" to="/quiz">Бүх хичээлээ дуусгалаа. Тест өгөх</Link>
              )}
              <Link className="btn lg" to="/labs">Туршилтууд үзэх</Link>
            </div>
            {doneCount > 0 && (
              <p className="hero-progress">
                <span className="bar"><span style={{ width: `${(doneCount / total) * 100}%` }} /></span>
                {total}-аас {doneCount} хичээл үзсэн
              </p>
            )}
          </div>
          <HeroLab />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Бүлгүүд</h2>
          <p>Бүлэг бүр хичээл, томьёоны хуудас, өөрийгөө шалгах тесттэй.</p>
        </div>
        <ol className="chapter-list">
          {CHAPTERS.map((c, i) => {
            const d = c.lessons.filter((l) => done[lessonKey(c.id, l.id)]).length
            return (
              <li key={c.id} style={{ '--c': c.color } as React.CSSProperties}>
                <Link to={`/chapter/${c.id}`} className="chapter-row">
                  <span className="chapter-num">{i + 1}</span>
                  <span className="chapter-main">
                    <strong>{c.title}</strong>
                    <span>{c.short}</span>
                  </span>
                  <span className="chapter-topics">{c.lessons.map((l) => l.title).join(', ')}</span>
                  <span className="chapter-meta">
                    <span>{c.lessons.length} хичээл</span>
                    <span className="bar thin"><span style={{ width: `${(d / c.lessons.length) * 100}%` }} /></span>
                    {quiz[c.id] !== undefined && <span className="badge">Тест {quiz[c.id]}%</span>}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="wrap section tools-strip">
        <Link to="/formulas" className="tool-link">
          <Tex tex="F = ma" />
          <strong>Томьёоны хуудас</strong>
          <span>Бүх томьёо нэг дор. Хайж, шүүж, хэвлэж болно.</span>
        </Link>
        <Link to="/quiz" className="tool-link">
          <span className="tool-glyph">?</span>
          <strong>Өөрийгөө шалга</strong>
          <span>Бүлэг бүрт тест бий. Алдсан асуулт бүрийн тайлбарыг харуулна.</span>
        </Link>
        <Link to="/tools" className="tool-link">
          <span className="tool-glyph">км/ц ⇄ м/с</span>
          <strong>Нэгж хувиргагч</strong>
          <span>Нэгж хувиргах болон физикийн тогтмолуудын хүснэгт.</span>
        </Link>
      </section>
    </>
  )
}
