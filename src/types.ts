export type LangMode = 'both' | 'en' | 'ur'

export type RouteId =
  | 'home'
  | 'guides'
  | 'couplets'
  | 'flashcards'
  | 'drills'
  | 'mock'

export interface CoupletWord {
  fa: string
  en: string
  ur: string
}

export interface CoupletItem {
  id: string
  num: number
  origPage?: number
  lines: string[]
  words: CoupletWord[]
  idiomaticEn: string
  idiomaticUr: string
}

export interface CoupletPage {
  id: string
  pageNum: number
  shortLabel?: string
  titleEn: string
  titleUr: string
  couplets: CoupletItem[]
}

export interface VocabItem {
  id: string
  fa: string
  en: string
  ur: string
  lessonId: string
  category: string
}

export interface GrammarRow {
  cells: string[]
}

export interface GrammarSection {
  titleEn: string
  titleUr: string
  explanationEn: string
  explanationUr: string
  tableHeaders?: string[]
  rows?: GrammarRow[]
  bullets?: { fa: string; en: string; ur: string }[]
}

export interface SpokenPair {
  spoken: string
  written: string
  en: string
  ur: string
}

export interface LessonPictureExercise {
  qFa: string
  aFa: string
  en: string
  ur: string
}

export interface LessonPicture {
  src: string
  titleEn: string
  titleUr: string
  captionEn?: string
  captionUr?: string
  exercises?: LessonPictureExercise[]
}

export interface LessonGuide {
  id: string
  book: 'chaar-choob-1' | 'chaar-choob-2' | 'farsi-6' | 'qaidah' | 'verbs-ref'
  bookLabelEn: string
  bookLabelUr: string
  lessonNumber: string
  titleFa: string
  titleEn: string
  titleUr: string
  summaryEn: string
  summaryUr: string
  readingText?: { fa: string; en: string; ur: string }
  pictures?: LessonPicture[]
  grammar: GrammarSection[]
  spokenVsWritten?: SpokenPair[]
  keyPointsEn: string[]
  keyPointsUr: string[]
  vocab: { fa: string; en: string; ur: string }[]
}

export interface VerbConj {
  id: string
  infinitive: string
  stem: string
  meaningEn: string
  meaningUr: string
  forms: {
    man: string
    to: string
    u: string
    ma: string
    shoma: string
    anha: string
  }
}

export interface LessonMcqItem {
  id: string
  prompt: string
  hint?: string
  answer: string
  options: string[]
  en: string
  ur: string
}

export interface LessonUnscrambleItem {
  id: string
  words: string[]
  answer: string
  en: string
  ur: string
}

export interface LessonWrittenItem {
  id: string
  prompt: string
  promptSub?: string
  modelFa: string
  modelEn?: string
  modelUr?: string
  placeholder?: string
  rtl?: boolean
}

export interface LessonExerciseGroup {
  id: string
  letter: string
  titleEn: string
  titleUr: string
  kind: 'mcq' | 'unscramble' | 'written' | 'conjugate'
  image?: string
  imageCaptionEn?: string
  imageCaptionUr?: string
  referenceTable?: { headers: string[]; rows: string[][] }
  mcqItems?: LessonMcqItem[]
  unscrambleItems?: LessonUnscrambleItem[]
  writtenItems?: LessonWrittenItem[]
  conjugateInfinitives?: string[]
}

export interface ProgressState {
  completedLessons: string[]
  knownCards: string[]
  reviewCards: string[]
  drillBest: Record<string, number>
  mockCompleted: string[]
}
