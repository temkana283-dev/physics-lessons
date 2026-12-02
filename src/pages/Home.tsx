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
            <p className="cover-label">
              <span>Дэвтэр №1</span>
              <span>Физик</span>
              <span>Ахлах анги · Их сургууль</span>
            </p>
            <h1>Физикийг цээжлэх биш, <mark>өөрөө туршиж</mark> ойлго</h1>
            <p className="lead">Механикаас цөмийн физик хүртэл {total} хичээл монгол хэл дээр. Тайлбар, бодсон жишээ, туршилт, тест бүгд нэг дор. Бүртгэлгүй, үнэ төлбөргүй.</p>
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
          <div className="hero-sheet">
            <span className="hand hand-top" aria-hidden="true">гулсуурыг хөдөлгөөд үз ↓</span>
            <HeroLab />
            <span className="hand hand-bottom" aria-hidden="true">↑ 45° үед хамгийн хол нисдэг</span>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>Агуулга</h2>
          <span className="hand">{CHAPTERS.length} бүлэг, {total} хичээл</span>
        </div>
        <ol className="toc">
          {CHAPTERS.map((c, i) => {
            const d = c.lessons.filter((l) => done[lessonKey(c.id, l.id)]).length
            return (
              <li key={c.id} style={{ '--c': c.color } as React.CSSProperties}>
                <Link to={`/chapter/${c.id}`} className="toc-row">
                  <span className="toc-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="toc-title">
                    <strong>{c.title}</strong>
                    <small>{c.lessons.map((l) => l.title).join(' · ')}</small>
                  </span>
                  <span className="toc-dots" aria-hidden="true" />
                  <span className="toc-count">
                    {d === c.lessons.length ? <span className="hand done-mark">дууссан ✓</span> : d > 0 ? `${d}/${c.lessons.length} хичээл` : `${c.lessons.length} хичээл`}
                    {quiz[c.id] !== undefined && <span className="badge">тест {quiz[c.id]}%</span>}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="wrap section stickies">
        <Link to="/formulas" className="sticky s1">
          <Tex tex="F = ma" />
          <strong>Томьёоны хуудас</strong>
          <span>Бүх томьёо нэг дор. Хайж, шүүж, хэвлэж болно.</span>
        </Link>
        <Link to="/quiz" className="sticky s2">
          <span className="sticky-glyph">А Б В Г</span>
          <strong>Өөрийгөө шалга</strong>
          <span>Бүлэг бүрт тест бий. Алдсан асуулт бүрийн тайлбартай.</span>
        </Link>
        <Link to="/tools" className="sticky s3">
          <span className="sticky-glyph">км/ц → м/с</span>
          <strong>Нэгж хувиргагч</strong>
          <span>Нэгж хувиргалт ба физикийн тогтмолуудын хүснэгт.</span>
        </Link>
      </section>
    </>
  )
}
