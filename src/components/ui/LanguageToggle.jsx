import { useLanguage } from '../../i18n/context'

/** Compact single-button language toggle for small screens. */
export default function LanguageToggle({ className = '' }) {
  const { lang, toggleLang, t } = useLanguage()
  const target = lang === 'ar' ? 'en' : 'ar'
  return (
    <button
      type="button"
      onClick={toggleLang}
      lang={target}
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-3 text-sm font-bold text-white transition hover:border-safety-500/60 hover:text-safety-400 ${
        target === 'ar' ? 'font-arabic' : 'font-brand'
      } ${className}`}
    >
      <span>{t.lang.switchTo}</span>
      <span className="sr-only"> — {t.a11y.switchLang}</span>
    </button>
  )
}
