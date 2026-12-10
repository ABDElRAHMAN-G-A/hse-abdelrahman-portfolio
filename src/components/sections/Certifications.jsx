import { BadgeCheck, ShieldCheck, GraduationCap, ExternalLink } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import { Reveal } from '../ui/Reveal'
import { useLanguage } from '../../i18n/context'
import { certifications } from '../../data/certifications'

function Emblem({ badge }) {
  return (
    <div className="relative grid size-28 shrink-0 place-items-center sm:size-32">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 animate-spin-slow motion-reduce:animate-none"
      >
        <circle cx="50" cy="50" r="47" fill="none" stroke="rgba(255,106,0,0.5)" strokeWidth="1" strokeDasharray="3 6" />
      </svg>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-3">
        <path
          d="M50 4 89.8 27v46L50 96 10.2 73V27Z"
          fill="rgba(255,106,0,0.1)"
          stroke="#ff6a00"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <div aria-hidden="true" className="absolute inset-8 rounded-full bg-safety-500/25 blur-xl" />
      <ShieldCheck
        aria-hidden="true"
        className="relative size-11 text-safety-300 drop-shadow-[0_0_14px_rgba(255,106,0,0.8)]"
        strokeWidth={1.5}
      />
      {badge && (
        <span className="keep-tracking absolute -bottom-1.5 rounded-md bg-safety-500 px-2 py-0.5 font-brand text-[0.65rem] font-bold tracking-[0.2em] text-ink-950">
          {badge}
        </span>
      )}
    </div>
  )
}

function CertificationCard({ cert }) {
  const { t, pick } = useLanguage()
  const issuer = pick(cert.issuer)
  const details = [
    issuer && { label: t.certifications.issuer, value: issuer },
    cert.date && { label: t.certifications.date, value: cert.date },
    cert.credentialId && { label: t.certifications.credentialId, value: cert.credentialId },
  ].filter(Boolean)

  return (
    <Reveal>
      <SpotlightCard as="article" className="relative overflow-hidden p-7 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-safety-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-fine opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
        />
        <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start">
          <Emblem badge={cert.badge} />
          <div className="flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-safety-500/40 bg-safety-500/10 px-3 py-1 text-xs font-semibold text-safety-300">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              {t.certifications.certified}
            </span>
            <h3 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">{pick(cert.title)}</h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-steel-300">{pick(cert.description)}</p>

            {cert.focus?.length > 0 && (
              <>
                <h4 className="eyebrow mt-8 text-steel-400">{t.certifications.focus}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {cert.focus.map((item) => (
                    <li
                      key={item.en}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-steel-200"
                    >
                      {pick(item)}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {details.length > 0 && (
              <dl className="mt-8 grid gap-4 border-t border-white/[0.07] pt-6 sm:grid-cols-3">
                {details.map((d) => (
                  <div key={d.label}>
                    <dt className="text-xs text-steel-400">{d.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-white">{d.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-safety-400 hover:text-safety-300"
              >
                {t.certifications.verify}
                <span className="sr-only">{t.a11y.opensNewTab}</span>
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  )
}

export default function Certifications() {
  const { t } = useLanguage()
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow={t.certifications.eyebrow}
          title={t.certifications.title}
          subtitle={t.certifications.subtitle}
          id="certifications-title"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {certifications.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </div>
          <Reveal delay={0.15} className="lg:col-span-4">
            <div className="relative h-full overflow-hidden rounded-2xl border border-dashed border-white/15 bg-ink-850/50 p-7 sm:p-8">
              <div aria-hidden="true" className="hazard-stripes absolute inset-x-0 top-0 h-1.5 opacity-70" />
              <span className="grid size-12 place-items-center rounded-xl bg-white/[0.04] text-safety-400 ring-1 ring-white/10">
                <GraduationCap aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">{t.certifications.learningTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-400">{t.certifications.learningText}</p>
              <div aria-hidden="true" className="mt-10 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-1/3 animate-progress rounded-full bg-gradient-to-r from-safety-600 to-safety-400 motion-reduce:animate-none" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
