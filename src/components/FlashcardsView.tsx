import { useMemo, useState } from 'react'
import { Shuffle, Check, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'
import { ALL_VOCAB, LESSONS } from '../data/lessons'
import coupletsData from '../data/couplets.json'
import type { CoupletPage, LangMode, ProgressState } from '../types'

interface Props {
  lang: LangMode
  progress: ProgressState
  initialDeck?: string
  onMarkCard: (cardId: string, status: 'known' | 'review') => void
}

const COUPLET_CARDS = (coupletsData as CoupletPage[]).flatMap((p) =>
  p.couplets.flatMap((c) =>
    c.words.map((w, wi) => ({
      id: `cp-${c.id}-${wi}`,
      fa: w.fa,
      en: w.en,
      ur: w.ur,
      lessonId: 'couplets',
      category: p.shortLabel || `Poem ${p.pageNum}`,
    }))
  )
)

export function FlashcardsView({ lang, progress, initialDeck, onMarkCard }: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const [deck, setDeck] = useState<string>(initialDeck || 'all')
  const [shuffleSeed, setShuffleSeed] = useState(0)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const pool = useMemo(() => {
    const combined = [...ALL_VOCAB, ...COUPLET_CARDS]
    let list = ALL_VOCAB
    if (deck === 'all') list = ALL_VOCAB
    else if (deck === 'couplets') list = COUPLET_CARDS
    else if (deck === 'review') list = combined.filter((c) => progress.reviewCards.includes(c.id))
    else list = ALL_VOCAB.filter((c) => c.lessonId === deck)

    if (shuffleSeed > 0) {
      const copy = [...list]
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.abs(Math.sin(i + shuffleSeed * 31.7) * 10000) % (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
      }
      return copy
    }
    return list
  }, [deck, shuffleSeed, progress.reviewCards])

  const safeIdx = pool.length ? index % pool.length : 0
  const card = pool[safeIdx]

  const isKnown = card ? progress.knownCards.includes(card.id) : false
  const isReview = card ? progress.reviewCards.includes(card.id) : false

  const go = (delta: number) => {
    setFlipped(false)
    setIndex((prev) => (prev + delta + pool.length) % pool.length)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-stone-900">Smart Flashcards</h2>
          {showUr && <p className="font-ur-tight text-sm text-stone-600">ذخیرۂ الفاظ کے فلیش کارڈز</p>}
        </div>
        <button
          onClick={() => {
            setShuffleSeed((s) => s + 1)
            setIndex(0)
            setFlipped(false)
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
        >
          <Shuffle className="h-3.5 w-3.5" /> Shuffle
        </button>
      </div>

      {/* Deck Picker */}
      <div className="flex flex-wrap gap-2">
        <select
          value={deck}
          onChange={(e) => {
            setDeck(e.target.value)
            setIndex(0)
            setFlipped(false)
          }}
          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-medium text-stone-800 shadow-xs focus:border-emerald-600 focus:outline-none sm:w-auto sm:min-w-[280px]"
        >
          <option value="all">All Textbook Vocab ({ALL_VOCAB.length})</option>
          <option value="couplets">All Couplet Words ({COUPLET_CARDS.length})</option>
          <option value="review">Review Pile ({progress.reviewCards.length})</option>
          <optgroup label="By Lesson">
            {LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.lessonNumber}: {l.titleFa} ({l.vocab.length})
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      {pool.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-stone-800">No cards in this deck yet!</p>
          <p className="mt-1 text-sm text-stone-500">
            Mark cards as &ldquo;Review Again&rdquo; while studying to build your review pile.
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-xl space-y-4">
          <div className="flex items-center justify-between text-xs font-medium text-stone-500">
            <span>
              Card {safeIdx + 1} of {pool.length}
            </span>
            <span className="truncate pl-3">{card.category}</span>
          </div>

          {/* 3D Flip Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
            className="card-perspective cursor-pointer select-none"
          >
            <div className={`card-inner relative h-64 w-full sm:h-72 ${flipped ? 'is-flipped' : ''}`}>
              {/* Front */}
              <div className="card-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white p-6 text-center shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                  Persian · Tap to Flip
                </span>
                <p className="font-fa mt-4 text-3xl font-bold text-stone-900 sm:text-4xl">
                  {card.fa}
                </p>
                {isKnown && (
                  <span className="mt-4 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                    Known ✓
                  </span>
                )}
                {isReview && !isKnown && (
                  <span className="mt-4 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                    In Review Pile
                  </span>
                )}
              </div>

              {/* Back */}
              <div className="card-face card-back absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-900 p-6 text-center text-white shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200">
                  Meaning
                </span>
                {showEn && (
                  <p className="mt-3 text-xl font-bold sm:text-2xl">{card.en}</p>
                )}
                {showUr && (
                  <p className="font-ur mt-3 text-xl text-amber-200 sm:text-2xl">{card.ur}</p>
                )}
                <p className="font-fa mt-4 text-sm text-emerald-200/80">{card.fa}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                onMarkCard(card.id, 'review')
                go(1)
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 py-3 text-sm font-semibold text-amber-900 transition hover:bg-amber-100 active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" /> Review Again
            </button>
            <button
              onClick={() => {
                onMarkCard(card.id, 'known')
                go(1)
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.98]"
            >
              <Check className="h-4 w-4" /> Got It
            </button>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button
              onClick={() => go(-1)}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-200/60"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            <button
              onClick={() => go(1)}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-200/60"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
