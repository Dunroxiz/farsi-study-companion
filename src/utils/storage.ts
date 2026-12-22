import type { LangMode, ProgressState } from '../types'

const PROGRESS_KEY = 'farsi-study-progress-v1'
const LANG_KEY = 'farsi-study-lang-v1'

export const DEFAULT_PROGRESS: ProgressState = {
  completedLessons: [],
  knownCards: [],
  reviewCards: [],
  drillBest: {},
  mockCompleted: [],
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_PROGRESS, ...parsed }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(state: ProgressState) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state))
  } catch {
    // ignore quota errors
  }
}

export function loadLangMode(): LangMode {
  try {
    const v = localStorage.getItem(LANG_KEY)
    if (v === 'en' || v === 'ur' || v === 'both') return v
    return 'both'
  } catch {
    return 'both'
  }
}

export function saveLangMode(mode: LangMode) {
  try {
    localStorage.setItem(LANG_KEY, mode)
  } catch {
    // ignore
  }
}
