import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap page narrow center-text">
      <h1>Хуудас олдсонгүй</h1>
      <p className="lead">Хаяг буруу байж магадгүй. Хичээлийн жагсаалтаас хайж үзээрэй.</p>
      <Link to="/" className="btn primary">Хичээлүүд рүү очих</Link>
    </div>
  )
}
