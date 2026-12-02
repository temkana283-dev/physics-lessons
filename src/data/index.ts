import { electricity } from './electricity'
import { mechanics } from './mechanics'
import { modern } from './modern'
import { optics } from './optics'
import { thermal } from './thermal'
import type { Chapter, Lesson } from './types'
import { waves } from './waves'

export const CHAPTERS: Chapter[] = [mechanics, thermal, electricity, waves, optics, modern]

export const getChapter = (id?: string) => CHAPTERS.find((c) => c.id === id)

export function getLesson(chapterId?: string, lessonId?: string) {
  const chapter = getChapter(chapterId)
  if (!chapter) return undefined
  const idx = chapter.lessons.findIndex((l) => l.id === lessonId)
  if (idx < 0) return undefined
  return { chapter, lesson: chapter.lessons[idx], idx }
}

export const ALL_LESSONS: { chapter: Chapter; lesson: Lesson }[] = CHAPTERS.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({ chapter, lesson })),
)

export const lessonKey = (c: string, l: string) => `${c}/${l}`

export const LEVEL_LABEL = { school: 'Ахлах анги', uni: 'Их сургууль', both: 'Бүх түвшин' } as const

export const CONSTANTS: [string, string, string][] = [
  ['Чөлөөт уналтын хурдатгал', 'g', '9.8 м/с²'],
  ['Таталцлын тогтмол', 'G', '6.67·10⁻¹¹ Н·м²/кг²'],
  ['Гэрлийн хурд (вакуум)', 'c', '3·10⁸ м/с'],
  ['Электроны цэнэг', 'e', '1.6·10⁻¹⁹ Кл'],
  ['Электроны масс', 'mₑ', '9.11·10⁻³¹ кг'],
  ['Протоны масс', 'mₚ', '1.67·10⁻²⁷ кг'],
  ['Планкийн тогтмол', 'h', '6.63·10⁻³⁴ Ж·с'],
  ['Больцманы тогтмол', 'k', '1.38·10⁻²³ Ж/К'],
  ['Авогадрын тоо', 'Nₐ', '6.02·10²³ моль⁻¹'],
  ['Хийн универсал тогтмол', 'R', '8.31 Ж/(моль·К)'],
  ['Кулоны тогтмол', 'k', '9·10⁹ Н·м²/Кл²'],
  ['Агаар дахь дууны хурд', 'v', '≈ 340 м/с'],
]
