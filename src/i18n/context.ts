import { createContext } from 'react'
import type { Dictionary, Lang } from './dictionary'

export interface I18nValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

export const I18nContext = createContext<I18nValue | null>(null)

const STORAGE_KEY = 'lang'

export function getInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'es' || stored === 'en') return stored
  } catch {
    /* storage unavailable (privacy mode) */
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function persistLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* storage unavailable (privacy mode) */
  }
}
