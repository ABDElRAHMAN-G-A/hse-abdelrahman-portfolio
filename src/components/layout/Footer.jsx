import { ArrowUp, Mail, Download } from 'lucide-react'
import Logo from '../ui/Logo'
import BackToTop from './BackToTop'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import { LinkedInIcon, WhatsAppIcon } from '../ui/BrandIcons'
import { useLanguage } from '../../i18n/context'
import { NAV_SECTIONS } from '../../lib/sections'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { whatsappHref } from '../../lib/contact'

export default function Footer() {
  const { t, pick } = useLanguage()
  const year = new Date().getFullYear()
  const slogan = pick(profile.slogan)

  const socials = [
    {
      href: `mailto:${profile.contact.email}`,
      label: t.contact.email,
      icon: <Mail className="size-[18px]" aria-hidden="true" />,
    },
    {
      href: profile.contact.linkedin,
      label: t.contact.linkedin,
      icon: <LinkedInIcon className="size-4" />,
      external: true,
    },
    {
      href: whatsappHref(t.contact.whatsappMessage),
      label: t.contact.whatsapp,
      icon: <WhatsAppIcon className="size-[18px]" />,
      external: true,
    },
    {
      href: asset(profile.cv.file),
      label: t.nav.cv,
      icon: <Download className="size-[18px]" aria-hidden="true" />,
      download: profile.cv.downloadName,
    },
  ]

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950">
      <div aria-hidden="true" className="hazard-stripes h-1.5 w-full opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 start-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-safety-500/10 blur-[120px] rtl:translate-x-1/2"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" aria-label={t.a11y.home} className="inline-block rounded-lg">
              <Logo />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-400">{t.footer.tagline}</p>
            <p className="mt-6 font-display text-lg font-semibold leading-snug text-white">
              {slogan.map((line, i) => (
                <span key={line} className={`block ${i === slogan.length - 1 ? 'text-safety-500' : ''}`}>
                  {line}
                </span>
              ))}
            </p>
          </div>

          <nav aria-label={t.a11y.footerNav} className="lg:col-span-4">
            <h2 className="eyebrow text-steel-400">{t.footer.quickLinks}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_SECTIONS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-sm text-steel-300 transition-colors hover:text-safety-400">
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-6 lg:col-span-3">
            <div>
              <h2 className="eyebrow text-steel-400">{t.footer.language}</h2>
              <LanguageSwitcher layoutId="lang-pill-footer" className="mt-4" />
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.external ? `${s.label} ${t.a11y.opensNewTab}` : s.label}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(s.download ? { download: s.download } : {})}
                    className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-steel-300 transition hover:border-safety-500/60 hover:text-safety-400"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-5 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-steel-400">
            © {year} {pick(profile.name)} — {profile.brand}. {t.footer.rights}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-steel-300 transition-colors hover:text-safety-400"
          >
            {t.footer.backToTop}
            <span className="grid size-8 place-items-center rounded-full border border-white/10 transition group-hover:border-safety-500/60">
              <ArrowUp aria-hidden="true" className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
      <BackToTop />
    </footer>
  )
}
