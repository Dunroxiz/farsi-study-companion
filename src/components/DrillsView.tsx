import { useMemo, useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Shuffle } from 'lucide-react'
import {
  CORE_VERBS,
  PRONOUN_LABELS,
  ATTACHED_PRONOUN_DRILLS,
  SINGULAR_PLURAL_DRILLS,
  QUESTION_WORD_DRILLS,
  PREPOSITION_DRILLS,
  UNSCRAMBLE_DRILLS,
} from '../data/verbsAndDrills'
import { CC_EXERCISES } from '../data/exercisesCC'
import { F6_EXERCISES } from '../data/exercisesF6'
import {
  MOCK_PRONOUN_SWITCH,
  MOCK_CORRECTIONS,
  MOCK_SINGULAR_PLURAL,
  MOCK_FILL_VERBS,
} from '../data/mockExam'
import type { LangMode } from '../types'

interface Props {
  lang: LangMode
}

type DrillTab =
  | 'verbs'
  | 'budan'
  | 'dashtan'
  | 'attached'
  | 'prepositions'
  | 'questions'
  | 'time'
  | 'plurals'
  | 'errors'
  | 'unscramble'

interface McqEntry {
  prompt: string
  answer: string
  options: string[]
  en: string
  ur: string
}

interface UnscrambleEntry {
  words: string[]
  answer: string
  en: string
  ur: string
}

const fromMcqGroup = (group: { mcqItems?: { prompt: string; answer: string; options: string[]; en: string; ur: string }[] } | undefined): McqEntry[] =>
  (group?.mcqItems || []).map((m) => ({
    prompt: m.prompt,
    answer: m.answer,
    options: m.options,
    en: m.en,
    ur: m.ur,
  }))

const fromUnscGroup = (group: { unscrambleItems?: { words: string[]; answer: string; en: string; ur: string }[] } | undefined): UnscrambleEntry[] =>
  (group?.unscrambleItems || []).map((u) => ({
    words: u.words,
    answer: u.answer,
    en: u.en,
    ur: u.ur,
  }))

