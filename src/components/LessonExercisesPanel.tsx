import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, XCircle, Trash2, Eye, EyeOff } from 'lucide-react'
import { CORE_VERBS } from '../data/verbsAndDrills'
import { UnscrambleBoard } from './UnscrambleBoard'
import type { LangMode, LessonExerciseGroup } from '../types'

const URDU_SPECIFIC_RE = /[ےںہھٹڈڑ۔ؤۓ]/
const ARABIC_SCRIPT_RE = /[\u0600-\u06FF]/
const LATIN_RE = /[A-Za-z]/
const FA_RUN_RE = /([\u0600-\u06FF\u200C]+(?:[\s،؛؟≠]+[\u0600-\u06FF\u200C]+)*)/g

function renderWrittenPrompt(id: string, prompt: string) {
  if (URDU_SPECIFIC_RE.test(prompt)) {
    return (
      <p className="font-ur text-base font-semibold text-stone-900">
        {id}. {prompt}
      </p>
    )
  }
  if (ARABIC_SCRIPT_RE.test(prompt) && !LATIN_RE.test(prompt)) {
    return (
      <p className="font-fa text-base font-semibold text-stone-900">
        {id}. {prompt}
      </p>
    )
  }
  if (ARABIC_SCRIPT_RE.test(prompt)) {
    const parts = prompt.split(FA_RUN_RE)
    return (
      <p className="text-sm font-semibold text-stone-900">
        {id}.{' '}
        {parts.map((part, i) =>
          i % 2 === 1 ? (
            <span key={i} className="font-fa text-[1.04em] font-semibold">
              {part}
            </span>
          ) : (
            part
          )
        )}
      </p>
    )
  }
  return (
    <p className="text-sm font-semibold text-stone-900">
      {id}. {prompt}
    </p>
  )
}

interface Props {
  lessonId: string
  groups: LessonExerciseGroup[]
  lang: LangMode
  onZoomImage: (img: { src: string; title: string }) => void
}

interface LessonSaved {
  mcq: Record<string, string>
  unscramble: Record<string, string[]>
  written: Record<string, string>
  conjugate: Record<string, string>
}

const STORAGE_KEY = 'farsi-lesson-exercises-v1'

const normalizeFa = (s: string) =>
  s
    .trim()
    .replace(/\u200c/g, '')
    .replace(/\s+/g, '')
    .replace(/آ/g, 'ا')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')

function loadAll(): Record<string, LessonSaved> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function getGroupRevealKeys(g: LessonExerciseGroup): string[] {
  if (g.kind === 'mcq' && g.mcqItems) {
    return g.mcqItems.map((it) => `${g.id}-${it.id}`)
  }
  if (g.kind === 'unscramble' && g.unscrambleItems) {
    return g.unscrambleItems.map((it) => `${g.id}-${it.id}`)
  }
  if (g.kind === 'written' && g.writtenItems) {
    return g.writtenItems.map((it) => `${g.id}-${it.id}`)
  }
  if (g.kind === 'conjugate' && g.conjugateInfinitives) {
    return g.conjugateInfinitives
      .map((inf) => CORE_VERBS.find((x) => x.infinitive === inf))
      .filter((v): v is NonNullable<typeof v> => !!v)
      .map((v) => `${g.id}-${v.id}`)
  }
  return []
}

