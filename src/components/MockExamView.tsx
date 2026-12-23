import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Award,
  Trash2,
  X,
} from 'lucide-react'
import { EXTRA_MOCK_EXAMS } from '../data/extraMockExams'
import { LessonExercisesPanel } from './LessonExercisesPanel'
import {
  MOCK_PASSAGES,
  MOCK_TO_PERSIAN,
  MOCK_FILL_VERBS,
  MOCK_PRONOUN_SWITCH,
  MOCK_CORRECTIONS,
  MOCK_SINGULAR_PLURAL,
  MOCK_NUMBERS,
  MOCK_PICTURE_QA,
} from '../data/mockExam'
import {
  CORE_VERBS,
  ATTACHED_PRONOUN_DRILLS,
  QUESTION_WORD_DRILLS,
  PREPOSITION_DRILLS,
  UNSCRAMBLE_DRILLS,
} from '../data/verbsAndDrills'
import type { LangMode, ProgressState } from '../types'

interface Props {
  lang: LangMode
  progress: ProgressState
  onToggleMockSection: (secId: string) => void
}

interface ExamState {
  mcq: Record<string, string>
  written: Record<string, string>
  verbInputs: Record<string, string>
  unscramble: Record<number, string[]>
  checked: boolean
}

const STORAGE_KEY = 'farsi-mock-exam-attempt-v1'
const EMPTY_STATE: ExamState = { mcq: {}, written: {}, verbInputs: {}, unscramble: {}, checked: false }

function loadAttempt(): ExamState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_STATE
    return { ...EMPTY_STATE, ...JSON.parse(raw) }
  } catch {
    return EMPTY_STATE
  }
}

const normalizeFa = (s: string) =>
  s
    .trim()
    .replace(/\u200c/g, '')
    .replace(/\s+/g, '')
    .replace(/آ/g, 'ا')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')

const SECTIONS = [
  { id: 's1', num: 1, titleFa: 'ترجمه از فارسی', titleEn: 'Written · 8 Passages' },
  { id: 's2', num: 2, titleFa: 'ترجمه به فارسی', titleEn: 'Written · 11 Sentences' },
  { id: 's3', num: 3, titleFa: 'صرفِ افعال', titleEn: 'Typed · 14 Verbs' },
  { id: 's4', num: 4, titleFa: 'صرفِ افعال در جمله', titleEn: 'MCQ · 12 Fill-in-Blanks' },
  { id: 's5', num: 5, titleFa: 'تغییر ضمیر', titleEn: 'MCQ · 4 Pronoun Switches' },
  { id: 's6', num: 6, titleFa: 'ضمیرهای متصل', titleEn: 'MCQ · 8 Attached Pronouns' },
  { id: 's7', num: 7, titleFa: 'کلمه‌های پرسشی', titleEn: 'MCQ · 5 Question Words' },
  { id: 's8', num: 8, titleFa: 'حروف اضافه', titleEn: 'MCQ · 7 Prepositions' },
  { id: 's9', num: 9, titleFa: 'مرتب کردن جمله‌ها', titleEn: 'Tap-Order · 8 Sentences' },
  { id: 's10', num: 10, titleFa: 'تصحیح جمله‌ها', titleEn: 'MCQ · 6 Error Corrections' },
  { id: 's11', num: 11, titleFa: 'مفرد و جمع', titleEn: 'MCQ · 8 Singular/Plural' },
  { id: 's12', num: 12, titleFa: 'اعداد و روزها', titleEn: 'MCQ · 12 + Written' },
  { id: 's13', num: 13, titleFa: 'توصیف تصویر', titleEn: 'MCQ · 6 + Written' },
]

