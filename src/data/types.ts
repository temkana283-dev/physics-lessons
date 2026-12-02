export type Level = 'school' | 'uni' | 'both'

export type SimId = 'projectile' | 'pendulum' | 'ohm' | 'wave' | 'refraction' | 'gas' | 'photo' | 'bohr' | 'decay'

export type Block =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'f'; tex: string; label?: string }
  | { t: 'list'; items: string[] }
  | { t: 'note'; text: string }
  | { t: 'ex'; q: string; steps: string[]; answer: string }
  | { t: 'sim'; id: SimId }
  | { t: 'table'; head: string[]; rows: string[][] }

export interface Lesson {
  id: string
  title: string
  summary: string
  level: Level
  minutes: number
  blocks: Block[]
  takeaways?: string[]
  uses?: string[]
}

export interface QuizQuestion {
  q: string
  options: string[]
  correct: number
  explain: string
}

export interface Formula {
  name: string
  tex: string
  vars: string
}

export interface Chapter {
  id: string
  title: string
  short: string
  description: string
  color: string
  lessons: Lesson[]
  formulas: Formula[]
  quiz: QuizQuestion[]
}

export interface Problem {
  q: string
  hint: string
  steps: string[]
  answer: string
  level?: 1 | 2 | 3
}