export function LessonExercisesPanel({ lessonId, groups, lang, onZoomImage }: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const [store, setStore] = useState<Record<string, LessonSaved>>(() => loadAll())
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
      // ignore quota
    }
  }, [store])

  const saved: LessonSaved = store[lessonId] || { mcq: {}, unscramble: {}, written: {}, conjugate: {} }

  const updateLesson = (updater: (prev: LessonSaved) => LessonSaved) => {
    setStore((all) => ({
      ...all,
      [lessonId]: updater(all[lessonId] || { mcq: {}, unscramble: {}, written: {}, conjugate: {} }),
    }))
  }

  const stats = useMemo(() => {
    let correct = 0
    let answered = 0
    let total = 0
    for (const g of groups) {
      if (g.mcqItems) {
        for (const it of g.mcqItems) {
          total++
          const k = `${g.id}-${it.id}`
          if (saved.mcq[k]) {
            answered++
            if (saved.mcq[k] === it.answer) correct++
          }
        }
      }
      if (g.unscrambleItems) {
        for (const it of g.unscrambleItems) {
          total++
          const k = `${g.id}-${it.id}`
          const b = saved.unscramble[k] || []
          if (b.length > 0) answered++
          if (b.join(' ') === it.answer) correct++
        }
      }
    }
    return { correct, answered, total }
  }, [groups, saved])

  const allRevealKeys = useMemo(() => groups.flatMap(getGroupRevealKeys), [groups])
  const allLessonShown = allRevealKeys.length > 0 && allRevealKeys.every((k) => !!revealed[k])

  const setKeysRevealed = (keys: string[], show: boolean) => {
    setRevealed((prev) => {
      const next = { ...prev }
      for (const k of keys) next[k] = show
      return next
    })
  }

  const resetLesson = () => {
    if (window.confirm('Clear all saved exercise answers for this lesson?')) {
      setStore((all) => {
        const next = { ...all }
        delete next[lessonId]
        return next
      })
      setRevealed({})
    }
  }

  return (
    <div className="space-y-4">
      {/* Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
        <div>
          <p className="text-xs font-bold text-emerald-900">
            Auto-saved to your browser ·{' '}
            {stats.total > 0
              ? `Score: ${stats.correct}/${stats.total} (${stats.answered} answered)`
              : 'Written practice ready'}
          </p>
          <p className="text-[11px] text-emerald-800/80">
            Every choice and typed answer stays saved after refresh or deploy.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {allRevealKeys.length > 0 && (
            <button
              type="button"
              onClick={() => setKeysRevealed(allRevealKeys, !allLessonShown)}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100/70"
            >
              {allLessonShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {allLessonShown ? 'Hide All Answers' : 'Show All Answers'}
            </button>
          )}
          <button
            type="button"
            onClick={resetLesson}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Reset Lesson
          </button>
        </div>
      </div>

      {groups.map((g) => {
        const groupKeys = getGroupRevealKeys(g)
        const allGroupShown = groupKeys.length > 0 && groupKeys.every((k) => !!revealed[k])
        return (
        <section key={g.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-fa rounded-lg bg-emerald-900 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                {g.letter}
              </span>
              <h4 className="text-base font-bold text-stone-900">{g.titleEn}</h4>
              {showUr && <span className="font-ur-tight text-xs text-emerald-800">{g.titleUr}</span>}
            </div>
            {groupKeys.length > 0 && (
              <button
                type="button"
                onClick={() => setKeysRevealed(groupKeys, !allGroupShown)}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50"
              >
                {allGroupShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {allGroupShown ? 'Hide Answers' : 'Show Answers'}
              </button>
            )}
          </div>

          {/* Optional Reference Image */}
          {g.image && (
            <div className="mb-4">
              <button
                type="button"
                onClick={() => onZoomImage({ src: g.image!, title: g.titleEn })}
                className="relative block w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-50"
              >
                <img src={g.image} alt={g.titleEn} loading="lazy" className="mx-auto max-h-80 w-full object-contain" />
                <span className="absolute bottom-2 right-2 rounded-lg bg-stone-900/75 px-2 py-1 text-[10px] font-semibold text-white">
                  Tap to zoom
                </span>
              </button>
              {showEn && g.imageCaptionEn && (
                <p className="mt-1.5 text-xs text-stone-500">{g.imageCaptionEn}</p>
              )}
            </div>
          )}

          {/* Optional Reference Table (e.g. Lesson 5 Khordad schedule) */}
          {g.referenceTable && (
            <div className="mb-4 overflow-x-auto rounded-xl border border-amber-200 bg-amber-50/40">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-amber-200 bg-amber-50">
                    {g.referenceTable.headers.map((h, i) => (
                      <th key={i} className="font-fa px-3 py-2 text-right text-xs font-bold text-amber-950">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.referenceTable.rows.map((r, ri) => (
                    <tr key={ri} className="border-b border-amber-100 last:border-0">
                      {r.map((cell, ci) => (
                        <td key={ci} className="font-fa px-3 py-1.5 text-right text-sm text-stone-800">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* MCQs */}
          {g.kind === 'mcq' && g.mcqItems && (
            <div className="space-y-3">
              {g.mcqItems.map((it) => {
                const k = `${g.id}-${it.id}`
                const picked = saved.mcq[k]
                const showFb = !!picked || !!revealed[k]
                return (
                  <div key={k} className="rounded-xl border border-stone-100 bg-stone-50/60 p-3">
                    <p className="font-fa text-base font-semibold text-stone-900">
                      {it.id}. {it.prompt}
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2" dir="rtl">
                      {it.options.map((opt) => {
                        const isPicked = picked === opt
                        const isRight = opt === it.answer
                        let cls = 'border-stone-200 bg-white hover:border-emerald-400'
                        if (showFb) {
                          if (isRight) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
                          else if (isPicked) cls = 'border-rose-500 bg-rose-50 text-rose-900'
                          else cls = 'border-stone-100 bg-stone-50 text-stone-400 opacity-70'
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => updateLesson((prev) => ({ ...prev, mcq: { ...prev.mcq, [k]: opt } }))}
                            className={`font-fa flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-right text-sm transition ${cls}`}
                          >
                            <span>{opt}</span>
                            {showFb && isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                            {showFb && isPicked && !isRight && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                          </button>
                        )
                      })}
                    </div>
                    {showFb && (
                      <div className="mt-2 text-xs text-stone-600">
                        {showEn && <div>{it.en}</div>}
                        {showUr && <div className="font-ur-tight text-stone-700">{it.ur}</div>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Unscramble */}
          {g.kind === 'unscramble' && g.unscrambleItems && (
            <div className="space-y-3">
              {g.unscrambleItems.map((it) => {
                const k = `${g.id}-${it.id}`
                const built = saved.unscramble[k] || []
                const complete = built.length === it.words.length
                const right = built.join(' ') === it.answer
                const showAnswer = complete || !!revealed[k]
                return (
                  <div key={k} className="rounded-xl border border-stone-100 bg-stone-50/60 p-3">
                    <p className="text-xs font-semibold text-stone-500">Sentence {it.id}</p>
                    <UnscrambleBoard
                      words={it.words}
                      built={built}
                      onChange={(nextBuilt) =>
                        updateLesson((prev) => ({
                          ...prev,
                          unscramble: { ...prev.unscramble, [k]: nextBuilt },
                        }))
                      }
                      variant="compact"
                      placeholder="Tap word chips below..."
                      showClear
                      resetKey={k}
                    />
                    {showAnswer && (
                      <div className={`mt-2 rounded-lg p-2 text-xs ${complete && !right ? 'bg-rose-50 text-rose-900' : 'bg-emerald-50 text-emerald-900'}`}>
                        <strong>{complete ? (right ? 'Correct!' : 'Correct order:') : 'Answer:'}</strong>{' '}
                        <span className="font-fa text-sm font-bold">{it.answer}</span>
                        {showEn && <div>{it.en}</div>}
                        {showUr && <div className="font-ur-tight">{it.ur}</div>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Written */}
          {g.kind === 'written' && g.writtenItems && (
            <div className="space-y-3">
              {g.writtenItems.map((it) => {
                const k = `${g.id}-${it.id}`
                const shown = !!revealed[k]
                return (
                  <div key={k} className="rounded-xl border border-stone-100 bg-stone-50/60 p-3">
                    {renderWrittenPrompt(it.id, it.prompt)}
                    {it.promptSub && <p className="font-fa mt-1 text-sm text-stone-600">{it.promptSub}</p>}
                    <textarea
                      dir={it.rtl ? 'rtl' : 'ltr'}
                      rows={2}
                      value={saved.written[k] || ''}
                      onChange={(e) =>
                        updateLesson((prev) => ({
                          ...prev,
                          written: { ...prev.written, [k]: e.target.value },
                        }))
                      }
                      placeholder={it.placeholder || 'Write your answer here...'}
                      className={`mt-2 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none ${it.rtl ? 'font-fa text-base' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setRevealed((r) => ({ ...r, [k]: !r[k] }))}
                      className="mt-1.5 text-xs font-semibold text-emerald-800 underline underline-offset-2"
                    >
                      {shown ? 'Hide Model Answer' : 'Show Model Answer'}
                    </button>
                    {shown && (
                      <div className="mt-2 rounded-lg bg-emerald-50 p-2.5">
                        <p className="font-fa whitespace-pre-line text-base font-bold text-emerald-950">{it.modelFa}</p>
                        {showEn && it.modelEn && <p className="mt-0.5 text-xs text-stone-700">{it.modelEn}</p>}
                        {showUr && it.modelUr && <p className="font-ur-tight text-xs text-stone-800">{it.modelUr}</p>}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* Typed Verb Conjugations */}
          {g.kind === 'conjugate' && g.conjugateInfinitives && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {g.conjugateInfinitives.map((inf) => {
                const v = CORE_VERBS.find((x) => x.infinitive === inf)
                if (!v) return null
                const fields: { key: keyof typeof v.forms; label: string }[] = [
                  { key: 'man', label: 'من' },
                  { key: 'to', label: 'تو' },
                  { key: 'u', label: 'او' },
                  { key: 'ma', label: 'ما' },
                  { key: 'shoma', label: 'شما' },
                  { key: 'anha', label: 'آن‌ها' },
                ]
                const rk = `${g.id}-${v.id}`
                const checked = !!revealed[rk]
                return (
                  <div key={v.id} className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-fa text-lg font-bold text-stone-900">{v.infinitive}</span>
                      <span className="text-xs text-stone-500">{v.meaningEn} · <span className="font-ur-tight">{v.meaningUr}</span></span>
                    </div>
                    <div className="grid grid-cols-2 gap-2" dir="rtl">
                      {fields.map((f) => {
                        const ck = `${rk}-${f.key}`
                        const val = saved.conjugate[ck] || ''
                        const ok = val.trim().length > 0 && normalizeFa(val) === normalizeFa(v.forms[f.key])
                        return (
                          <div key={ck}>
                            <label className="font-fa block text-[11px] font-semibold text-stone-600">{f.label}</label>
                            <input
                              type="text"
                              dir="rtl"
                              value={val}
                              onChange={(e) =>
                                updateLesson((prev) => ({
                                  ...prev,
                                  conjugate: { ...prev.conjugate, [ck]: e.target.value },
                                }))
                              }
                              className={`font-fa w-full rounded-lg border px-2 py-1 text-sm ${
                                checked && val.trim()
                                  ? ok
                                    ? 'border-emerald-500 bg-emerald-50'
                                    : 'border-rose-400 bg-rose-50'
                                  : 'border-stone-300 bg-white'
                              }`}
                            />
                            {checked && (
                              <p className="font-fa text-[11px] font-bold text-emerald-800">{v.forms[f.key]}</p>
                            )}
                          </div>
                        )
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => setRevealed((r) => ({ ...r, [rk]: !r[rk] }))}
                      className="mt-2 text-xs font-semibold text-emerald-800 underline underline-offset-2"
                    >
                      {checked ? 'Hide Answers' : 'Check Verb'}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </section>
        )
      })}
    </div>
  )
}
