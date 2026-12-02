import { useCallback, useEffect, useState } from 'react'

const KEY = 'physics-progress-v1'
const EVT = 'physics-progress-change'

type Progress = { done: Record<string, true>; quiz: Record<string, number> }

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { done: {}, quiz: {}, ...JSON.parse(raw) }
  } catch {
    /* storage unavailable */
  }
  return { done: {}, quiz: {} }
}

function write(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p))
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(EVT))
}

export function useProgress() {
  const [p, setP] = useState<Progress>(read)
  useEffect(() => {
    const on = () => setP(read())
    window.addEventListener(EVT, on)
    window.addEventListener('storage', on)
    return () => {
      window.removeEventListener(EVT, on)
      window.removeEventListener('storage', on)
    }
  }, [])
  const toggleDone = useCallback((key: string) => {
    const cur = read()
    if (cur.done[key]) delete cur.done[key]
    else cur.done[key] = true
    write(cur)
  }, [])
  const setQuiz = useCallback((chapter: string, score: number) => {
    const cur = read()
    cur.quiz[chapter] = Math.max(cur.quiz[chapter] ?? 0, score)
    write(cur)
  }, [])
  return { ...p, toggleDone, setQuiz }
}

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('physics-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('physics-theme', theme)
  }, [theme])
  return { theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }
}
