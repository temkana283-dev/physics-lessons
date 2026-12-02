import { Link } from 'react-router-dom'
import { CHAPTERS } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong className="footer-title">Физик, нээлттэй хичээл</strong>
          <p>Ахлах ангийн сурагч, оюутнуудад зориулсан үнэгүй сургалтын сайт. Бүртгэл шаардахгүй, зар сурталчилгаагүй.</p>
        </div>
        <nav aria-label="Бүлгүүд">
          <span className="footer-head">Бүлгүүд</span>
          {CHAPTERS.map((c) => <Link key={c.id} to={`/chapter/${c.id}`}>{c.title}</Link>)}
        </nav>
        <nav aria-label="Хэрэгсэл">
          <span className="footer-head">Хэрэгсэл</span>
          <Link to="/labs">Туршилтууд</Link>
          <Link to="/formulas">Томьёоны хуудас</Link>
          <Link to="/problems">Бодлогын банк</Link>
          <Link to="/quiz">Тест</Link>
          <Link to="/tools">Нэгж хувиргагч</Link>
          <Link to="/about">Сайтын тухай</Link>
        </nav>
      </div>
      <div className="wrap footer-bottom">Физикийн хичээлийн бие даалтын ажил. Агуулгыг сургалтын зорилгоор чөлөөтэй ашиглаж болно. <a href="https://github.com/temkana283-dev/physics-lessons/issues/new" target="_blank" rel="noreferrer">Алдаа олсон уу? Сайтыг сайжруулахад туслаарай →</a></div>
    </footer>
  )
}