function shuffleList<T>(items: T[], seed: number): T[] {
  if (seed === 0) return items
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.abs(Math.sin(i + seed * 19.73) * 10000) % (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function DrillsView({ lang }: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const [tab, setTab] = useState<DrillTab>('verbs')
  const [shuffleSeed, setShuffleSeed] = useState(0)
  const [score, setScore] = useState({ right: 0, total: 0 })

  const [verbIdx, setVerbIdx] = useState(0)
  const [pronounIdx, setPronounIdx] = useState(0)
  const [verbPick, setVerbPick] = useState<string | null>(null)

  const [mcqIdx, setMcqIdx] = useState(0)
  const [mcqPick, setMcqPick] = useState<string | null>(null)

  const [unscIdx, setUnscIdx] = useState(0)
  const [built, setBuilt] = useState<string[]>([])
  const [unscChecked, setUnscChecked] = useState(false)

  // Expanded question banks combining Mock Exam + all Chaar Choob & Farsi 6 exercises
  const banks = useMemo(() => {
    const budan: McqEntry[] = [
      ...fromMcqGroup(CC_EXERCISES['cc1-l1'][0]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l1'][1]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l2'][0]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l2'][1]),
    ]
    const dashtan: McqEntry[] = [
      ...fromMcqGroup(CC_EXERCISES['cc2-l7'][0]),
      ...fromMcqGroup(CC_EXERCISES['cc2-l7'][1]),
    ]
    const attached: McqEntry[] = [
      ...ATTACHED_PRONOUN_DRILLS.map((x) => ({
        prompt: x.prompt,
        answer: x.answer,
        options: x.options,
        en: x.en,
        ur: x.ur,
      })),
      ...fromMcqGroup(CC_EXERCISES['cc1-l3'][0]),
    ]
    const prepositions: McqEntry[] = [
      ...PREPOSITION_DRILLS.map((x) => ({
        prompt: x.sentence,
        answer: x.answer,
        options: x.options,
        en: x.en,
        ur: x.ur,
      })),
      ...fromMcqGroup(CC_EXERCISES['cc1-l4'][0]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l4'][1]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l4'][3]),
    ]
    const questions: McqEntry[] = [
      ...QUESTION_WORD_DRILLS.map((x) => ({
        prompt: x.sentence,
        answer: x.answer,
        options: x.options,
        en: x.en,
        ur: x.ur,
      })),
      ...fromMcqGroup(CC_EXERCISES['cc1-l6'][0]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l6'][1]),
    ]
    const time: McqEntry[] = [
      ...fromMcqGroup(CC_EXERCISES['cc1-l5'][0]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l5'][1]),
      ...fromMcqGroup(CC_EXERCISES['cc1-l5'][3]),
    ]
    const plurals: McqEntry[] = [
      ...MOCK_SINGULAR_PLURAL.map((x) => ({
        prompt: `${x.prompt} (${x.direction === 'to-pl' ? 'جمع؟' : 'مفرد؟'})`,
        answer: x.answer,
        options: x.options,
        en: x.en,
        ur: x.ur,
      })),
      ...fromMcqGroup(F6_EXERCISES['f6-l13'][1]),
    ]
    const errors: McqEntry[] = [
      ...MOCK_CORRECTIONS.map((c) => ({
        prompt: `اصلاح کنید: ${c.wrong}`,
        answer: c.correct,
        options: c.options,
        en: c.noteEn,
        ur: c.noteUr,
      })),
      ...MOCK_PRONOUN_SWITCH.map((p) => ({
        prompt: `${p.source} → (${p.targetPronoun})`,
        answer: p.answer,
        options: p.options,
        en: p.en,
        ur: p.ur,
      })),
      ...MOCK_FILL_VERBS.map((v) => ({
        prompt: `${v.prompt} (${v.infinitive})`,
        answer: v.answer,
        options: v.options,
        en: v.en,
        ur: v.ur,
      })),
    ]
    const unscramble: UnscrambleEntry[] = [
      ...UNSCRAMBLE_DRILLS,
      ...fromUnscGroup(CC_EXERCISES['cc1-l1'][2]),
      ...fromUnscGroup(CC_EXERCISES['cc1-l2'][2]),
      ...fromUnscGroup(CC_EXERCISES['cc1-l3'][2]),
      ...fromUnscGroup(CC_EXERCISES['cc1-l4'][2]),
      ...fromUnscGroup(CC_EXERCISES['cc1-l5'][2]),
      ...fromUnscGroup(CC_EXERCISES['cc1-l6'][2]),
      ...fromUnscGroup(CC_EXERCISES['cc2-l7'][2]),
    ]

    return { budan, dashtan, attached, prepositions, questions, time, plurals, errors, unscramble }
  }, [])

  const tabs: { id: DrillTab; label: string; fa: string; count: number }[] = [
    { id: 'verbs', label: 'Past Tense', fa: 'ماضی مطلق', count: CORE_VERBS.length },
    { id: 'budan', label: 'To Be', fa: 'بودن', count: banks.budan.length },
    { id: 'dashtan', label: 'To Have', fa: 'داشتن', count: banks.dashtan.length },
    { id: 'attached', label: 'Attached Pronouns', fa: 'ضمیر متصل', count: banks.attached.length },
    { id: 'prepositions', label: 'Prepositions', fa: 'حروف اضافه', count: banks.prepositions.length },
    { id: 'questions', label: 'Questions', fa: 'پرسشی', count: banks.questions.length },
    { id: 'time', label: 'Time & Dates', fa: 'ساعت و تاریخ', count: banks.time.length },
    { id: 'plurals', label: 'Singular / Plural', fa: 'مفرد و جمع', count: banks.plurals.length },
    { id: 'errors', label: 'Fix & Switch', fa: 'تصحیح / صرف', count: banks.errors.length },
    { id: 'unscramble', label: 'Unscramble', fa: 'مرتب کردن', count: banks.unscramble.length },
  ]

  const currentVerb = CORE_VERBS[verbIdx % CORE_VERBS.length]
  const currentPronoun = PRONOUN_LABELS[pronounIdx % PRONOUN_LABELS.length]
  const correctVerbForm = currentVerb.forms[currentPronoun.key]
  const verbOptions = useMemo(() => {
    const vals = Object.values(currentVerb.forms)
    const others = vals.filter((v) => v !== correctVerbForm).slice(0, 3)
    return [correctVerbForm, ...others].sort()
  }, [currentVerb, correctVerbForm])

  const resetSession = () => {
    setMcqIdx(0)
    setMcqPick(null)
    setVerbPick(null)
    setBuilt([])
    setUnscChecked(false)
    setScore({ right: 0, total: 0 })
  }

  const recordAnswer = (isRight: boolean) => {
    setScore((s) => ({ right: s.right + (isRight ? 1 : 0), total: s.total + 1 }))
  }

  const isMcqTab =
    tab === 'budan' ||
    tab === 'dashtan' ||
    tab === 'attached' ||
    tab === 'prepositions' ||
    tab === 'questions' ||
    tab === 'time' ||
    tab === 'plurals' ||
    tab === 'errors'

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-stone-900">Interactive Grammar Drills</h2>
          {showUr && <p className="font-ur-tight text-sm text-stone-600">تمام اسباق اور ماک امتحان سے گرامر کی مشق</p>}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900">
            Score: {score.right}/{score.total}
          </span>
          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1)
              setMcqIdx(0)
              setMcqPick(null)
              setUnscIdx(0)
              setBuilt([])
              setUnscChecked(false)
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <Shuffle className="h-3.5 w-3.5" /> Shuffle
          </button>
        </div>
      </div>

      {/* Tabs with item counts */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setTab(t.id)
              resetSession()
            }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              tab === t.id
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'border border-stone-200 bg-white text-stone-700 hover:border-emerald-300'
            }`}
          >
            {t.label} <span className="font-fa ml-1 opacity-80">({t.fa})</span>{' '}
            <span className="ml-0.5 opacity-70">· {t.count}</span>
          </button>
        ))}
      </div>

      {/* 1. Past Tense Verbs */}
      {tab === 'verbs' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <span>Verb {verbIdx + 1} of {CORE_VERBS.length}</span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">
              Stem: <span className="font-fa">{currentVerb.stem}</span>
            </span>
          </div>

          <div className="my-5 rounded-2xl bg-stone-50 p-5 text-center">
            <p className="font-fa text-3xl font-bold text-stone-900">{currentVerb.infinitive}</p>
            {showEn && <p className="mt-1 text-sm text-stone-600">{currentVerb.meaningEn}</p>}
            {showUr && <p className="font-ur-tight text-sm text-emerald-900">{currentVerb.meaningUr}</p>}
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-stone-500">
              Conjugate for pronoun:
            </p>
            <p className="font-fa mt-1 text-2xl font-bold text-emerald-800">
              {currentPronoun.fa}{' '}
              <span className="font-sans text-sm font-normal text-stone-500">
                ({currentPronoun.en} / {currentPronoun.ur})
              </span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5" dir="rtl">
            {verbOptions.map((opt) => {
              const isCorrect = opt === correctVerbForm
              const isChosen = verbPick === opt
              let cls = 'border-stone-200 bg-white hover:border-emerald-400'
              if (verbPick) {
                if (isCorrect) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900'
                else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-900'
                else cls = 'border-stone-100 bg-stone-50 opacity-50'
              }
              return (
                <button
                  key={opt}
                  disabled={!!verbPick}
                  onClick={() => {
                    setVerbPick(opt)
                    recordAnswer(isCorrect)
                  }}
                  className={`font-fa rounded-xl border py-3.5 text-center text-lg font-bold transition ${cls}`}
                >
                  {opt}
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex flex-wrap justify-between gap-2">
            <button
              onClick={() => {
                setVerbPick(null)
                setPronounIdx((i) => (i + 1) % PRONOUN_LABELS.length)
              }}
              className="rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
            >
              Change Pronoun
            </button>
            <button
              onClick={() => {
                setVerbPick(null)
                setVerbIdx((i) => (i + 1) % CORE_VERBS.length)
                setPronounIdx((i) => (i + 1) % PRONOUN_LABELS.length)
              }}
              className="rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Next Verb →
            </button>
          </div>
        </div>
      )}

      {/* 2. All MCQ Drill Tabs */}
      {isMcqTab && (() => {
        const list = shuffleList(banks[tab], shuffleSeed)
        const item = list[mcqIdx % list.length]
        return (
          <div className="space-y-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Question {(mcqIdx % list.length) + 1} of {list.length}</span>
                {tab === 'plurals' && <span className="text-emerald-700 font-semibold">Interactive Quiz</span>}
              </div>
              <div className="my-5 rounded-2xl bg-stone-50 p-5 text-center">
                <p className="font-fa text-2xl font-bold leading-relaxed text-stone-900">{item.prompt}</p>
                {mcqPick && (
                  <div className="mt-3 space-y-1">
                    {showEn && <p className="text-xs text-stone-600">{item.en}</p>}
                    {showUr && <p className="font-ur-tight text-xs text-emerald-900">{item.ur}</p>}
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" dir="rtl">
                {item.options.map((opt) => {
                  const isCorrect = opt === item.answer
                  const isChosen = mcqPick === opt
                  let cls = 'border-stone-200 bg-white hover:border-emerald-400'
                  if (mcqPick) {
                    if (isCorrect) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                    else if (isChosen) cls = 'border-rose-500 bg-rose-50 text-rose-900'
                    else cls = 'border-stone-100 bg-stone-50 opacity-50'
                  }
                  return (
                    <button
                      key={opt}
                      disabled={!!mcqPick}
                      onClick={() => {
                        setMcqPick(opt)
                        recordAnswer(isCorrect)
                      }}
                      className={`font-fa flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-right text-base font-bold transition ${cls}`}
                    >
                      <span>{opt}</span>
                      {mcqPick && isCorrect && <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />}
                      {mcqPick && isChosen && !isCorrect && <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-600" />}
                    </button>
                  )
                })}
              </div>
              <div className="mt-4 flex justify-between gap-2">
                <button
                  onClick={() => {
                    setMcqPick(null)
                    setMcqIdx((i) => (i - 1 + list.length) % list.length)
                  }}
                  className="rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => {
                    setMcqPick(null)
                    setMcqIdx((i) => (i + 1) % list.length)
                  }}
                  className="rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Next Question →
                </button>
              </div>
            </div>

            {/* Extra quick reference table on the Plurals tab */}
            {tab === 'plurals' && (
              <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-wide text-stone-500">
                  Quick Reference (<span className="font-fa text-stone-800">ـها</span> objects · <span className="font-fa text-stone-800">ـان</span> people)
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SINGULAR_PLURAL_DRILLS.map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-xl border border-stone-100 bg-stone-50 px-3.5 py-2.5">
                      <div>
                        {showEn && <p className="text-xs text-stone-600">{p.en}</p>}
                        {showUr && <p className="font-ur-tight text-xs text-stone-700">{p.ur}</p>}
                      </div>
                      <div className="font-fa text-right text-base font-bold text-stone-900">
                        {p.sg} <span className="mx-1 text-emerald-700">←</span> {p.pl}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      })()}

      {/* 3. Sentence Unscramble (48 sentences!) */}
      {tab === 'unscramble' && (() => {
        const list = shuffleList(banks.unscramble, shuffleSeed)
        const item = list[unscIdx % list.length]
        const remaining = item.words.filter((w) => !built.includes(w))
        const attempt = built.join(' ')
        const isCorrect = attempt === item.answer
        return (
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
            <div className="text-xs text-stone-500">
              Sentence {(unscIdx % list.length) + 1} of {list.length} — Tap words in the right order
            </div>

            <div
              dir="rtl"
              className="mt-4 flex min-h-[68px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 p-3"
            >
              {built.length === 0 ? (
                <span className="text-xs text-stone-400" dir="ltr">Tap word chips below to build the sentence...</span>
              ) : (
                built.map((w, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setBuilt((prev) => prev.filter((_, idx) => idx !== i))
                      setUnscChecked(false)
                    }}
                    className="font-fa rounded-xl bg-emerald-800 px-3 py-1.5 text-base font-semibold text-white"
                  >
                    {w}
                  </button>
                ))
              )}
            </div>

            <div dir="rtl" className="mt-4 flex flex-wrap gap-2">
              {remaining.map((w, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setBuilt((prev) => [...prev, w])
                    setUnscChecked(false)
                  }}
                  className="font-fa rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-base font-semibold text-stone-800 hover:border-emerald-500"
                >
                  {w}
                </button>
              ))}
            </div>

            {unscChecked && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-xl p-3 text-sm ${
                  isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                )}
                <div>
                  <p className="font-semibold">{isCorrect ? 'Correct!' : 'Not quite — correct order:'}</p>
                  <p className="font-fa mt-1 text-base font-bold">{item.answer}</p>
                  {showEn && <p className="mt-0.5 text-xs">{item.en}</p>}
                  {showUr && <p className="font-ur-tight text-xs">{item.ur}</p>}
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap justify-between gap-2">
              <button
                onClick={() => {
                  setBuilt([])
                  setUnscChecked(false)
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Clear
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (!unscChecked) recordAnswer(isCorrect)
                    setUnscChecked(true)
                  }}
                  disabled={built.length === 0}
                  className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-900 hover:bg-amber-400 disabled:opacity-40"
                >
                  Check
                </button>
                <button
                  onClick={() => {
                    setUnscIdx((i) => (i + 1) % list.length)
                    setBuilt([])
                    setUnscChecked(false)
                  }}
                  className="rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
