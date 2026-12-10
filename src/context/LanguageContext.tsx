import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en, hu, type TranslationSchema } from '../i18n/translations'

export type Language = 'hu' | 'en'

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: TranslationSchema
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'site-language'

function getStoredLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'hu'
  } catch {
    return 'hu'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getStoredLanguage)
  const t = language === 'en' ? en : hu

  function setLanguage(nextLanguage: Language) {
    setLanguageState(nextLanguage)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage)
    } catch {
      // Language selection still works when browser storage is unavailable.
    }
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.append(description)
    }
    description.content = t.meta.description
  }, [language, t])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
