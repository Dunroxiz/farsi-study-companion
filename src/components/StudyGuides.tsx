import { useState, useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import {
  CheckCircle2,
  Circle,
  BookOpen,
  MessageSquare,
  Sparkles,
  X,
  Search,
  ArrowRight,
  ScrollText,
} from 'lucide-react'
import { LESSONS } from '../data/lessons'
import { ALL_LESSON_EXERCISES } from '../data/lessonExercises'
import { LessonExercisesPanel } from './LessonExercisesPanel'
import { normalizeSearchText } from '../utils/text'
import type { LangMode, ProgressState } from '../types'

const FA_RUN_RE = /([\u0600-\u06FF\u200C]+(?:[\s،؛؟≠]+[\u0600-\u06FF\u200C]+)*)/g

function renderWithFarsiFont(text: string, highlight = false) {
  const parts = text.split(FA_RUN_RE)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span
        key={i}
        className={`font-fa text-[1.04em] ${
          highlight ? 'font-bold text-amber-700 dark:text-amber-400' : 'font-medium'
        }`}
      >
        {part}
      </span>
    ) : (
      part
    )
  )
}

interface TableColHighlight {
  words?: string[]
  suffixes?: string[]
}

const TABLE_CELL_HIGHLIGHTS: Record<string, Record<number, Record<number, TableColHighlight>>> = {
  'cc1-l1': {
    0: {
      0: { words: ['مَن', 'تو', 'او', 'ما', 'شُما', 'آنها'] },
      1: { words: ['هَستَم', 'هَستی', 'اَست', 'هَست', 'هَستیم', 'هَستید', 'هَستَند'] },
      2: { words: ['نیستَم', 'نیستی', 'نیست', 'نیستیم', 'نیستید', 'نیستَند'] },
    },
  },
  'cc1-l2': {
    0: {
      1: { words: ['این', 'آن', 'اَست'] },
      2: { words: ['اینها', 'آنها', 'هَستَند'] },
    },
  },
  'cc1-l3': {
    0: {
      0: { words: ['مَن', 'تو', 'او', 'ما', 'شُما', 'آنها'] },
      1: { suffixes: ['ِمان', 'ِتان', 'ِشان', 'َم', 'َت', 'َش'] },
    },
  },
  'cc1-l4': {
    0: {
      0: { words: ['رویِ', 'زیرِ', 'جِلویِ', 'پُشتِ', 'کِنارِ', 'دَر', 'داخِلِ', 'بَینِ'] },
    },
  },
  'cc1-l5': {
    0: {
      0: { words: ['اَوَّل', 'دُوُّم', 'سُوُّم', 'چَهارُم', 'پَنجُم', 'شِشُم', 'هَفتُم'] },
      1: { words: ['شَنبه', 'یَک‌شَنبه', 'دوشَنبه', 'سه‌شَنبه', 'چَهارشَنبه', 'پَنج‌شَنبه', 'جُمعه', 'آدینه'] },
    },
    1: {
      0: { words: ['اَوَّل', 'دُوُّم', 'سُوُّم', 'چَهارُم'] },
      1: { words: ['بَهار', 'تابِستان', 'پاییز', 'زِمِستان'] },
    },
  },
  'cc1-l6': {
    0: {
      0: {
        words: [
          'چه کَسی',
          'چه وَقت',
          'چه چیزی',
          'چه رَنگی',
          'چَندُم',
          'چَند',
          'چِقَدر',
          'کُجا',
          'چِرا',
          'چِطور',
          'چِگونه',
          'کی',
          'چه',
          'چی',
        ],
      },
      2: {
        words: ['چه کَسی', 'چه رَنگی', 'چَند', 'چِقَدر', 'کُجاست', 'چیست', 'چِطور', 'کی'],
      },
    },
  },
  'cc2-l7': {
    0: {
      0: { words: ['مَن', 'تو', 'او', 'ما', 'شُما', 'آنها'] },
      1: { words: ['دارَم', 'داری', 'دارَد', 'داریم', 'دارید', 'دارَند'] },
      2: { words: ['نَدارَم', 'نَداری', 'نَدارَد', 'نَداریم', 'نَدارید', 'نَدارَند'] },
    },
  },
}

