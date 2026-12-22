import { useEffect, useState } from 'react'
import {
  Home,
  BookOpen,
  ScrollText,
  Layers,
  Dumbbell,
  ClipboardCheck,
  Moon,
  Sun,
} from 'lucide-react'
import { Dashboard } from './components/Dashboard'
import { StudyGuides } from './components/StudyGuides'
import { CoupletsStudio } from './components/CoupletsStudio'
import { FlashcardsView } from './components/FlashcardsView'
import { DrillsView } from './components/DrillsView'
import { MockExamView } from './components/MockExamView'
import {
  DEFAULT_PROGRESS,
  loadLangMode,
  loadProgress,
  saveLangMode,
  saveProgress,
} from './utils/storage'
import type { LangMode, ProgressState, RouteId } from './types'

const NAV_ITEMS: { id: RouteId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'guides', label: 'Guides', icon: BookOpen },
  { id: 'couplets', label: 'Couplets', icon: ScrollText },
  { id: 'flashcards', label: 'Cards', icon: Layers },
  { id: 'drills', label: 'Drills', icon: Dumbbell },
  { id: 'mock', label: 'Mock', icon: ClipboardCheck },
]

const VALID_ROUTES: RouteId[] = ['home', 'guides', 'couplets', 'flashcards', 'drills', 'mock']

function parseHash(): { route: RouteId; lessonId?: string } {
  if (typeof window === 'undefined') return { route: 'home' }
  const raw = window.location.hash.replace(/^#\/?/, '').trim()
  if (!raw) return { route: 'home' }
  const [r, sub] = raw.split('/')
  if (VALID_ROUTES.includes(r as RouteId)) {
    return { route: r as RouteId, lessonId: sub || undefined }
  }
  return { route: 'home' }
}

function buildHash(route: RouteId, lessonId?: string): string {
  if (route === 'guides' && lessonId) return `#guides/${lessonId}`
  return `#${route}`
}

export function App() {
  const initial = parseHash()
  const [route, setRoute] = useState<RouteId>(initial.route)
  const [lang, setLang] = useState<LangMode>(() => loadLangMode())
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())
  const [guideLessonId, setGuideLessonId] = useState<string | undefined>(initial.lessonId)
  const [flashcardDeck, setFlashcardDeck] = useState<string | undefined>(undefined)
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('farsi-study-theme-v1', dark ? 'dark' : 'light')
    } catch {
      // ignore
    }
  }, [dark])

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    saveLangMode(lang)
  }, [lang])

  // Seed initial history entry & listen for browser Back / Forward buttons
  useEffect(() => {
    const startHash = buildHash(route, route === 'guides' ? guideLessonId : undefined)
    if (!window.location.hash) {
      window.history.replaceState({ route, lessonId: guideLessonId }, '', startHash)
    }
    const onPopState = () => {
      const next = parseHash()
      setRoute(next.route)
      if (next.lessonId) setGuideLessonId(next.lessonId)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleNavigate = (next: RouteId, lessonId?: string) => {
    const targetLesson = next === 'guides' ? (lessonId ?? guideLessonId) : undefined
    const nextHash = buildHash(next, targetLesson)
    if (window.location.hash !== nextHash) {
      window.history.pushState({ route: next, lessonId: targetLesson }, '', nextHash)
    }
    if (lessonId) setGuideLessonId(lessonId)
    setRoute(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectLesson = (lessonId: string) => {
    setGuideLessonId(lessonId)
    const nextHash = buildHash('guides', lessonId)
    if (window.location.hash !== nextHash) {
      window.history.pushState({ route: 'guides', lessonId }, '', nextHash)
    }
  }

  const toggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId)
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      }
    })
  }

  const markCard = (cardId: string, status: 'known' | 'review') => {
    setProgress((prev) => {
      const known = prev.knownCards.filter((id) => id !== cardId)
      const review = prev.reviewCards.filter((id) => id !== cardId)
      if (status === 'known') known.push(cardId)
      else review.push(cardId)
      return { ...prev, knownCards: known, reviewCards: review }
    })
  }

  const toggleMockSection = (secId: string) => {
    setProgress((prev) => {
      const exists = prev.mockCompleted.includes(secId)
      return {
        ...prev,
        mockCompleted: exists
          ? prev.mockCompleted.filter((id) => id !== secId)
          : [...prev.mockCompleted, secId],
      }
    })
  }

  const handleResetProgress = () => {
    if (window.confirm('Reset all saved lesson, flashcard, and mock exam progress?')) {
      setProgress(DEFAULT_PROGRESS)
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] pb-24 text-stone-900 md:pb-10">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#faf8f5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900 text-sm font-bold text-amber-300 shadow-xs">
              ف
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-stone-900">Farsi Study Companion</p>
              <p className="text-[10px] font-medium text-stone-500">EN + اردو Study Companion</p>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const active = route === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-emerald-900 text-white shadow-xs'
                      : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Theme + Language Toggle */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 shadow-xs transition-colors duration-150 hover:bg-stone-100"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={dark}
              title={dark ? 'Light mode' : 'Dark mode'}
            >
              {dark ? <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>

            <div
              role="group"
              aria-label="Translation language"
              className="inline-flex rounded-xl border border-stone-200 bg-white p-0.5 text-[11px] font-bold shadow-xs"
            >
              {(['both', 'en', 'ur'] as LangMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setLang(m)}
                  aria-pressed={lang === m}
                  className={`min-h-[36px] rounded-lg px-2.5 py-1.5 transition-colors duration-150 ${
                    lang === m
                      ? 'bg-emerald-800 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {m === 'both' ? 'Both' : m === 'en' ? 'EN' : 'اردو'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main key={route} className="animate-page-in mx-auto max-w-6xl px-4 py-5 sm:py-6">
        {route === 'home' && (
          <Dashboard
            lang={lang}
            progress={progress}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}
        {route === 'guides' && (
          <StudyGuides
            lang={lang}
            progress={progress}
            initialLessonId={guideLessonId}
            onSelectLesson={handleSelectLesson}
            onToggleLessonComplete={toggleLessonComplete}
            onStudyLessonCards={(lid) => {
              setFlashcardDeck(lid)
              handleNavigate('flashcards')
            }}
          />
        )}
        {route === 'couplets' && <CoupletsStudio lang={lang} />}
        {route === 'flashcards' && (
          <FlashcardsView
            lang={lang}
            progress={progress}
            initialDeck={flashcardDeck}
            onMarkCard={markCard}
          />
        )}
        {route === 'drills' && <DrillsView lang={lang} />}
        {route === 'mock' && (
          <MockExamView
            lang={lang}
            progress={progress}
            onToggleMockSection={toggleMockSection}
          />
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <nav aria-label="Mobile navigation" className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 px-2 pt-2 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-6 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = route === item.id
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition-colors duration-150 ${
                  active ? 'bg-emerald-50 text-emerald-900' : 'text-stone-500'
                }`}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                {item.label}
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default App
