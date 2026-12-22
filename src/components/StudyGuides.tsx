import { useState, useEffect } from 'react'
import { CheckCircle2, Circle, BookOpen, MessageSquare, Sparkles, Image as ImageIcon, X } from 'lucide-react'
import { LESSONS } from '../data/lessons'
import { ALL_LESSON_EXERCISES } from '../data/lessonExercises'
import { LessonExercisesPanel } from './LessonExercisesPanel'
import type { LangMode, ProgressState } from '../types'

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
  const [revealedPicQs, setRevealedPicQs] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (initialLessonId) {
      setActiveId(initialLessonId)
      const found = LESSONS.find((l) => l.id === initialLessonId)
      if (found) setBookFilter(found.book)
    }
  }, [initialLessonId])

  useEffect(() => {
    if (!zoomSrc) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomSrc(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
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
          { key: 'verbs-ref', label: 'All Verbs' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              const k = tab.key as typeof bookFilter
              setBookFilter(k)
              const list = k === 'all' ? LESSONS : LESSONS.filter((l) => l.book === k)
              if (list.length && !list.some((l) => l.id === activeId)) {
                setActiveId(list[0].id)
                onSelectLesson?.(list[0].id)
              }
            }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              bookFilter === tab.key
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'border border-stone-200 bg-white text-stone-700 hover:border-emerald-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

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
                {activeLesson.readingText.fa}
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

          {/* Lesson Exercise Pictures */}
          {activeLesson.pictures && activeLesson.pictures.length > 0 && (
            <div className="space-y-4">
              {activeLesson.pictures.map((pic, pi) => (
                <div key={pi} className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs sm:p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800">
                    <ImageIcon className="h-4 w-4" />
                    {pic.titleEn}
                  </div>
                  {showUr && (
                    <p className="font-ur-tight mb-2 text-sm font-semibold text-stone-700">{pic.titleUr}</p>
                  )}

                  <button
                    type="button"
                    onClick={() => setZoomSrc({ src: pic.src, title: pic.titleEn })}
                    className="group relative block w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-50"
                  >
                    <img
                      src={pic.src}
                      alt={pic.titleEn}
                      loading="lazy"
                      className="mx-auto max-h-96 w-full object-contain transition group-hover:scale-[1.01]"
                    />
                    <span className="absolute bottom-2 right-2 rounded-lg bg-stone-900/75 px-2 py-1 text-[10px] font-semibold text-white">
                      Tap to zoom
                    </span>
                  </button>

                  {showEn && pic.captionEn && (
                    <p className="mt-2.5 text-xs text-stone-600">{pic.captionEn}</p>
                  )}
                  {showUr && pic.captionUr && (
                    <p className="font-ur-tight mt-0.5 text-xs text-stone-700">{pic.captionUr}</p>
                  )}

                  {pic.exercises && pic.exercises.length > 0 && (
                    <div className="mt-3 space-y-2 border-t border-stone-100 pt-3">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800">
                        Picture Exercise Practice (Tap to Reveal Answer)
                      </p>
                      {pic.exercises.map((ex, ei) => {
                        const key = `${activeLesson.id}-${pi}-${ei}`
                        const shown = !!revealedPicQs[key]
                        return (
                          <div key={ei} className="rounded-xl border border-stone-200/80 bg-stone-50/70 p-3">
                            <p className="font-fa text-base font-medium text-stone-900">{ex.qFa}</p>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedPicQs((prev) => ({ ...prev, [key]: !prev[key] }))
                              }
                              className="mt-1 text-xs font-semibold text-emerald-800 underline underline-offset-2"
                            >
                              {shown ? 'Hide Answer' : 'Show Answer'}
                            </button>
                            {shown && (
                              <div className="mt-2 rounded-lg bg-emerald-50 p-2.5">
                                <p className="font-fa text-base font-bold text-emerald-900">{ex.aFa}</p>
                                {showEn && <p className="mt-0.5 text-xs text-stone-700">{ex.en}</p>}
                                {showUr && <p className="font-ur-tight text-xs text-stone-800">{ex.ur}</p>}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Grammar Sections */}
          {activeLesson.grammar.map((g, idx) => (
            <div key={idx} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
              <h4 className="text-base font-bold text-stone-900">{g.titleEn}</h4>
              {showUr && <p className="font-ur-tight text-sm font-semibold text-emerald-800">{g.titleUr}</p>}
              {showEn && <p className="mt-1.5 text-sm text-stone-600">{g.explanationEn}</p>}
              {showUr && <p className="font-ur mt-1 text-sm text-stone-600">{g.explanationUr}</p>}

              {g.tableHeaders && g.rows && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[340px] border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-stone-200 bg-stone-50">
                        {g.tableHeaders.map((h, i) => (
                          <th key={i} className="px-3 py-2 text-left text-xs font-semibold text-stone-700">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {g.rows.map((r, ri) => (
                        <tr key={ri} className="border-b border-stone-100 last:border-0">
                          {r.cells.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-3 py-2 text-stone-800 ${
                                /[\u0600-\u06FF]/.test(cell) ? 'font-fa text-base' : 'text-xs sm:text-sm'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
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
                      <p className="font-fa text-base font-medium text-stone-900">{b.fa}</p>
                      {showEn && <p className="mt-1 text-xs text-stone-600">{b.en}</p>}
                      {showUr && <p className="font-ur-tight mt-0.5 text-xs text-stone-700">{b.ur}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Spoken vs Written */}
          {activeLesson.spokenVsWritten && activeLesson.spokenVsWritten.length > 0 && (
            <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-4 sm:p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-900">
                <MessageSquare className="h-4 w-4" />
                Spoken vs. Written Persian (گفتاری / نوشتاری)
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[320px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-sky-200 text-xs text-sky-900">
                      <th className="px-2 py-2 text-right">گفتاری (Spoken)</th>
                      <th className="px-2 py-2 text-right">نوشتاری (Written)</th>
                      <th className="px-2 py-2 text-left">Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeLesson.spokenVsWritten.map((s, si) => (
                      <tr key={si} className="border-b border-sky-100 last:border-0">
                        <td className="font-fa px-2 py-2 text-base text-stone-900">{s.spoken}</td>
                        <td className="font-fa px-2 py-2 text-base text-stone-900">{s.written}</td>
                        <td className="px-2 py-2 text-xs text-stone-700">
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
                  <li key={i}>{kp}</li>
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

      {/* Fullscreen Image Zoom Modal */}
      {zoomSrc && (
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
        </div>
      )}
    </div>
  )
}