function highlightSuffixes(text: string, suffixes?: string[]) {
  if (!suffixes || suffixes.length === 0) return text
  const sorted = [...suffixes].sort((a, b) => b.length - a.length).map(escapeRegExp)
  const re = new RegExp(`(${sorted.join('|')})(?![\\u0600-\\u06FF\\u200C])`, 'g')
  const parts = text.split(re)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-bold text-amber-700 dark:text-amber-400">
        {part}
      </span>
    ) : (
      part
    )
  )
}

function renderTableCell(text: string, colRule?: TableColHighlight) {
  if (!colRule) return text
  if (colRule.suffixes && colRule.suffixes.length > 0) {
    return highlightSuffixes(text, colRule.suffixes)
  }
  return highlightGrammarWords(text, colRule.words)
}

const LESSON_READING_HIGHLIGHTS: Record<string, string[]> = {
  'cc1-l1': ['مَن', 'هَستَم', 'اَست', 'او', 'هَستیم', 'ما'],
  'cc1-l3': [
    'قَدبُلَند',
    'چاق',
    'اَمّا',
    'لاغَر',
    'قَهوه‌ای',
    'چِشم‌هایشان',
    'آبی',
    'بُزُرگ',
    'وَلی',
    'پَنجَره‌اَش',
    'کوچَک',
  ],
  'cc1-l4': ['داخِلِ', 'رویِ', 'کِتاب‌ها', 'دَر', 'کِنارِ', 'میزها', 'جِلویِ', 'صَندَلی‌ها', 'تابلوها', 'پُشتِ'],
  'cc1-l5': ['شَنبه', 'اَوَّلِ', 'اَوَّل', 'دُوُّم', 'سُوُّم', 'چَهارُم', 'پَنجُم', 'یَک‌شَنبه'],
  'cc2-l7': ['دارَم', 'نَدارَد', 'دارَد', 'بَرادَرِ', 'بَرادَرَم'],
}

const LESSON_BULLET_HIGHLIGHTS: Record<string, string[]> = {
  'cc1-l1': ['آیا', 'تو', 'هَستی', 'ژاپنی', 'آلمانی', 'چینی', 'عراقی', 'تاجیک', 'افغان'],
  'cc1-l4': ['کِتاب‌ها', 'تابلوها', 'صَندَلی‌ها'],
  'cc1-l5': ['و رُبع', 'و نیم', 'یَک رُبع', 'به'],
  'fq-grammar': ['آمَدَم', 'رَفتی', 'خوردیم', 'نوشیدَند', 'نِشَستید', 'اِستادَم', 'آمَدی', 'شُدی', 'شُدید', 'شُدیم', 'شُدَم', 'شُد', 'ای', 'اَم', 'اَند'],
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlightGrammarWords(text: string, terms?: string[]) {
  if (!terms || terms.length === 0) return text
  const sorted = [...terms].sort((a, b) => b.length - a.length).map(escapeRegExp)
  const re = new RegExp(
    `(?<![\\u0600-\\u06FF\\u200C])(${sorted.join('|')})(?![\\u0600-\\u06FF\\u200C])`,
    'g'
  )
  const parts = text.split(re)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-bold text-amber-700 dark:text-amber-400">
        {part}
      </span>
    ) : (
      part
    )
  )
}

interface Props {
  lang: LangMode
  progress: ProgressState
  initialLessonId?: string
  onSelectLesson?: (lessonId: string) => void
  onToggleLessonComplete: (lessonId: string) => void
  onStudyLessonCards: (lessonId: string) => void
}

