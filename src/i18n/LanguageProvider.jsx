import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './context'
import { translations } from './translations'

const SUPPORTED_LANGUAGES = ['en', 'ar']
const STORAGE_KEY = 'hse-lang'

// index.html sets <html lang> before React loads (URL ?lang → saved → browser).
function getInitialLanguage() {
  const fromDocument = typeof document !== 'undefined' ? document.documentElement.lang : 'en'
  return SUPPORTED_LANGUAGES.includes(fromDocument) ? fromDocument : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const t = translations[lang]

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'ar' ? 'ar_EG' : 'en_US')
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage unavailable (private mode) — ignore */
    }
    // Keep a shared ?lang= link in sync with the current choice.
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang') && url.searchParams.get('lang') !== lang) {
      url.searchParams.set('lang', lang)
      window.history.replaceState(window.history.state, '', url)
    }
  }, [lang, dir, t])

  const setLang = useCallback((next) => {
    if (SUPPORTED_LANGUAGES.includes(next)) setLangState(next)
  }, [])

  const toggleLang = useCallback(() => setLangState((current) => (current === 'ar' ? 'en' : 'ar')), [])

  /** Returns the value for the current language from a { en, ar } object. */
  const pick = useCallback(
    (value) => {
      if (value == null) return ''
      if (typeof value !== 'object' || Array.isArray(value)) return value
      return value[lang] ?? value.en ?? ''
    },
    [lang],
  )

  const formatNumber = useCallback((n) => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(n), [lang])

  const value = useMemo(
    () => ({ lang, dir, isRTL: dir === 'rtl', t, setLang, toggleLang, pick, formatNumber }),
    [lang, dir, t, setLang, toggleLang, pick, formatNumber],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
