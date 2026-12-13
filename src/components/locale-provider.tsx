'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Locale = 'zh' | 'en'

interface LocaleContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  toggleLocale: () => void
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'zh',
  setLocale: () => {},
  toggleLocale: () => {},
})

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('zh')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nora-locale')
      if (saved === 'en' || saved === 'zh') {
        setLocaleState(saved)
        document.documentElement.lang = saved === 'en' ? 'en' : 'zh-CN'
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  function setLocale(next: Locale) {
    setLocaleState(next)
    document.documentElement.lang = next === 'en' ? 'en' : 'zh-CN'
    try {
      localStorage.setItem('nora-locale', next)
    } catch {
      // ignore storage errors
    }
  }

  function toggleLocale() {
    setLocale(locale === 'zh' ? 'en' : 'zh')
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  return useContext(LocaleContext)
}
