import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, Send } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import { ButtonContent } from '../ui/Button'
import { LinkedInIcon, WhatsAppIcon } from '../ui/BrandIcons'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { useLanguage } from '../../i18n/context'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'
import { mailtoHref, whatsappHref } from '../../lib/contact'
import { buttonClass } from '../../lib/ui'

function ContactCard({ icon: Icon, label, value, href, external, download, ltrValue, highlight, children }) {
  const { t } = useLanguage()
  return (
    <StaggerItem as="li">
      <SpotlightCard className={`group flex items-center gap-4 p-5 ${highlight ? '!border-safety-500/35' : ''}`}>
        <span
          className={`grid size-12 shrink-0 place-items-center rounded-xl ring-1 transition ${
            highlight
              ? 'bg-safety-500 text-ink-950 ring-safety-500 shadow-[0_0_24px_-4px_rgba(255,106,0,0.8)]'
              : 'bg-safety-500/10 text-safety-400 ring-safety-500/20 group-hover:bg-safety-500 group-hover:text-ink-950'
          }`}
        >
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-steel-400">{label}</p>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            {...(download ? { download } : {})}
            className="mt-0.5 block truncate font-medium text-white transition-colors after:absolute after:inset-0 after:z-[3] after:rounded-2xl after:content-[''] group-hover:text-safety-300"
          >
            <span dir={ltrValue ? 'ltr' : undefined}>{value}</span>
            {external && <span className="sr-only"> {t.a11y.opensNewTab}</span>}
          </a>
        </div>
        {children}
        {download ? (
          <Download
            aria-hidden="true"
            className="size-5 shrink-0 text-steel-500 transition group-hover:text-safety-400"
          />
        ) : (
          <ArrowUpRight
            aria-hidden="true"
            className="size-5 shrink-0 text-steel-500 transition group-hover:text-safety-400 rtl:-scale-x-100"
          />
        )}
      </SpotlightCard>
    </StaggerItem>
  )
}

function CopyEmailButton() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const id = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopied(true)
    } catch {
      window.prompt(t.contact.copy, profile.contact.email)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={t.contact.copy}
        title={t.contact.copy}
        className="relative z-[4] grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-steel-300 transition hover:border-safety-500/60 hover:text-safety-400"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4 text-safety-400" />
        ) : (
          <Copy aria-hidden="true" className="size-4" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? t.contact.copied : ''}
      </span>
    </>
  )
}

function Field({ id, label, textarea, className = '', ...rest }) {
  const inputClass =
    'mt-2 w-full rounded-xl border border-white/10 bg-ink-900/80 px-4 py-3 text-sm text-white placeholder:text-steel-400/80 transition focus:border-safety-500/70 focus:bg-ink-900 focus:outline-none focus:ring-4 focus:ring-safety-500/15'
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xs font-semibold text-steel-300">
        {label}
        {rest.required && (
          <span aria-hidden="true" className="text-safety-500">
            {' '}
            *
          </span>
        )}
      </label>
      {textarea ? (
        <textarea id={id} className={`${inputClass} resize-y`} {...rest} />
      ) : (
        <input id={id} className={inputClass} {...rest} />
      )}
    </div>
  )
}

function ContactForm() {
  const { t } = useLanguage()
  const f = t.contact.form

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim() || f.defaultSubject
    const message = String(data.get('message') ?? '').trim()
    window.location.href = mailtoHref({ subject, body: `${message}\n\n— ${f.from}: ${name}` })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-750/80 to-ink-850/80 p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-safety-500 to-transparent"
      />
      <h3 className="flex items-center gap-3 font-display text-xl font-semibold text-white">
        <Send aria-hidden="true" className="size-5 text-safety-400 rtl:-scale-x-100" />
        {f.title}
      </h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" name="name" label={f.name} placeholder={f.namePlaceholder} autoComplete="name" required />
        <Field id="cf-subject" name="subject" label={f.subject} placeholder={f.subjectPlaceholder} />
        <Field
          id="cf-message"
          name="message"
          label={f.message}
          placeholder={f.messagePlaceholder}
          rows={5}
          textarea
          required
          className="sm:col-span-2"
        />
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-steel-400">{f.note}</p>
        <button type="submit" className={buttonClass('primary', 'shrink-0')}>
          <ButtonContent variant="primary" icon={Mail}>
            {f.submit}
          </ButtonContent>
        </button>
      </div>
    </form>
  )
}

export default function Contact() {
  const { t } = useLanguage()
  const { contact, cv } = profile

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="relative overflow-hidden py-24 focus:outline-none sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-safety-500/[0.12] blur-[140px] rtl:translate-x-1/2"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
          id="contact-title"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Stagger as="ul" className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <ContactCard
              icon={Mail}
              label={t.contact.email}
              value={contact.email}
              href={`mailto:${contact.email}`}
              ltrValue
            >
              <CopyEmailButton />
            </ContactCard>
            <ContactCard
              icon={LinkedInIcon}
              label={t.contact.linkedin}
              value={contact.linkedinLabel}
              href={contact.linkedin}
              external
              ltrValue
            />
            <ContactCard
              icon={WhatsAppIcon}
              label={t.contact.whatsapp}
              value={contact.whatsappLabel}
              href={whatsappHref(t.contact.whatsappMessage)}
              external
              ltrValue
            />
            <ContactCard
              icon={Download}
              label={t.contact.cv}
              value={t.contact.cvLabel}
              href={asset(cv.file)}
              download={cv.downloadName}
              highlight
            />
          </Stagger>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
