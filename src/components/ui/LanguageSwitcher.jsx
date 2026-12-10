import { m } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useLanguage } from '../../i18n/context'

const OPTIONS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ar', label: 'عربي', name: 'العربية' },
]

/** Segmented EN / ع switch. `layoutId` must be unique per rendered instance. */
export default function LanguageSwitcher({ layoutId = 'lang-pill', className = '' }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t.a11y.switchLang}
      dir="ltr"
      className={`relative inline-flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md ${className}`}
    >
      <Languages aria-hidden="true" className="mx-1.5 size-3.5 text-steel-400" />
      {OPTIONS.map((option) => {
        const active = option.code === lang
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-pressed={active}
            title={option.name}
            onClick={() => setLang(option.code)}
            className={`relative z-0 min-w-9 rounded-full px-2.5 py-1 text-xs font-bold transition-colors duration-300 ${
              active ? 'text-ink-950' : 'text-steel-300 hover:text-white'
            } ${option.code === 'ar' ? 'font-arabic text-sm leading-none' : 'font-brand'}`}
          >
            {active && (
              <m.span
                layoutId={layoutId}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-safety-500 shadow-[0_0_18px_rgba(255,106,0,0.55)]"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
