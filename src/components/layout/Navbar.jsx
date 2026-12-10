import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Download, Menu, X, ArrowUpRight, Mail } from 'lucide-react'
import Logo from '../ui/Logo'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import LanguageToggle from '../ui/LanguageToggle'
import { LinkedInIcon, WhatsAppIcon } from '../ui/BrandIcons'
import { useLanguage } from '../../i18n/context'
import { NAV_SECTIONS } from '../../lib/sections'
import { useActiveSection, useMediaQuery, useScrollLock, useScrolledPast } from '../../lib/hooks'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { whatsappHref } from '../../lib/contact'

export default function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const scrolled = useScrolledPast(24)
  const active = useActiveSection(NAV_SECTIONS)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const toggleRef = useRef(null)
  const menuOpen = open && !isDesktop

  useScrollLock(menuOpen)

  const close = useCallback(() => setOpen(false), [])

  // Escape closes the menu; the rest of the page is inert while it is open.
  useEffect(() => {
    if (!menuOpen) return undefined
    const main = document.getElementById('main')
    const footer = document.getElementById('site-footer')
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-white/[0.06] bg-ink-900/75 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label={t.a11y.mainNav}
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px]"
        >
          <a href="#top" aria-label={t.a11y.home} className="min-w-0 rounded-lg" onClick={close}>
            <Logo />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_SECTIONS.map((id) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 xl:px-4 ${
                      isActive ? 'text-white' : 'text-steel-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <m.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border border-safety-500/30 bg-safety-500/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {t.nav[id]}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <LanguageSwitcher layoutId="lang-pill-header" />
            </div>
            <LanguageToggle className="sm:hidden" />
            <a
              href={asset(profile.cv.file)}
              download={profile.cv.downloadName}
              className="hidden items-center gap-2 rounded-full bg-safety-500 px-4 py-2 text-sm font-semibold text-ink-950 shadow-[0_0_24px_-6px_rgba(255,106,0,0.8)] transition hover:bg-safety-400 sm:inline-flex"
            >
              <Download aria-hidden="true" className="size-4" />
              <span>{t.nav.cv}</span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
              className="relative grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-safety-500/50 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {menuOpen ? (
                    <X className="size-5" aria-hidden="true" />
                  ) : (
                    <Menu className="size-5" aria-hidden="true" />
                  )}
                </m.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would trap a fixed child. */}
      <MobileMenu open={menuOpen} onNavigate={close} active={active} />
    </>
  )
}

function MobileMenu({ open, onNavigate, active }) {
  const { t } = useLanguage()
  const firstLinkRef = useRef(null)

  useEffect(() => {
    if (open) firstLinkRef.current?.focus({ preventScroll: true })
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto bg-ink-950/[0.97] backdrop-blur-2xl lg:hidden"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 end-[-20%] size-80 rounded-full bg-safety-500/20 blur-[100px]"
          />

          <ul className="relative flex flex-1 flex-col justify-center gap-1 px-6 py-8">
            {NAV_SECTIONS.map((id, i) => (
              <m.li
                key={id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={`#${id}`}
                  onClick={onNavigate}
                  aria-current={active === id ? 'location' : undefined}
                  className={`group flex items-baseline gap-4 border-b border-white/[0.06] py-4 font-display text-3xl font-semibold transition-colors ${
                    active === id ? 'text-safety-400' : 'text-white hover:text-safety-400'
                  }`}
                >
                  <span aria-hidden="true" className="font-mono text-xs text-safety-500/80">
                    0{i + 1}
                  </span>
                  <span className="flex-1">{t.nav[id]}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 self-center text-steel-500 transition group-hover:text-safety-400 rtl:-scale-x-100"
                  />
                </a>
              </m.li>
            ))}
          </ul>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="relative space-y-5 border-t border-white/[0.06] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6"
          >
            <div className="flex justify-center">
              <LanguageSwitcher layoutId="lang-pill-menu" />
            </div>
            <a
              href={asset(profile.cv.file)}
              download={profile.cv.downloadName}
              onClick={onNavigate}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-safety-500 px-6 py-3.5 font-semibold text-ink-950"
            >
              <Download aria-hidden="true" className="size-4" />
              {t.nav.cv}
            </a>
            <div className="flex items-center justify-center gap-3">
              <SocialButton href={`mailto:${profile.contact.email}`} label={t.contact.email}>
                <Mail className="size-5" aria-hidden="true" />
              </SocialButton>
              <SocialButton href={profile.contact.linkedin} label={t.contact.linkedin} external>
                <LinkedInIcon className="size-[18px]" />
              </SocialButton>
              <SocialButton href={whatsappHref(t.contact.whatsappMessage)} label={t.contact.whatsapp} external>
                <WhatsAppIcon className="size-5" />
              </SocialButton>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

function SocialButton({ href, label, external, children }) {
  const { t } = useLanguage()
  return (
    <a
      href={href}
      aria-label={external ? `${label} ${t.a11y.opensNewTab}` : label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="grid size-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-steel-200 transition hover:border-safety-500/60 hover:text-safety-400"
    >
      {children}
    </a>
  )
}
