import { useLayoutEffect, useMemo, useRef } from 'react'

interface UnscrambleBoardProps {
  /** All words in the prompt (in scrambled bank order). */
  words: string[]
  /** Currently selected words in the answer box (in chosen order). */
  built: string[]
  /** Called with the updated `built` array when a word is added, undone, or cleared. */
  onChange: (nextBuilt: string[]) => void
  /** Visual density matching the surrounding view. */
  variant?: 'compact' | 'default' | 'large'
  /** Empty-state placeholder text inside the sentence box. */
  placeholder?: string
  /** Show an inline Clear button in the word bank when at least one word is placed. */
  showClear?: boolean
  /** Optional reset key (e.g. current sentence id) to skip animation when changing sentences. */
  resetKey?: string | number
}

interface Snapshot {
  rects: Map<number, DOMRect>
  movedSlot: number | null
}

function assignSlots(words: string[], built: string[]) {
  const used = new Set<number>()
  const builtSlots: number[] = []

  for (const w of built) {
    const idx = words.findIndex((candidate, i) => !used.has(i) && candidate === w)
    if (idx !== -1) {
      used.add(idx)
      builtSlots.push(idx)
    }
  }

  const remainingSlots: number[] = []
  for (let i = 0; i < words.length; i++) {
    if (!used.has(i)) remainingSlots.push(i)
  }

  return { builtSlots, remainingSlots }
}

const FLY_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

