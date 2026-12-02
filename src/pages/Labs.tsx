import { Link } from 'react-router-dom'
import { SIMS } from '../components/sims'
import { CHAPTERS } from '../data'
import type { SimId } from '../data/types'

export default function Labs() {
  const where = (id: SimId) => {
    for (const c of CHAPTERS) for (const l of c.lessons) if (l.blocks.some((b) => b.t === 'sim' && b.id === id)) return { c, l }
    return undefined
  }
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Туршилтууд</h1>
        <p className="lead">Гулсуурыг хөдөлгөж, хэмжигдэхүүн өөрчлөгдөхөд юу болохыг өөрийн нүдээр хар. Бүгд утсан дээр ажиллана.</p>
      </header>
      <div className="labs">
        {(Object.keys(SIMS) as SimId[]).map((id) => {
          const S = SIMS[id].Component
          const w = where(id)
          return (
            <div key={id} className="lab-item">
              <S />
              {w && <Link className="text-link" to={`/chapter/${w.c.id}/${w.l.id}`}>Холбогдох хичээл: {w.l.title}</Link>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
