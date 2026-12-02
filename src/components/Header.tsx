import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ALL_LESSONS, CHAPTERS } from '../data'
import { PROBLEMS } from '../data/problems'
import { useTheme } from '../lib/progress'

const NAV = [
  ['/', 'Хичээлүүд'],
  ['/labs', 'Туршилтууд'],
  ['/formulas', 'Томьёо'],
  ['/problems', 'Бодлого'],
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
    const out: { to: string; title: string; sub: string; color: string; kind: string }[] = []
    for (const { lesson, chapter } of ALL_LESSONS) {
      const text = lesson.blocks.map((b) => ('text' in b ? b.text : 'label' in b ? b.label ?? '' : '')).join(' ')
      const head = `${lesson.title} ${lesson.summary} ${chapter.title}`.toLowerCase()
      if (head.includes(s) || text.toLowerCase().includes(s))
        out.push({ to: `/chapter/${chapter.id}/${lesson.id}`, title: lesson.title, sub: chapter.title, color: chapter.color, kind: head.includes(s) ? 'Хичээл' : 'Ойлголт' })
    }
    for (const c of CHAPTERS)
      for (const f of c.formulas)
        if (`${f.name} ${f.vars}`.toLowerCase().includes(s))
          out.push({ to: `/formulas?q=${encodeURIComponent(f.name)}`, title: f.name, sub: c.title, color: c.color, kind: 'Томьёо' })
    for (const { lesson, chapter } of ALL_LESSONS)
      if ((PROBLEMS[`${chapter.id}/${lesson.id}`] ?? []).some((p) => p.q.toLowerCase().includes(s)))
        out.push({ to: `/chapter/${chapter.id}/${lesson.id}`, title: `Бодлого: ${lesson.title}`, sub: chapter.title, color: chapter.color, kind: 'Бодлого' })
    const rank = { Хичээл: 0, Томьёо: 1, Ойлголт: 2, Бодлого: 3 } as Record<string, number>
    return out.sort((a, b) => rank[a.kind] - rank[b.kind]).slice(0, 9)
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
              placeholder="Хичээл, томьёо хайх…"
              aria-label="Хичээл хайх"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 150)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[0]) nav(results[0].to)
              }}
            />
            {focus && q.trim().length >= 2 && (
              <ul className="search-results" role="listbox">
                {results.length === 0 && <li className="empty">"{q}" гэсэн үр дүн олдсонгүй. Өөр үгээр хайгаад үзээрэй.</li>}
                {results.map((r) => (
                  <li key={r.kind + r.to + r.title}>
                    <Link to={r.to}>
                      <span className="dot" style={{ background: r.color }} />
                      <span>
                        <strong>{r.title}</strong>
                        <small>{r.kind} · {r.sub}</small>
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