export function UnscrambleBoard({
  words,
  built,
  onChange,
  variant = 'default',
  placeholder = 'Tap word chips below...',
  showClear = false,
  resetKey,
}: UnscrambleBoardProps) {
  const chipRefs = useRef<Map<number, HTMLButtonElement>>(new Map())
  const snapshotRef = useRef<Snapshot | null>(null)
  const prevResetKeyRef = useRef(resetKey)
  const activeAnimsRef = useRef<Map<number, Animation>>(new Map())

  const { builtSlots, remainingSlots } = useMemo(
    () => assignSlots(words, built),
    [words, built]
  )

  // Clear pending snapshot when switching to a different sentence
  useLayoutEffect(() => {
    if (prevResetKeyRef.current !== resetKey) {
      prevResetKeyRef.current = resetKey
      snapshotRef.current = null
      activeAnimsRef.current.forEach((anim) => anim.cancel())
      activeAnimsRef.current.clear()
    }
  }, [resetKey])

  // Run FLIP animations after DOM updates when a word moves between box and bank
  useLayoutEffect(() => {
    const snap = snapshotRef.current
    if (!snap) return
    snapshotRef.current = null

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    chipRefs.current.forEach((el, slot) => {
      const first = snap.rects.get(slot)
      if (!first) return

      const last = el.getBoundingClientRect()
      const dx = first.left - last.left
      const dy = first.top - last.top
      const isMoved = slot === snap.movedSlot

      if (!isMoved && Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return

      // Cancel any in-flight animation on this chip before starting the new one
      activeAnimsRef.current.get(slot)?.cancel()

      if (isMoved) {
        const prevZ = el.style.zIndex
        const prevPos = el.style.position
        el.style.position = 'relative'
        el.style.zIndex = '40'

        const anim = el.animate(
          [
            {
              transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.95)`,
              boxShadow: '0 10px 24px -6px rgba(0, 0, 0, 0.25)',
            },
            {
              transform: `translate3d(${dx * 0.25}px, ${dy * 0.25}px, 0) scale(1.06)`,
              boxShadow: '0 12px 26px -6px rgba(0, 0, 0, 0.22)',
              offset: 0.65,
            },
            {
              transform: 'translate3d(0, 0, 0) scale(1)',
              boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
            },
          ],
          {
            duration: 320,
            easing: FLY_EASING,
          }
        )

        activeAnimsRef.current.set(slot, anim)
        anim.onfinish = () => {
          el.style.zIndex = prevZ
          el.style.position = prevPos
          if (activeAnimsRef.current.get(slot) === anim) {
            activeAnimsRef.current.delete(slot)
          }
        }
        anim.oncancel = () => {
          el.style.zIndex = prevZ
          el.style.position = prevPos
        }
      } else {
        const anim = el.animate(
          [
            { transform: `translate3d(${dx}px, ${dy}px, 0)` },
            { transform: 'translate3d(0, 0, 0)' },
          ],
          {
            duration: 240,
            easing: FLY_EASING,
          }
        )
        activeAnimsRef.current.set(slot, anim)
        anim.onfinish = () => {
          if (activeAnimsRef.current.get(slot) === anim) {
            activeAnimsRef.current.delete(slot)
          }
        }
      }
    })
  }, [builtSlots, remainingSlots])

  const captureSnapshot = (movedSlot: number | null) => {
    const rects = new Map<number, DOMRect>()
    chipRefs.current.forEach((el, slot) => {
      rects.set(slot, el.getBoundingClientRect())
    })
    snapshotRef.current = { rects, movedSlot }
  }

  const handlePlaceWord = (slot: number) => {
    captureSnapshot(slot)
    onChange([...builtSlots.map((s) => words[s]), words[slot]])
  }

  const handleUndoWord = (builtIndex: number) => {
    const slot = builtSlots[builtIndex]
    captureSnapshot(slot)
    onChange(builtSlots.filter((_, i) => i !== builtIndex).map((s) => words[s]))
  }

  const handleClear = () => {
    captureSnapshot(null)
    onChange([])
  }

  const setChipRef = (slot: number) => (el: HTMLButtonElement | null) => {
    if (el) chipRefs.current.set(slot, el)
    else chipRefs.current.delete(slot)
  }

  const styles =
    variant === 'large'
      ? {
          box: 'mt-4 flex min-h-[68px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 p-3',
          bank: 'mt-4 flex flex-wrap gap-2',
          builtChip:
            'font-fa rounded-xl bg-emerald-800 px-3 py-1.5 text-base font-semibold text-white transition-colors hover:bg-emerald-700',
          bankChip:
            'font-fa rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-base font-semibold text-stone-800 transition-colors hover:border-emerald-500',
          clearBtn:
            'rounded-xl border border-stone-200 px-3 py-2 text-xs text-stone-500 hover:bg-stone-100',
        }
      : variant === 'compact'
        ? {
            box: 'mt-2 flex min-h-[48px] flex-wrap items-center gap-1.5 rounded-xl border-2 border-dashed border-stone-300 bg-white p-2',
            bank: 'mt-2 flex flex-wrap gap-1.5',
            builtChip:
              'font-fa rounded-lg bg-emerald-800 px-2.5 py-1 text-sm font-semibold text-white transition-colors hover:bg-emerald-700',
            bankChip:
              'font-fa rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-sm font-medium text-stone-800 transition-colors hover:border-emerald-500',
            clearBtn: 'rounded-lg border border-stone-200 px-2 py-1 text-xs text-stone-500',
          }
        : {
            box: 'mt-2.5 flex min-h-[54px] flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 p-2.5',
            bank: 'mt-2.5 flex flex-wrap gap-2',
            builtChip:
              'font-fa rounded-lg bg-emerald-800 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700',
            bankChip:
              'font-fa rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-stone-800 transition-colors hover:border-emerald-500',
            clearBtn:
              'rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs text-stone-500 hover:bg-stone-100',
          }

  return (
    <div>
      <div dir="rtl" className={styles.box}>
        {builtSlots.length === 0 ? (
          <span className="text-xs text-stone-400" dir="ltr">
            {placeholder}
          </span>
        ) : (
          builtSlots.map((slot, bi) => (
            <button
              key={slot}
              ref={setChipRef(slot)}
              type="button"
              onClick={() => handleUndoWord(bi)}
              className={styles.builtChip}
            >
              {words[slot]}
            </button>
          ))
        )}
      </div>

      <div dir="rtl" className={styles.bank}>
        {remainingSlots.map((slot) => (
          <button
            key={slot}
            ref={setChipRef(slot)}
            type="button"
            onClick={() => handlePlaceWord(slot)}
            className={styles.bankChip}
          >
            {words[slot]}
          </button>
        ))}
        {showClear && builtSlots.length > 0 && (
          <button type="button" onClick={handleClear} className={styles.clearBtn} dir="ltr">
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
