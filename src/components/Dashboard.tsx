import {
  BookOpen,
  ScrollText,
  Layers,
  Dumbbell,
  ClipboardCheck,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
} from 'lucide-react'
import { LESSONS, ALL_VOCAB } from '../data/lessons'
import coupletsData from '../data/couplets.json'
import type { CoupletPage, LangMode, ProgressState, RouteId } from '../types'

interface Props {
  lang: LangMode
  progress: ProgressState
  onNavigate: (route: RouteId, lessonId?: string) => void
  onResetProgress: () => void
}

const COUPLETS = coupletsData as CoupletPage[]
const TOTAL_COUPLETS = COUPLETS.reduce((sum, p) => sum + p.couplets.length, 0)

export function Dashboard({ lang, progress, onNavigate, onResetProgress }: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const lessonPct = Math.round((progress.completedLessons.length / LESSONS.length) * 100)
  const cardPct = Math.round((progress.knownCards.length / ALL_VOCAB.length) * 100)
  const mockPct = Math.round((progress.mockCompleted.length / 13) * 100)

  const cards = [
    {
      id: 'guides' as RouteId,
      title: 'Lesson Study Guides',
      titleUr: 'اسباق وار مطالعہ گائیڈ',
      desc: `${LESSONS.length} lessons across Chaar Choob 1–2 & Farsi 6`,
      icon: BookOpen,
      accent: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      id: 'couplets' as RouteId,
      title: 'Couplets Studio',
      titleUr: 'اشعار کا مطالعہ اور مشق',
      desc: `${COUPLETS.length} poems · ${TOTAL_COUPLETS} couplets with word-by-word meanings`,
      icon: ScrollText,
      accent: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      id: 'flashcards' as RouteId,
      title: 'Smart Flashcards',
      titleUr: 'فلیش کارڈز',
      desc: `${ALL_VOCAB.length} vocab cards + couplet words · review queue`,
      icon: Layers,
      accent: 'bg-sky-50 text-sky-800 border-sky-200',
    },
    {
      id: 'drills' as RouteId,
      title: 'Grammar Drills',
      titleUr: 'گرامر کی مشقیں',
      desc: '14 past-tense verbs, pronouns, prepositions & unscrambling',
      icon: Dumbbell,
      accent: 'bg-purple-50 text-purple-800 border-purple-200',
    },
    {
      id: 'mock' as RouteId,
      title: 'Full Mock Exam',
      titleUr: 'مکمل ماک امتحان',
      desc: 'All 13 sections + timer + bilingual model answers',
      icon: ClipboardCheck,
      accent: 'bg-rose-50 text-rose-800 border-rose-200',
    },
  ]

  const books = [
    { key: 'chaar-choob-1', labelEn: 'Chaar Choob 1 — Unit 1 (بودن)', labelUr: 'چارچوب ۱ — فصل اول' },
    { key: 'chaar-choob-2', labelEn: 'Chaar Choob 1 — Unit 2 (داشتن)', labelUr: 'چارچوب ۱ — فصل دوم' },
    { key: 'farsi-6', labelEn: 'Farsi 6 (Punjab Textbook)', labelUr: 'فارسی ۶' },
    { key: 'qaidah', labelEn: 'Farsi Qaidah (Grammar Rules)', labelUr: 'فارسی زبان کا آسان قاعدہ' },
    { key: 'verbs-ref', labelEn: 'All Verbs Glossary (37 Verbs)', labelUr: 'تمام مصادر و افعال' },
  ] as const

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="animate-card-in rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-fa text-lg text-emerald-200 sm:text-xl">
              آمادگی برای امتحانِ فارسی
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Farsi Study Companion
            </h2>
            {showEn && (
              <p className="mt-1.5 max-w-xl text-sm text-emerald-100/90">
                Complete bilingual study guides, word-by-word couplets, interactive grammar drills, flashcards, and your 13-section mock exam.
              </p>
            )}
            {showUr && (
              <p className="font-ur mt-1.5 text-sm text-emerald-100/95">
                مکمل فارسی نصاب، لفظ بہ لفظ اشعار، گرامر کی مشقیں، فلیش کارڈز اور ۱۳ حصوں پر مشتمل ماک امتحان۔
              </p>
            )}
          </div>
          <button
            onClick={() => onNavigate('mock')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-stone-900 shadow hover:bg-amber-300 active:scale-[0.98]"
          >
            Start Mock Exam
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Progress Strip */}
        <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] font-medium text-emerald-200 sm:text-xs">Lessons</p>
            <p className="mt-0.5 text-lg font-bold sm:text-xl">
              {progress.completedLessons.length}/{LESSONS.length}
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-amber-300 transition-all duration-500 ease-out" style={{ width: `${lessonPct}%` }} />
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] font-medium text-emerald-200 sm:text-xs">Cards Known</p>
            <p className="mt-0.5 text-lg font-bold sm:text-xl">
              {progress.knownCards.length}/{ALL_VOCAB.length}
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-amber-300 transition-all duration-500 ease-out" style={{ width: `${cardPct}%` }} />
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] font-medium text-emerald-200 sm:text-xs">Mock Done</p>
            <p className="mt-0.5 text-lg font-bold sm:text-xl">
              {progress.mockCompleted.length}/13
            </p>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-amber-300 transition-all duration-500 ease-out" style={{ width: `${mockPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Study Modes */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, idx) => {
          const Icon = c.icon
          return (
            <button
              key={c.id}
              onClick={() => onNavigate(c.id)}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="animate-card-in group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md active:scale-[0.99]"
            >
              <div>
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${c.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-stone-900 group-hover:text-emerald-800">
                  {c.title}
                </h3>
                {showUr && (
                  <p className="font-ur-tight text-xs text-stone-600">{c.titleUr}</p>
                )}
                <p className="mt-1 text-xs text-stone-500">{c.desc}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                Open <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </button>
          )
        })}
      </section>

      {/* Chapter Checklist */}
      <section className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-stone-900">Syllabus Checklist</h3>
            <p className="text-xs text-stone-500">Jump straight to any lesson or chapter</p>
          </div>
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-600 hover:bg-stone-100"
            title="Reset saved progress"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {books.map((book) => {
            const items = LESSONS.filter((l) => l.book === book.key)
            return (
              <div key={book.key}>
                <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                    {book.labelEn}
                  </h4>
                  {showUr && (
                    <span className="font-ur-tight text-xs text-stone-500">{book.labelUr}</span>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {items.map((l) => {
                    const done = progress.completedLessons.includes(l.id)
                    return (
                      <button
                        key={l.id}
                        onClick={() => onNavigate('guides', l.id)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition ${
                          done
                            ? 'border-emerald-200 bg-emerald-50/70'
                            : 'border-stone-200 bg-stone-50/50 hover:border-emerald-300 hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <p className="text-[11px] font-semibold text-stone-500">{l.lessonNumber}</p>
                          <p className="font-fa truncate text-sm font-medium text-stone-900">{l.titleFa}</p>
                        </div>
                        <CheckCircle2
                          className={`h-5 w-5 shrink-0 ${done ? 'text-emerald-600' : 'text-stone-300'}`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
