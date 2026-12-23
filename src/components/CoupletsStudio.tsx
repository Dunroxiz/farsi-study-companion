import { useMemo, useState } from 'react'
import { Eye, EyeOff, HelpCircle, BookOpen, RefreshCw, Search } from 'lucide-react'
import coupletsData from '../data/couplets.json'
import { normalizeSearchText } from '../utils/text'
import type { CoupletPage, LangMode } from '../types'

interface Props {
  lang: LangMode
}

const PAGES = coupletsData as CoupletPage[]

export function CoupletsStudio({ lang }: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const [pageIdx, setPageIdx] = useState(0)
  const [mode, setMode] = useState<'study' | 'quiz'>('study')
  const [searchQuery, setSearchQuery] = useState('')
  const [hideTranslation, setHideTranslation] = useState(false)
  const [selectedWordKey, setSelectedWordKey] = useState<string | null>(null)
  const [revealedCouplets, setRevealedCouplets] = useState<Record<string, boolean>>({})
  const [quizSeed, setQuizSeed] = useState(0)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)

  const page = PAGES[pageIdx]
  const normalizedQuery = normalizeSearchText(searchQuery)
  const isSearching = normalizedQuery.length > 0

  const displayCouplets = useMemo(() => {
    if (!normalizedQuery) {
      return page.couplets.map((c) => ({
        couplet: c,
        pageLabel: page.shortLabel || `Poem ${page.pageNum}`,
      }))
    }
    const matches: { couplet: (typeof PAGES)[number]['couplets'][number]; pageLabel: string }[] = []
    for (const p of PAGES) {
      const pLabel = p.shortLabel || `Poem ${p.pageNum}`
      for (const c of p.couplets) {
        const hit =
          c.lines.some((line) => normalizeSearchText(line).includes(normalizedQuery)) ||
          normalizeSearchText(c.idiomaticEn).includes(normalizedQuery) ||
          normalizeSearchText(c.idiomaticUr).includes(normalizedQuery) ||
          c.words.some(
            (w) =>
              normalizeSearchText(w.fa).includes(normalizedQuery) ||
              normalizeSearchText(w.en).includes(normalizedQuery) ||
              normalizeSearchText(w.ur).includes(normalizedQuery)
          ) ||
          normalizeSearchText(p.titleEn).includes(normalizedQuery) ||
          normalizeSearchText(p.titleUr).includes(normalizedQuery) ||
          normalizeSearchText(pLabel).includes(normalizedQuery) ||
          `couplet ${c.num}`.includes(normalizedQuery)
        if (hit) matches.push({ couplet: c, pageLabel: pLabel })
      }
    }
    return matches
  }, [page, normalizedQuery])

  const allWords = useMemo(() => {
    return page.couplets.flatMap((c) =>
      c.words.map((w) => ({
        ...w,
        coupletNum: c.num,
      }))
    )
  }, [page])

  const quizQuestions = useMemo(() => {
    const pool = [...allWords]
    // deterministic-ish shuffle keyed by quizSeed
    const rng = (i: number) => Math.sin(i + 1 + quizSeed * 13.37) * 10000
    pool.sort((a, b) => (rng(a.fa.length + a.coupletNum) % 1) - (rng(b.fa.length + b.coupletNum) % 1))
    const selected = pool.slice(0, Math.min(10, pool.length))
    return selected.map((item, idx) => {
      const distractors = allWords
        .filter((w) => w.fa !== item.fa && w.en !== item.en)
        .sort((a, b) => ((rng(a.en.length + idx * 7) % 1) - (rng(b.en.length + idx * 11) % 1)))
        .slice(0, 3)
      const options = [...distractors, item].sort((a, b) => a.en.localeCompare(b.en))
      return { item, options }
    })
  }, [allWords, quizSeed])

  const currentQ = quizQuestions[quizIndex]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-stone-900">Persian Couplets Studio</h2>
          {showUr && <p className="font-ur-tight text-sm text-stone-600">نصاب کے اشعار — لفظ بہ لفظ ترجمہ اور مشق</p>}
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1">
          <button
            onClick={() => setMode('study')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'study' ? 'bg-emerald-800 text-white' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" /> Study
          </button>
          <button
            onClick={() => {
              setMode('quiz')
              setQuizIndex(0)
              setQuizScore(0)
              setPicked(null)
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'quiz' ? 'bg-amber-600 text-white' : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" /> Word Quiz
          </button>
        </div>
      </div>

      {/* Poem Tabs */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {PAGES.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => {
              setPageIdx(idx)
              setSearchQuery('')
              setSelectedWordKey(null)
              setRevealedCouplets({})
              setQuizIndex(0)
              setQuizScore(0)
              setPicked(null)
            }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              idx === pageIdx
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'border border-stone-200 bg-white text-stone-700 hover:border-emerald-300'
            }`}
          >
            {p.shortLabel || `Poem ${p.pageNum}`} ({p.couplets.length})
          </button>
        ))}
      </div>

      {/* Page Heading & Search */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            {showEn && (
              <h3 className="text-base font-bold text-stone-900">
                {isSearching
                  ? `Search Results (${displayCouplets.length})`
                  : page.titleEn}
              </h3>
            )}
            {showUr && !isSearching && (
              <p className="font-ur-tight text-sm font-semibold text-amber-900">{page.titleUr}</p>
            )}
            {isSearching && (
              <p className="text-xs text-amber-900">
                Showing matching couplets across all poems for “{searchQuery.trim()}”
              </p>
            )}
          </div>
          {mode === 'study' && (
            <button
              onClick={() => {
                setHideTranslation((v) => !v)
                setSelectedWordKey(null)
                setRevealedCouplets({})
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              {hideTranslation ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {hideTranslation ? 'Show Meanings' : 'Self-Test (Hide)'}
            </button>
          )}
        </div>

        {mode === 'study' && (
          <div className="relative mt-3">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Farsi verses, words, English or Urdu meanings..."
              aria-label="Search couplets"
              className="w-full rounded-xl border border-amber-300/80 bg-white py-2 pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none"
            />
          </div>
        )}
      </div>

      {mode === 'study' ? (
        <div className="space-y-4">
          {displayCouplets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
              No couplets matched “{searchQuery.trim()}”.
            </div>
          ) : (
          displayCouplets.map(({ couplet: c, pageLabel }) => (
            <div key={c.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
                    Couplet {c.num}
                  </span>
                  {isSearching && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                      {pageLabel}
                    </span>
                  )}
                </div>
                {hideTranslation && (
                  <span className="text-[11px] text-stone-400">Tap any word chip for meaning</span>
                )}
              </div>

              {/* Verses */}
              <div className="space-y-1.5 rounded-xl bg-stone-50 p-4 text-center">
                {c.lines.map((line, li) => (
                  <p key={li} className="font-fa text-xl font-semibold leading-relaxed text-stone-900 sm:text-2xl">
                    {line}
                  </p>
                ))}
              </div>

              {/* Word-by-word chips (interactive only in Self-Test mode) */}
              <div className="mt-3 flex flex-wrap gap-2" dir="rtl">
                {c.words.map((w, wi) => {
                  const key = `${c.id}-${wi}`
                  const isOpen = selectedWordKey === key || !hideTranslation
                  const content = (
                    <>
                      <div className="font-fa text-sm font-bold text-stone-900">{w.fa}</div>
                      {isOpen ? (
                        <div className="mt-1 space-y-0.5" dir="ltr">
                          {showEn && <div className="text-[11px] text-stone-600">{w.en}</div>}
                          {showUr && <div className="font-ur-tight text-xs text-emerald-900">{w.ur}</div>}
                        </div>
                      ) : (
                        <div className="mt-1 text-[10px] text-stone-400" dir="ltr">Tap to reveal</div>
                      )}
                    </>
                  )
                  return hideTranslation ? (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedWordKey(selectedWordKey === key ? null : key)}
                      className={`rounded-xl border px-3 py-2 text-right transition ${
                        selectedWordKey === key
                          ? 'border-emerald-500 bg-emerald-50 shadow-xs'
                          : 'border-stone-200 bg-white hover:border-emerald-300'
                      }`}
                    >
                      {content}
                    </button>
                  ) : (
                    <div
                      key={key}
                      className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-right"
                    >
                      {content}
                    </div>
                  )
                })}
              </div>

              {/* Idiomatic Meaning */}
              {hideTranslation && (
                <div className="mt-4 border-t border-stone-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedCouplets((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    {revealedCouplets[c.id] ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                    {revealedCouplets[c.id] ? 'Hide Meaning' : 'Show Meaning'}
                  </button>
                </div>
              )}

              {(!hideTranslation || revealedCouplets[c.id]) && (
                <div className={`animate-fade-in space-y-2 ${hideTranslation ? 'mt-3' : 'mt-4 border-t border-stone-100 pt-3'}`}>
                  {showEn && (
                    <p className="text-sm text-stone-700">
                      <span className="font-semibold text-emerald-900">Meaning: </span>
                      {c.idiomaticEn}
                    </p>
                  )}
                  {showUr && (
                    <p className="font-ur text-sm text-stone-800">
                      <span className="font-semibold text-emerald-900">بامحاورہ مفہوم: </span>
                      {c.idiomaticUr}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
          {quizIndex >= quizQuestions.length ? (
            <div className="py-8 text-center">
              <p className="text-sm font-semibold text-emerald-700">{page.shortLabel || `Poem ${page.pageNum}`} Quiz Complete!</p>
              <p className="mt-2 text-3xl font-bold text-stone-900">
                {quizScore} / {quizQuestions.length}
              </p>
              <button
                onClick={() => {
                  setQuizSeed((s) => s + 1)
                  setQuizIndex(0)
                  setQuizScore(0)
                  setPicked(null)
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <RefreshCw className="h-4 w-4" /> Try New Quiz
              </button>
            </div>
          ) : currentQ ? (
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>
                  Question {quizIndex + 1} of {quizQuestions.length} · Couplet {currentQ.item.coupletNum}
                </span>
                <span className="font-semibold text-emerald-800">Score: {quizScore}</span>
              </div>

              <div className="my-5 rounded-2xl bg-stone-50 p-6 text-center">
                <p className="text-xs font-medium text-stone-500">What is the meaning of:</p>
                <p className="font-fa mt-2 text-3xl font-bold text-stone-900">{currentQ.item.fa}</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentQ.options.map((opt, oi) => {
                  const isCorrect = opt.fa === currentQ.item.fa
                  const isChosen = picked === opt.fa
                  let cls = 'border-stone-200 bg-white hover:border-emerald-400'
                  if (picked) {
                    if (isCorrect) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950'
                    else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-900'
                    else cls = 'border-stone-100 bg-stone-50 opacity-60'
                  }
                  return (
                    <button
                      key={oi}
                      disabled={!!picked}
                      onClick={() => {
                        setPicked(opt.fa)
                        if (isCorrect) setQuizScore((s) => s + 1)
                      }}
                      className={`rounded-xl border p-3.5 text-left transition ${cls}`}
                    >
                      {showEn && <p className="text-sm font-medium text-stone-900">{opt.en}</p>}
                      {showUr && <p className="font-ur-tight text-sm text-stone-700">{opt.ur}</p>}
                    </button>
                  )
                })}
              </div>

              {picked && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => {
                      setQuizIndex((i) => i + 1)
                      setPicked(null)
                    }}
                    className="rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    {quizIndex + 1 === quizQuestions.length ? 'Finish Quiz' : 'Next Word →'}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
