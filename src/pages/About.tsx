import { Link } from 'react-router-dom'
import { SIMS } from '../components/sims'
import { ALL_LESSONS, CHAPTERS } from '../data'
import { PROBLEMS } from '../data/problems'

export default function About() {
  const formulas = CHAPTERS.reduce((n, c) => n + c.formulas.length, 0)
  const questions = CHAPTERS.reduce((n, c) => n + c.quiz.length, 0)
  return (
    <div className="wrap page narrow">
      <header className="page-head">
        <h1>Сайтын тухай</h1>
      </header>
      <div className="prose">
        <p>Энэ сайт нь физикийн хичээлийн бие даалтын ажлын хүрээнд бүтээгдсэн. Ахлах ангийн сурагч, их сургуулийн оюутнууд физикийг монгол хэл дээр, үнэ төлбөргүй, ойлгомжтой сурах боломжтой байх нь зорилго юм.</p>
        <ul className="prose-list">
          <li><strong>{CHAPTERS.length}</strong> бүлэг, <strong>{ALL_LESSONS.length}</strong> хичээл</li>
          <li><strong>{formulas}</strong> томьёо, <strong>{questions}</strong> тестийн асуулт</li>
          <li><strong>{Object.keys(SIMS).length}</strong> интерактив туршилт, <strong>{Object.values(PROBLEMS).flat().length}</strong> бодлого</li>
        </ul>
        <h2>Хэрхэн ашиглах вэ</h2>
        <p>Бүлгээ сонгоод хичээлүүдийг дарааллаар нь үзээрэй. Жишээ бодлогыг эхлээд өөрөө бодоод, дараа нь "Бодолтыг харах" товчийг дарж шалгаарай. Бүлгээ дуусгасны дараа тест өгч, мэдлэгээ бататгана.</p>
        <p>Таны ахиц, тестийн оноо зөвхөн таны төхөөрөмж дээр хадгалагдана. Бид ямар ч хувийн мэдээлэл цуглуулдаггүй, бүртгэл ч шаардахгүй.</p>
        <h2>Ашигласан эх сурвалж</h2>
        <p>Агуулгыг Монгол Улсын ерөнхий боловсролын физикийн сургалтын хөтөлбөр болон их сургуулийн ерөнхий физикийн хичээлийн түвшинд нийцүүлэн бэлтгэв.</p>
        <h2>Нээлттэй эх</h2>
        <p>Сайтын бүх код, агуулга <a className="text-link" href="https://github.com/temkana283-dev/physics-lessons" target="_blank" rel="noreferrer">GitHub</a> дээр нээлттэй. Алдаа олсон, хичээл нэмэх санаа байвал <a className="text-link" href="https://github.com/temkana283-dev/physics-lessons/issues/new" target="_blank" rel="noreferrer">энд бичээрэй</a>, эсвэл засвараа шууд pull request болгон илгээгээрэй.</p>
        <p><Link to="/" className="text-link">Хичээл үзэж эхлэх</Link></p>
      </div>
    </div>
  )
}
