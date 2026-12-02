import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ALL_LESSONS } from '../data'
import { useTheme } from '../lib/progress'

const NAV = [
  ['/', 'Хичээлүүд'],
  ['/labs', 'Туршилтууд'],
  ['/formulas', 'Томьёо'],
  ['/quiz', 'Тест'],
  ['/tools', 'Хэрэгсэл'],
] as const

export function Logo() {
  return (
    <svg viewBox="0 0 40 32" width="40" height="32" aria-hidden="true" className="logo">
      <path d="M3 28 H37" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M5 27 C 10 4, 24 2, 34 27" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3.5 3.2" />
      <circle cx="25" cy="9.5" r="4" fill="var(--pen)" />
    </svg>
  )
}

export default function Header() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [focus, setFocus] = useState(false)
  const loc = useLocation()
  const nav = useNavigate()
  const boxRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setOpen(false)
    setQ('')
  }, [loc.pathname])
  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (s.length < 2) return []
    return ALL_LESSONS.filter(({ lesson, chapter }) =>
      `${lesson.title} ${lesson.summary} ${chapter.title}`.toLowerCase().includes(s),
    ).slice(0, 7)
  }, [q])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label="Нүүр хуудас">
          <Logo />
          <span>Физик<small>нээлттэй дэвтэр</small></span>
        </Link>
        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Үндсэн цэс">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-tools">
          <div className="search" ref={boxRef}>
            <input
              type="search"
              placeholder="Хичээл хайх…"
              aria-label="Хичээл хайх"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 150)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) nav(`/chapter/${results[0].chapter.id}/${results[0].lesson.id}`)
              }}
            />
            {focus && q.trim().length >= 2 && (
              <ul className="search-results" role="listbox">
                {results.length === 0 && <li className="empty">"{q}" гэсэн хичээл олдсонгүй. Өөр үгээр хайгаад үзээрэй.</li>}
                {results.map(({ chapter, lesson }) => (
                  <li key={chapter.id + lesson.id}>
                    <Link to={`/chapter/${chapter.id}/${lesson.id}`}>
                      <span className="dot" style={{ background: chapter.color }} />
                      <span>
                        <strong>{lesson.title}</strong>
                        <small>{chapter.title}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="button" className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Цайвар горим' : 'Харанхуй горим'} title={theme === 'dark' ? 'Цайвар горим' : 'Харанхуй горим'}>
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="12" y1="2.5" x2="12" y2="4.5" transform={`rotate(${a} 12 12)`} />)}</g></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
            )}
          </button>
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-label="Цэс" onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </div>
    </header>
  )
}