export function StudyGuides({
  lang,
  progress,
  initialLessonId,
  onSelectLesson,
  onToggleLessonComplete,
  onStudyLessonCards,
}: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const [bookFilter, setBookFilter] = useState<'all' | 'chaar-choob-1' | 'chaar-choob-2' | 'farsi-6' | 'qaidah' | 'verbs-ref'>('all')
  const [activeId, setActiveId] = useState<string>(initialLessonId || LESSONS[0].id)
  const [subTab, setSubTab] = useState<'guide' | 'exercises'>('guide')
  const [zoomSrc, setZoomSrc] = useState<{ src: string; title: string } | null>(null)
  const [showGrammarIndex, setShowGrammarIndex] = useState(false)
  const [grammarQuery, setGrammarQuery] = useState('')
  const [targetGrammar, setTargetGrammar] = useState<{
    lessonId: string
    index: number
    nonce: number
  } | null>(null)
  const [highlightedId, setHighlightedId] = useState<string | null>(null)
  const lastHandledNonceRef = useRef<number>(0)

  const allGrammarRules = useMemo(
    () =>
      LESSONS.flatMap((lesson) =>
        lesson.grammar.map((rule, index) => ({
          id: `grammar-${lesson.id}-${index}`,
          lessonId: lesson.id,
          book: lesson.book,
          bookLabelEn: lesson.bookLabelEn,
          bookLabelUr: lesson.bookLabelUr,
          lessonNumber: lesson.lessonNumber,
          lessonTitleFa: lesson.titleFa,
          lessonTitleEn: lesson.titleEn,
          grammarIndex: index,
          rule,
        }))
      ),
    []
  )

  const filteredGrammarRules = useMemo(() => {
    const q = normalizeSearchText(grammarQuery)
    if (!q) return allGrammarRules
    return allGrammarRules.filter(
      (item) =>
        normalizeSearchText(item.rule.titleEn).includes(q) ||
        normalizeSearchText(item.rule.titleUr).includes(q) ||
        normalizeSearchText(item.rule.explanationEn).includes(q) ||
        normalizeSearchText(item.rule.explanationUr).includes(q) ||
        normalizeSearchText(item.lessonTitleEn).includes(q) ||
        normalizeSearchText(item.lessonTitleFa).includes(q) ||
        normalizeSearchText(item.bookLabelEn).includes(q) ||
        normalizeSearchText(item.lessonNumber).includes(q)
    )
  }, [allGrammarRules, grammarQuery])

  const groupedGrammarRules = useMemo(() => {
    const groups: {
      book: string
      labelEn: string
      labelUr: string
      items: typeof filteredGrammarRules
    }[] = []
    const byBook = new Map<string, (typeof groups)[number]>()
    for (const item of filteredGrammarRules) {
      let group = byBook.get(item.book)
      if (!group) {
        group = {
          book: item.book,
          labelEn: item.bookLabelEn,
          labelUr: item.bookLabelUr,
          items: [],
        }
        byBook.set(item.book, group)
        groups.push(group)
      }
      group.items.push(item)
    }
    return groups
  }, [filteredGrammarRules])

  useEffect(() => {
    if (initialLessonId === 'grammar') {
      setShowGrammarIndex(true)
      return
    }
    if (initialLessonId) {
      setShowGrammarIndex(false)
      setActiveId(initialLessonId)
      const found = LESSONS.find((l) => l.id === initialLessonId)
      if (found) setBookFilter(found.book)
    }
  }, [initialLessonId])

  useEffect(() => {
    if (!targetGrammar || showGrammarIndex || subTab !== 'guide') return
    if (targetGrammar.lessonId !== activeId) return
    if (lastHandledNonceRef.current === targetGrammar.nonce) return

    lastHandledNonceRef.current = targetGrammar.nonce
    const elId = `grammar-${targetGrammar.lessonId}-${targetGrammar.index}`
    let clearTimer: number | undefined
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(elId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        setHighlightedId(elId)
        clearTimer = window.setTimeout(() => {
          setHighlightedId((prev) => (prev === elId ? null : prev))
          setTargetGrammar(null)
        }, 2600)
      }
    })

    return () => {
      window.cancelAnimationFrame(raf)
      if (clearTimer) window.clearTimeout(clearTimer)
    }
  }, [targetGrammar, showGrammarIndex, subTab, activeId])

  const handleOpenGrammarRule = (lessonId: string, grammarIndex: number) => {
    setShowGrammarIndex(false)
    setBookFilter('all')
    setActiveId(lessonId)
    setSubTab('guide')
    onSelectLesson?.(lessonId)
    setTargetGrammar((prev) => ({
      lessonId,
      index: grammarIndex,
      nonce: (prev?.nonce ?? 0) + 1,
    }))
  }

  useEffect(() => {
    if (!zoomSrc) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomSrc(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [zoomSrc])

  const filtered = bookFilter === 'all' ? LESSONS : LESSONS.filter((l) => l.book === bookFilter)
  const activeLesson = LESSONS.find((l) => l.id === activeId) || filtered[0] || LESSONS[0]
  const isDone = progress.completedLessons.includes(activeLesson.id)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-stone-900">Chapter & Lesson Study Guides</h2>
          {showUr && <p className="font-ur-tight text-sm text-stone-600">باب اور سبق وار مطالعہ گائیڈ</p>}
        </div>
      </div>

      {/* Book Filter Chips */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {[
          { key: 'all', label: 'All Lessons' },
          { key: 'chaar-choob-1', label: 'Chaar Choob Unit 1' },
          { key: 'chaar-choob-2', label: 'Chaar Choob Unit 2' },
          { key: 'farsi-6', label: 'Farsi 6' },
          { key: 'qaidah', label: 'Farsi Qaidah' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              const k = tab.key as typeof bookFilter
              const wasGrammar = showGrammarIndex
              setShowGrammarIndex(false)
              setBookFilter(k)
              const list = k === 'all' ? LESSONS : LESSONS.filter((l) => l.book === k)
              if (list.length && !list.some((l) => l.id === activeId)) {
                setActiveId(list[0].id)
                onSelectLesson?.(list[0].id)
              } else if (wasGrammar) {
                onSelectLesson?.(activeId)
              }
            }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              !showGrammarIndex && bookFilter === tab.key
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'border border-stone-200 bg-white text-stone-700 hover:border-emerald-300'
            }`}
          >
            {tab.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            setShowGrammarIndex(true)
            onSelectLesson?.('grammar')
          }}
          aria-pressed={showGrammarIndex}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            showGrammarIndex
              ? 'bg-amber-400 text-stone-950 shadow-xs'
              : 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
          Grammar Rules ({allGrammarRules.length})
        </button>

        <button
          onClick={() => {
            const wasGrammar = showGrammarIndex
            setShowGrammarIndex(false)
            setBookFilter('verbs-ref')
            const list = LESSONS.filter((l) => l.book === 'verbs-ref')
            if (list.length && !list.some((l) => l.id === activeId)) {
              setActiveId(list[0].id)
              onSelectLesson?.(list[0].id)
            } else if (wasGrammar) {
              onSelectLesson?.(activeId)
            }
          }}
          className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            !showGrammarIndex && bookFilter === 'verbs-ref'
              ? 'bg-emerald-800 text-white shadow-xs'
              : 'border border-stone-200 bg-white text-stone-700 hover:border-emerald-300'
          }`}
        >
          All Verbs
        </button>
      </div>

      {showGrammarIndex ? (
        <section className="animate-page-in space-y-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-stone-900">
                  All Grammar Rules ({filteredGrammarRules.length})
                </h3>
                {showEn && (
                  <p className="text-xs text-stone-500">
                    Click any rule to jump straight to that lesson and exact section.
                  </p>
                )}
                {showUr && (
                  <p className="font-ur-tight text-xs text-emerald-800">
                    کسی بھی اصول پر کلک کریں اور سیدھا اسی سبق اور حصے پر پہنچیں۔
                  </p>
                )}
              </div>

              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={grammarQuery}
                  onChange={(e) => setGrammarQuery(e.target.value)}
                  placeholder="Search rules or lessons..."
                  aria-label="Search grammar rules"
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {groupedGrammarRules.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
              No grammar rules matched “{grammarQuery}”.
            </div>
          ) : (
            <div className="space-y-5">
              {groupedGrammarRules.map((group) => (
                <div key={group.book} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline gap-2 px-1">
                    <h4 className="text-sm font-bold text-emerald-900">{group.labelEn}</h4>
                    {showUr && (
                      <span className="font-ur-tight text-xs text-stone-500">{group.labelUr}</span>
                    )}
                    <span className="text-xs font-medium text-stone-400">
                      ({group.items.length})
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOpenGrammarRule(item.lessonId, item.grammarIndex)}
                        className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition hover:border-emerald-400 hover:bg-emerald-50/40"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                              {item.lessonNumber} · {item.lessonTitleFa}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-700"
                              aria-hidden="true"
                            />
                          </div>

                          <p className="mt-2 text-sm font-bold text-stone-900 group-hover:text-emerald-900">
                            {item.rule.titleEn}
                          </p>
                          {showUr && (
                            <p className="font-ur-tight mt-0.5 text-xs font-semibold text-emerald-800">
                              {item.rule.titleUr}
                            </p>
                          )}
                          {showEn && (
                            <p className="mt-1 line-clamp-2 text-xs text-stone-600">
                              {item.rule.explanationEn}
                            </p>
                          )}
                          {showUr && !showEn && (
                            <p className="font-ur-tight mt-1 line-clamp-2 text-xs text-stone-600">
                              {item.rule.explanationUr}
                            </p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Lesson Selector List */}
        <aside className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
          {filtered.map((lesson) => {
            const selected = lesson.id === activeLesson.id
            const done = progress.completedLessons.includes(lesson.id)
            return (
              <button
                key={lesson.id}
              onClick={() => {
                setTargetGrammar(null)
                setHighlightedId(null)
                setActiveId(lesson.id)
                onSelectLesson?.(lesson.id)
              }}
                className={`flex min-w-[210px] shrink-0 items-start justify-between rounded-xl border p-3 text-left transition lg:min-w-0 ${
                  selected
                    ? 'border-emerald-600 bg-emerald-50 shadow-xs'
                    : 'border-stone-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="min-w-0 pr-2">
                  <p className="text-[11px] font-semibold text-emerald-700">
                    {lesson.lessonNumber}
                  </p>
                  <p className="font-fa truncate text-sm font-semibold text-stone-900">
                    {lesson.titleFa}
                  </p>
                  {showEn && (
                    <p className="mt-0.5 line-clamp-1 text-xs text-stone-500">{lesson.titleEn}</p>
                  )}
                </div>
                {done ? (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="h-4.5 w-4.5 shrink-0 text-stone-300" />
                )}
              </button>
            )
          })}
        </aside>

        {/* Active Lesson Content */}
        <article key={activeLesson.id} className="animate-page-in space-y-4 lg:col-span-8">
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-emerald-700">
                  {activeLesson.bookLabelEn} · {activeLesson.lessonNumber}
                </p>
                <h3 className="font-fa mt-1 text-2xl font-bold text-stone-900">
                  {activeLesson.titleFa}
                </h3>
                {showEn && (
                  <p className="mt-1 text-sm font-medium text-stone-700">{activeLesson.titleEn}</p>
                )}
                {showUr && (
                  <p className="font-ur mt-0.5 text-base text-stone-700">{activeLesson.titleUr}</p>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onStudyLessonCards(activeLesson.id)}
                  className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  Practice Cards
                </button>
                <button
                  onClick={() => onToggleLessonComplete(activeLesson.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    isDone
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'border border-stone-300 bg-white text-stone-800 hover:bg-stone-100'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isDone ? 'Completed' : 'Mark Complete'}
                </button>
              </div>
            </div>

            {showEn && <p className="mt-3 text-sm text-stone-600">{activeLesson.summaryEn}</p>}
            {showUr && <p className="font-ur mt-2 text-sm text-stone-600">{activeLesson.summaryUr}</p>}

            {/* Study Guide | Exercises Toggle (only when lesson has exercises) */}
            {(ALL_LESSON_EXERCISES[activeLesson.id] || []).length > 0 && (
              <div className="mt-4 inline-flex rounded-xl border border-stone-200 bg-stone-100 p-1">
                <button
                  type="button"
                  onClick={() => setSubTab('guide')}
                  className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                    subTab === 'guide' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Study Guide
                </button>
                <button
                  type="button"
                  onClick={() => setSubTab('exercises')}
                  className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                    subTab === 'exercises' ? 'bg-emerald-800 text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  All Exercises ({(ALL_LESSON_EXERCISES[activeLesson.id] || []).length})
                </button>
              </div>
            )}
          </div>

          {subTab === 'exercises' && (ALL_LESSON_EXERCISES[activeLesson.id] || []).length > 0 ? (
            <LessonExercisesPanel
              lessonId={activeLesson.id}
              groups={ALL_LESSON_EXERCISES[activeLesson.id] || []}
              lang={lang}
              onZoomImage={setZoomSrc}
            />
          ) : (
            <>

          {/* Reading Text */}
          {activeLesson.readingText && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 sm:p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
                <BookOpen className="h-4 w-4" />
                Lesson Reading Passage (بِخوانید)
              </div>
              <p className="font-fa text-lg leading-loose text-stone-900">
                {highlightGrammarWords(
                  activeLesson.readingText.fa,
                  LESSON_READING_HIGHLIGHTS[activeLesson.id]
                )}
              </p>
              {showEn && (
                <p className="mt-3 border-t border-amber-200/70 pt-3 text-sm text-stone-700">
                  {activeLesson.readingText.en}
                </p>
              )}
              {showUr && (
                <p className="font-ur mt-2 border-t border-amber-200/70 pt-2 text-sm text-stone-800">
                  {activeLesson.readingText.ur}
                </p>
              )}
            </div>
          )}

          {/* Grammar Sections */}
          {activeLesson.grammar.map((g, idx) => {
            const gId = `grammar-${activeLesson.id}-${idx}`
            const isHighlighted = highlightedId === gId
            return (
            <div
              key={idx}
              id={gId}
              className={`scroll-mt-24 rounded-2xl border p-4 shadow-xs transition-all duration-500 sm:p-5 ${
                isHighlighted
                  ? 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/60'
                  : 'border-stone-200 bg-white'
              }`}
            >
              <h4 className="text-base font-bold text-stone-900">{g.titleEn}</h4>
              {showUr && <p className="font-ur-tight text-sm font-semibold text-emerald-800">{g.titleUr}</p>}
              {showEn && <p className="mt-1.5 text-sm text-stone-600">{renderWithFarsiFont(g.explanationEn, true)}</p>}
              {showUr && <p className="font-ur mt-1 text-sm text-stone-600">{g.explanationUr}</p>}

              {g.tableHeaders && g.rows && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full table-auto border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-stone-200 bg-stone-50">
                        {g.tableHeaders.map((h, i) => {
                          const isRtlCol = g.rows!.some((r) => /[\u0600-\u06FF]/.test(r.cells[i] || ''))
                          return (
                            <th
                              key={i}
                              className={`px-1.5 py-2 text-[11px] font-semibold text-stone-700 sm:px-3 sm:text-xs ${
                                isRtlCol ? 'text-right' : 'text-left'
                              }`}
                            >
                              {h}
                            </th>
                          )
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      {g.rows.map((r, ri) => (
                        <tr key={ri} className="border-b border-stone-100 last:border-0">
                          {r.cells.map((cell, ci) => {
                            const colRule = TABLE_CELL_HIGHLIGHTS[activeLesson.id]?.[idx]?.[ci]
                            return (
                              <td
                                key={ci}
                                className={`break-words px-1.5 py-2 align-top text-stone-800 sm:px-3 ${
                                  /[\u0600-\u06FF]/.test(cell) ? 'font-fa text-sm sm:text-base' : 'text-xs sm:text-sm'
                                }`}
                              >
                                {renderTableCell(cell, colRule)}
                              </td>
                            )
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {g.bullets && (
                <ul className="mt-3 space-y-2">
                  {g.bullets.map((b, bi) => (
                    <li key={bi} className="rounded-xl bg-stone-50 p-3">
                      <p className="font-fa text-base font-medium text-stone-900">
                        {highlightGrammarWords(b.fa, LESSON_BULLET_HIGHLIGHTS[activeLesson.id])}
                      </p>
                      {showEn && <p className="mt-1 text-xs text-stone-600">{b.en}</p>}
                      {showUr && <p className="font-ur-tight mt-0.5 text-xs text-stone-700">{b.ur}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            )
          })}

          {/* Spoken vs Written */}
          {activeLesson.spokenVsWritten && activeLesson.spokenVsWritten.length > 0 && (
            <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-4 sm:p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-900">
                <MessageSquare className="h-4 w-4" />
                Spoken vs. Written Persian (گفتاری / نوشتاری)
              </div>
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-sky-200 text-[11px] text-sky-900 sm:text-xs">
                      <th className="px-1.5 py-2 text-right sm:px-2">گفتاری (Spoken)</th>
                      <th className="px-1.5 py-2 text-right sm:px-2">نوشتاری (Written)</th>
                      <th className="px-1.5 py-2 text-left sm:px-2">Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeLesson.spokenVsWritten.map((s, si) => (
                      <tr key={si} className="border-b border-sky-100 last:border-0">
                        <td className="font-fa break-words px-1.5 py-2 align-top text-sm text-stone-900 sm:px-2 sm:text-base">{s.spoken}</td>
                        <td className="font-fa break-words px-1.5 py-2 align-top text-sm text-stone-900 sm:px-2 sm:text-base">{s.written}</td>
                        <td className="break-words px-1.5 py-2 align-top text-xs text-stone-700 sm:px-2">
                          {showEn && <div>{s.en}</div>}
                          {showUr && <div className="font-ur-tight text-stone-600">{s.ur}</div>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Exam Tips */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-900">
              <Sparkles className="h-4 w-4" />
              Exam Key Takeaways
            </div>
            {showEn && (
              <ul className="list-disc space-y-1 pl-5 text-sm text-stone-800">
                {activeLesson.keyPointsEn.map((kp, i) => (
                  <li key={i}>{renderWithFarsiFont(kp)}</li>
                ))}
              </ul>
            )}
            {showUr && (
              <ul className="font-ur mt-2 list-disc space-y-1 pr-5 text-sm text-stone-800" dir="rtl">
                {activeLesson.keyPointsUr.map((kp, i) => (
                  <li key={i}>{kp}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Vocabulary Table */}
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
            <h4 className="mb-3 text-base font-bold text-stone-900">
              Lesson Vocabulary ({activeLesson.vocab.length})
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activeLesson.vocab.map((v, vi) => (
                <div key={vi} className="flex flex-col justify-between rounded-xl border border-stone-100 bg-stone-50/70 p-3">
                  <p className="font-fa text-base font-semibold text-stone-900">{v.fa}</p>
                  <div className="mt-1 flex flex-col gap-0.5">
                    {showEn && <p className="text-xs text-stone-600">{v.en}</p>}
                    {showUr && <p className="font-ur-tight text-xs text-emerald-900">{v.ur}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
            </>
          )}
        </article>
      </div>
      )}

      {/* Fullscreen Image Zoom Modal */}
      {zoomSrc &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={zoomSrc.title}
            className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
            onClick={() => setZoomSrc(null)}
          >
            <div
              className="animate-modal-in relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white p-3 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <p className="text-sm font-bold text-stone-900">{zoomSrc.title}</p>
                <button
                  type="button"
                  onClick={() => setZoomSrc(null)}
                  className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100"
                  aria-label="Close zoom"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <img src={zoomSrc.src} alt={zoomSrc.title} className="mx-auto w-full rounded-xl object-contain" />
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}