export function MockExamView({ lang, progress, onToggleMockSection }: Props) {
  const showEn = lang === 'en' || lang === 'both'
  const showUr = lang === 'ur' || lang === 'both'

  const [examId, setExamId] = useState<'mock1' | 'mock2' | 'mock3' | 'mock4'>('mock1')
  const [zoomSrc, setZoomSrc] = useState<{ src: string; title: string } | null>(null)
  const [activeSec, setActiveSec] = useState('s4')
  const [revealAll, setRevealAll] = useState(false)
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({})
  const [attempt, setAttempt] = useState<ExamState>(() => loadAttempt())

  const [secondsLeft, setSecondsLeft] = useState(90 * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(attempt))
    } catch {
      // ignore quota
    }
  }, [attempt])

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

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => window.clearInterval(id)
  }, [running])

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const setMcq = (key: string, val: string) =>
    setAttempt((prev) => ({ ...prev, mcq: { ...prev.mcq, [key]: val } }))

  const setWritten = (key: string, val: string) =>
    setAttempt((prev) => ({ ...prev, written: { ...prev.written, [key]: val } }))

  const setVerbInput = (key: string, val: string) =>
    setAttempt((prev) => ({ ...prev, verbInputs: { ...prev.verbInputs, [key]: val } }))

  const isShown = (key: string) => revealAll || attempt.checked || !!revealedIds[key]
  const toggleReveal = (key: string) =>
    setRevealedIds((prev) => ({ ...prev, [key]: !prev[key] }))

  // Compute live score across all MCQ + Unscramble items
  const stats = useMemo(() => {
    let correct = 0
    let total = 0
    let answered = 0

    const scoreMcq = (key: string, right: string) => {
      total++
      const pick = attempt.mcq[key]
      if (pick) {
        answered++
        if (pick === right) correct++
      }
    }

    MOCK_FILL_VERBS.forEach((it) => scoreMcq(`s4-${it.id}`, it.answer))
    MOCK_PRONOUN_SWITCH.forEach((it) => scoreMcq(`s5-${it.id}`, it.answer))
    ATTACHED_PRONOUN_DRILLS.forEach((it, i) => scoreMcq(`s6-${i}`, it.answer))
    QUESTION_WORD_DRILLS.forEach((it, i) => scoreMcq(`s7-${i}`, it.answer))
    PREPOSITION_DRILLS.forEach((it, i) => scoreMcq(`s8-${i}`, it.answer))
    MOCK_CORRECTIONS.forEach((it) => scoreMcq(`s10-${it.id}`, it.correct))
    MOCK_SINGULAR_PLURAL.forEach((it) => scoreMcq(`s11-${it.id}`, it.answer))
    MOCK_NUMBERS.forEach((it, i) => scoreMcq(`s12-${i}`, it.answer))
    MOCK_PICTURE_QA.forEach((it) => scoreMcq(`s13-${it.id}`, it.a))

    UNSCRAMBLE_DRILLS.forEach((it, i) => {
      total++
      const built = attempt.unscramble[i] || []
      if (built.length > 0) answered++
      if (built.join(' ') === it.answer) correct++
    })

    return { correct, total, answered }
  }, [attempt])

  const resetExam = () => {
    if (window.confirm('Clear all your mock exam answers and start fresh?')) {
      setAttempt(EMPTY_STATE)
      setRevealAll(false)
      setRevealedIds({})
      setRunning(false)
      setSecondsLeft(90 * 60)
    }
  }

  const renderMcqCard = (
    key: string,
    label: string,
    options: string[],
    answer: string,
    noteEn?: string,
    noteUr?: string,
    extraHint?: string
  ) => {
    const picked = attempt.mcq[key]
    const showFeedback = !!picked || attempt.checked || revealAll
    return (
      <div key={key} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
        <p className="font-fa text-lg font-semibold leading-relaxed text-stone-900">
          {label} {extraHint && <span className="text-emerald-800">{extraHint}</span>}
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2" dir="rtl">
          {options.map((opt) => {
            const isPicked = picked === opt
            const isRight = opt === answer
            let cls = 'border-stone-200 bg-stone-50/70 text-stone-900 hover:border-emerald-400 hover:bg-white'
            if (showFeedback) {
              if (isRight) cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold'
              else if (isPicked) cls = 'border-rose-500 bg-rose-50 text-rose-900'
              else cls = 'border-stone-100 bg-stone-50 text-stone-500 opacity-65'
            } else if (isPicked) {
              cls = 'border-emerald-700 bg-emerald-100 text-emerald-950'
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setMcq(key, opt)}
                className={`font-fa flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-right text-base transition active:scale-[0.99] ${cls}`}
              >
                <span>{opt}</span>
                {showFeedback && isRight && <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />}
                {showFeedback && isPicked && !isRight && <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-600" />}
              </button>
            )
          })}
        </div>

        {showFeedback && (noteEn || noteUr) && (
          <div className="mt-2.5 rounded-xl bg-stone-50 px-3 py-2 text-xs text-stone-700">
            {showEn && noteEn && <p>{noteEn}</p>}
            {showUr && noteUr && <p className="font-ur-tight text-stone-800">{noteUr}</p>}
          </div>
        )}
      </div>
    )
  }

  const currentSec = SECTIONS.find((s) => s.id === activeSec) || SECTIONS[0]
  const done = progress.mockCompleted.includes(activeSec)
  const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
  const selectedExtra = EXTRA_MOCK_EXAMS.find((e) => e.id === examId)

  return (
    <div className="space-y-4">
      {/* Mock Exam Picker */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { id: 'mock1' as const, badge: 'Mock 1', title: 'Official Mock PDF', sub: '13 sections · 76 graded' },
          ...EXTRA_MOCK_EXAMS.map((e) => ({
            id: e.id,
            badge: e.badge,
            title: e.titleEn,
            sub: `${e.sections.length} sections`,
          })),
        ].map((item) => {
          const active = examId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setExamId(item.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-emerald-700 bg-emerald-900 text-white shadow-sm'
                  : 'border-stone-200 bg-white text-stone-800 hover:border-emerald-400'
              }`}
            >
              <span
                className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                  active ? 'bg-amber-400 text-stone-900' : 'bg-emerald-50 text-emerald-800'
                }`}
              >
                {item.badge}
              </span>
              <p className="mt-1.5 text-xs font-bold leading-snug sm:text-sm">{item.title}</p>
              <p className={`mt-0.5 text-[10px] ${active ? 'text-emerald-200' : 'text-stone-500'}`}>
                {item.sub}
              </p>
            </button>
          )
        })}
      </div>

      {/* Extra Mock Exams (Mock 2, 3, 4) */}
      {selectedExtra ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">
                {selectedExtra.badge}
              </p>
              <h2 className="text-xl font-bold text-stone-900">{selectedExtra.titleEn}</h2>
              {showUr && <p className="font-ur-tight text-sm text-emerald-900">{selectedExtra.titleUr}</p>}
              <p className="mt-1 text-xs text-stone-500">{selectedExtra.descEn}</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-sm font-mono font-bold text-stone-800">
              <Clock className="h-4 w-4 text-emerald-700" />
              {formatTime(secondsLeft)}
              <button
                onClick={() => setRunning((r) => !r)}
                className="rounded-lg p-1 hover:bg-stone-200"
                aria-label="Toggle timer"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => {
                  setRunning(false)
                  setSecondsLeft(90 * 60)
                }}
                className="rounded-lg p-1 hover:bg-stone-200"
                aria-label="Reset timer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <LessonExercisesPanel
            lessonId={selectedExtra.id}
            groups={selectedExtra.sections}
            lang={lang}
            onZoomImage={setZoomSrc}
          />
        </div>
      ) : (
        <>
      {/* Header + Score + Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-stone-900">Interactive Mock Exam</h2>
          <p className="text-xs text-stone-500">
            MCQs + Written boxes · Answers auto-save to your device
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-sm font-mono font-bold text-stone-800 shadow-xs">
            <Clock className="h-4 w-4 text-emerald-700" />
            {formatTime(secondsLeft)}
            <button
              onClick={() => setRunning((r) => !r)}
              className="rounded-lg p-1 hover:bg-stone-100"
              aria-label="Toggle timer"
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={() => {
                setRunning(false)
                setSecondsLeft(90 * 60)
              }}
              className="rounded-lg p-1 hover:bg-stone-100"
              aria-label="Reset timer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            onClick={() => setAttempt((prev) => ({ ...prev, checked: !prev.checked }))}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              attempt.checked
                ? 'bg-emerald-700 text-white'
                : 'bg-amber-400 text-stone-900 hover:bg-amber-300'
            }`}
          >
            <Award className="h-4 w-4" />
            {attempt.checked ? 'Exam Submitted ✓' : 'Check / Submit Exam'}
          </button>

          <button
            onClick={() => setRevealAll((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            {revealAll ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {revealAll ? 'Hide Key' : 'Answer Key'}
          </button>

          <button
            onClick={resetExam}
            className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
            title="Clear all answers"
          >
            <Trash2 className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Live Score Strip */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3 text-center sm:gap-3">
        <div>
          <p className="text-[11px] font-medium text-emerald-800">Auto-Graded Score</p>
          <p className="text-lg font-bold text-emerald-950">
            {stats.correct} / {stats.total}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-emerald-800">Answered</p>
          <p className="text-lg font-bold text-emerald-950">
            {stats.answered} / {stats.total}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-emerald-800">Accuracy</p>
          <p className="text-lg font-bold text-emerald-950">{pct}%</p>
        </div>
      </div>

      {/* Section Pills */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {SECTIONS.map((s) => {
          const isSecDone = progress.mockCompleted.includes(s.id)
          const selected = s.id === activeSec
          return (
            <button
              key={s.id}
              onClick={() => setActiveSec(s.id)}
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selected
                  ? 'bg-emerald-800 text-white'
                  : isSecDone
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border border-stone-200 bg-white text-stone-700 hover:border-emerald-300'
              }`}
            >
              {isSecDone && <CheckCircle2 className="h-3.5 w-3.5" />}
              {s.num}. <span className="font-fa">{s.titleFa}</span>
            </button>
          )
        })}
      </div>

      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-emerald-700">Section {currentSec.num} of 13</p>
          <h3 className="font-fa text-xl font-bold text-stone-900">{currentSec.titleFa}</h3>
          <p className="text-xs text-stone-500">{currentSec.titleEn}</p>
        </div>
        <button
          onClick={() => onToggleMockSection(currentSec.id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
            done
              ? 'bg-emerald-700 text-white'
              : 'border border-stone-300 bg-white text-stone-800 hover:bg-stone-100'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {done ? 'Section Done' : 'Mark Done'}
        </button>
      </div>

      {/* Section Bodies */}
      <div className="space-y-3">
        {/* Section 1: Written Persian -> EN/UR */}
        {activeSec === 's1' &&
          MOCK_PASSAGES.map((p) => (
            <div key={p.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
              <p className="text-xs font-bold text-stone-400">Passage {p.id}</p>
              <p className="font-fa mt-2 text-lg leading-loose text-stone-900">{p.fa}</p>
              <textarea
                value={attempt.written[`s1-${p.id}`] || ''}
                onChange={(e) => setWritten(`s1-${p.id}`, e.target.value)}
                rows={3}
                placeholder="Write your English or Urdu translation here..."
                className="mt-3 w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-sm text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
              <button
                onClick={() => toggleReveal(`s1-${p.id}`)}
                className="mt-2 text-xs font-semibold text-emerald-800 underline underline-offset-2"
              >
                {isShown(`s1-${p.id}`) ? 'Hide Model Answer' : 'Compare with Model Translation'}
              </button>
              {isShown(`s1-${p.id}`) && (
                <div className="mt-2 space-y-2 rounded-xl bg-emerald-50/70 p-3">
                  {showEn && <p className="text-sm text-stone-800">{p.en}</p>}
                  {showUr && <p className="font-ur text-sm text-stone-900">{p.ur}</p>}
                </div>
              )}
            </div>
          ))}

        {/* Section 2: Written Urdu -> Persian */}
        {activeSec === 's2' &&
          MOCK_TO_PERSIAN.map((item) => (
            <div key={item.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
              <p className="font-ur text-base font-medium text-stone-900">{item.id}. {item.ur}</p>
              {showEn && <p className="text-xs text-stone-500">{item.en}</p>}
              <input
                type="text"
                dir="rtl"
                value={attempt.written[`s2-${item.id}`] || ''}
                onChange={(e) => setWritten(`s2-${item.id}`, e.target.value)}
                placeholder="فارسی میں جواب لکھیں..."
                className="font-fa mt-2.5 w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-base text-stone-900 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
              <button
                onClick={() => toggleReveal(`s2-${item.id}`)}
                className="mt-2 text-xs font-semibold text-emerald-800 underline underline-offset-2"
              >
                {isShown(`s2-${item.id}`) ? 'Hide Answer' : 'Show Model Persian Answer'}
              </button>
              {isShown(`s2-${item.id}`) && (
                <p className="font-fa mt-2 rounded-xl bg-emerald-50/70 p-3 text-lg font-bold text-emerald-950">
                  {item.fa}
                </p>
              )}
            </div>
          ))}

        {/* Section 3: Typed 14-Verb Conjugation */}
        {activeSec === 's3' && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {CORE_VERBS.map((v) => {
              const fields: { key: keyof typeof v.forms; label: string }[] = [
                { key: 'man', label: 'من' },
                { key: 'to', label: 'تو' },
                { key: 'u', label: 'او' },
                { key: 'ma', label: 'ما' },
                { key: 'shoma', label: 'شما' },
                { key: 'anha', label: 'آن‌ها' },
              ]
              return (
                <div key={v.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-fa text-xl font-bold text-stone-900">{v.infinitive}</span>
                    <span className="text-xs text-stone-600">
                      {v.meaningEn} · <span className="font-ur-tight">{v.meaningUr}</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2" dir="rtl">
                    {fields.map((f) => {
                      const k = `${v.id}-${f.key}`
                      const val = attempt.verbInputs[k] || ''
                      const right = v.forms[f.key]
                      const checked = attempt.checked || revealAll || !!revealedIds[`s3-${v.id}`]
                      const ok = val.trim().length > 0 && normalizeFa(val) === normalizeFa(right)
                      return (
                        <div key={k} className="space-y-1">
                          <label className="font-fa block text-xs font-semibold text-stone-600">{f.label}</label>
                          <input
                            type="text"
                            dir="rtl"
                            value={val}
                            onChange={(e) => setVerbInput(k, e.target.value)}
                            placeholder="…"
                            className={`font-fa w-full rounded-lg border px-2.5 py-1.5 text-sm focus:outline-none ${
                              checked && val.trim()
                                ? ok
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                                  : 'border-rose-400 bg-rose-50 text-rose-900'
                                : 'border-stone-300 bg-stone-50 focus:border-emerald-600 focus:bg-white'
                            }`}
                          />
                          {checked && (
                            <p className="font-fa text-[11px] font-bold text-emerald-800">{right}</p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <button
                    onClick={() => toggleReveal(`s3-${v.id}`)}
                    className="mt-2.5 text-xs font-semibold text-emerald-800 underline underline-offset-2"
                  >
                    {isShown(`s3-${v.id}`) ? 'Hide Answers' : 'Check This Verb'}
                  </button>
                </div>
              )
            })}
          </div>
        )}

        {/* Section 4: Fill-in-Blank MCQs */}
        {activeSec === 's4' &&
          MOCK_FILL_VERBS.map((item) =>
            renderMcqCard(
              `s4-${item.id}`,
              `${item.id}. ${item.prompt}`,
              item.options,
              item.answer,
              item.en,
              item.ur,
              `(${item.infinitive})`
            )
          )}

        {/* Section 5: Pronoun Switch MCQs */}
        {activeSec === 's5' &&
          MOCK_PRONOUN_SWITCH.map((item) =>
            renderMcqCard(
              `s5-${item.id}`,
              `${item.id}. ${item.source}`,
              item.options,
              item.answer,
              item.en,
              item.ur,
              `→ (${item.targetPronoun})`
            )
          )}

        {/* Section 6: Attached Pronouns MCQs */}
        {activeSec === 's6' &&
          ATTACHED_PRONOUN_DRILLS.map((item, idx) =>
            renderMcqCard(
              `s6-${idx}`,
              `${idx + 1}. ${item.prompt}`,
              item.options,
              item.answer,
              item.en,
              item.ur
            )
          )}

        {/* Section 7: Question Words MCQs */}
        {activeSec === 's7' &&
          QUESTION_WORD_DRILLS.map((item, idx) =>
            renderMcqCard(
              `s7-${idx}`,
              `${idx + 1}. ${item.sentence}`,
              item.options,
              item.answer,
              item.en,
              item.ur
            )
          )}

        {/* Section 8: Prepositions MCQs */}
        {activeSec === 's8' &&
          PREPOSITION_DRILLS.map((item, idx) =>
            renderMcqCard(
              `s8-${idx}`,
              `${idx + 1}. ${item.sentence}`,
              item.options,
              item.answer,
              item.en,
              item.ur
            )
          )}

        {/* Section 9: Tap-to-Order Sentence Unscramble */}
        {activeSec === 's9' &&
          UNSCRAMBLE_DRILLS.map((item, idx) => {
            const built = attempt.unscramble[idx] || []
            const remaining = item.words.filter((w) => !built.includes(w))
            const isComplete = built.length === item.words.length
            const isRight = built.join(' ') === item.answer
            const showResult = isComplete || attempt.checked || revealAll

            return (
              <div key={idx} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
                <p className="text-xs font-bold text-stone-500">
                  Sentence {idx + 1} — Tap words in the correct Persian order
                </p>

                <div
                  dir="rtl"
                  className="mt-2.5 flex min-h-[54px] flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 p-2.5"
                >
                  {built.length === 0 ? (
                    <span className="text-xs text-stone-400" dir="ltr">Tap word chips below...</span>
                  ) : (
                    built.map((w, wi) => (
                      <button
                        key={wi}
                        type="button"
                        onClick={() =>
                          setAttempt((prev) => ({
                            ...prev,
                            unscramble: {
                              ...prev.unscramble,
                              [idx]: built.filter((_, bi) => bi !== wi),
                            },
                          }))
                        }
                        className="font-fa rounded-lg bg-emerald-800 px-3 py-1.5 text-sm font-semibold text-white"
                      >
                        {w}
                      </button>
                    ))
                  )}
                </div>

                <div dir="rtl" className="mt-2.5 flex flex-wrap gap-2">
                  {remaining.map((w, wi) => (
                    <button
                      key={wi}
                      type="button"
                      onClick={() =>
                        setAttempt((prev) => ({
                          ...prev,
                          unscramble: { ...prev.unscramble, [idx]: [...built, w] },
                        }))
                      }
                      className="font-fa rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-stone-800 hover:border-emerald-500"
                    >
                      {w}
                    </button>
                  ))}
                  {built.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setAttempt((prev) => ({
                          ...prev,
                          unscramble: { ...prev.unscramble, [idx]: [] },
                        }))
                      }
                      className="rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs text-stone-500 hover:bg-stone-100"
                      dir="ltr"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {showResult && (
                  <div
                    className={`mt-3 rounded-xl p-3 text-xs ${
                      isRight ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    <p className="font-semibold">{isRight ? 'Correct!' : 'Correct order:'}</p>
                    <p className="font-fa mt-1 text-base font-bold">{item.answer}</p>
                    {showEn && <p className="mt-0.5">{item.en}</p>}
                    {showUr && <p className="font-ur-tight">{item.ur}</p>}
                  </div>
                )}
              </div>
            )
          })}

        {/* Section 10: Error Correction MCQs */}
        {activeSec === 's10' &&
          MOCK_CORRECTIONS.map((item) =>
            renderMcqCard(
              `s10-${item.id}`,
              `${item.id}. ${item.wrong}`,
              item.options,
              item.correct,
              item.noteEn,
              item.noteUr
            )
          )}

        {/* Section 11: Singular / Plural MCQs */}
        {activeSec === 's11' &&
          MOCK_SINGULAR_PLURAL.map((item) =>
            renderMcqCard(
              `s11-${item.id}`,
              `${item.id}. ${item.prompt}`,
              item.options,
              item.answer,
              item.en,
              item.ur,
              item.direction === 'to-pl' ? '(جمع؟)' : '(مفرد؟)'
            )
          )}

        {/* Section 12: Numbers & Ordinals MCQs + Written Days/Seasons */}
        {activeSec === 's12' && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {MOCK_NUMBERS.map((n, idx) =>
                renderMcqCard(
                  `s12-${idx}`,
                  `${n.type === 'cardinal' ? 'Number' : 'Ordinal'}: ${n.prompt}`,
                  n.options,
                  n.answer
                )
              )}
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
              <p className="text-sm font-bold text-stone-900">
                Write the 7 days of the week & 4 seasons in Persian
              </p>
              <textarea
                dir="rtl"
                rows={3}
                value={attempt.written['s12-days'] || ''}
                onChange={(e) => setWritten('s12-days', e.target.value)}
                placeholder="روزهای هفته و چهار فصل را بنویسید..."
                className="font-fa mt-2.5 w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-base focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
              <button
                onClick={() => toggleReveal('s12-days')}
                className="mt-2 text-xs font-semibold text-emerald-800 underline underline-offset-2"
              >
                {isShown('s12-days') ? 'Hide Answer' : 'Show Model Answer'}
              </button>
              {isShown('s12-days') && (
                <div className="mt-2 rounded-xl bg-emerald-50 p-3">
                  <p className="font-fa text-base text-stone-900">
                    روزهای هفته: شنبه، یک‌شنبه، دوشنبه، سه‌شنبه، چهارشنبه، پنج‌شنبه، جمعه (آدینه)
                  </p>
                  <p className="font-fa mt-1 text-base font-bold text-emerald-900">
                    چهار فصل: بهار، تابستان، پاییز، زمستان
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Section 13: Picture Description MCQs + Written 5 Sentences */}
        {activeSec === 's13' && (
          <div className="space-y-3">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 shadow-xs">
              <img
                src="./mock-classroom.jpg"
                alt="Mock exam classroom picture"
                className="mx-auto max-h-80 w-full rounded-xl object-contain"
              />
            </div>
            {MOCK_PICTURE_QA.map((qa) =>
              renderMcqCard(`s13-${qa.id}`, qa.q, qa.options, qa.a, qa.en, qa.ur)
            )}
            <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
              <p className="font-fa text-base font-bold text-stone-900">
                پنج جمله دربارهٔ تصویر به فارسی بنویسید.
              </p>
              <p className="text-xs text-stone-500">Write 5 Persian sentences describing the picture above:</p>
              <textarea
                dir="rtl"
                rows={4}
                value={attempt.written['s13-essay'] || ''}
                onChange={(e) => setWritten('s13-essay', e.target.value)}
                placeholder="۱. ...&#10;۲. ...&#10;۳. ..."
                className="font-fa mt-2.5 w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-base focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>
        </>
      )}

      {/* Zoom Modal for Mock Exam Pictures */}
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
