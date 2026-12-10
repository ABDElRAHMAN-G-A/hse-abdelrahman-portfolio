import { AnimatePresence, m } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../../i18n/context'
import { useScrolledPast } from '../../lib/hooks'

export default function BackToTop() {
  const { t } = useLanguage()
  const visible = useScrolledPast(700)

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href="#top"
          aria-label={t.a11y.backToTop}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="fixed bottom-5 end-5 z-40 grid size-12 place-items-center rounded-full border border-safety-500/40 bg-ink-850/90 text-safety-400 shadow-[0_0_30px_-6px_rgba(255,106,0,0.6)] backdrop-blur-md transition-colors hover:bg-safety-500 hover:text-ink-950 sm:bottom-8 sm:end-8"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </m.a>
      )}
    </AnimatePresence>
  )
}
