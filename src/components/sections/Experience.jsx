import { Building2, MapPin, CalendarDays, CircleCheck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { useLanguage } from '../../i18n/context'
import { experience, approach } from '../../data/experience'
import { skills } from '../../data/skills'

function ExperienceCard({ item }) {
  const { t, pick } = useLanguage()
  const tags = (item.tags ?? []).map((id) => skills.find((s) => s.id === id)).filter(Boolean)

  return (
    <li className="relative ps-10 sm:ps-12">
      <span
        aria-hidden="true"
        className="absolute start-0 top-8 grid size-6 place-items-center rounded-full border border-safety-500/50 bg-ink-900"
      >
        <span className="size-2 animate-pulse-soft rounded-full bg-safety-500 shadow-[0_0_12px_rgba(255,106,0,0.9)] motion-reduce:animate-none" />
      </span>
      <Reveal>
        <SpotlightCard as="article" className="p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">{pick(item.role)}</h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-steel-300">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 aria-hidden="true" className="size-4 text-safety-500" />
                  {pick(item.company)}
                </span>
                {item.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-4 text-safety-500" />
                    {pick(item.location)}
                  </span>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
              {item.current && (
                <span className="rounded-full bg-safety-500 px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-ink-950">
                  {t.experience.current}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-steel-300">
                <CalendarDays aria-hidden="true" className="size-3.5" />
                {pick(item.period)}
              </span>
            </div>
          </div>

          {item.summary && <p className="mt-6 leading-relaxed text-steel-300">{pick(item.summary)}</p>}

          {item.responsibilities?.length > 0 && (
            <>
              <h4 className="eyebrow mt-8 text-steel-400">{t.experience.responsibilities}</h4>
              <ul className="mt-4 space-y-3">
                {item.responsibilities.map((r) => (
                  <li key={r.en} className="flex gap-3 text-sm leading-relaxed text-steel-200">
                    <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-safety-500" />
                    <span>{pick(r)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {tags.length > 0 && (
            <>
              <h4 className="eyebrow mt-8 text-steel-400">{t.experience.skills}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tags.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <li
                      key={skill.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-steel-200"
                    >
                      <Icon aria-hidden="true" className="size-3.5 text-safety-400" />
                      {pick(skill.title)}
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </SpotlightCard>
      </Reveal>
    </li>
  )
}

function Approach() {
  const { t, pick } = useLanguage()
  return (
    <Reveal
      delay={0.1}
      className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-850/60 p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -end-24 size-64 rounded-full bg-safety-500/10 blur-3xl"
      />
      <h3 className="font-display text-xl font-semibold text-white">{t.experience.approachTitle}</h3>
      <p className="mt-2 text-sm text-steel-400">{t.experience.approachSubtitle}</p>
      <div className="relative mt-8">
        <span
          aria-hidden="true"
          className="absolute bottom-3 start-[19px] top-3 w-px bg-gradient-to-b from-safety-500 via-safety-500/30 to-transparent"
        />
        <Stagger as="ol" stagger={0.1} className="relative space-y-6">
          {approach.map((step, i) => (
            <StaggerItem as="li" key={step.id} className="group relative flex gap-4">
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-safety-500/40 bg-ink-900 font-mono text-xs font-semibold text-safety-400 transition group-hover:bg-safety-500 group-hover:text-ink-950">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h4 className="font-display font-semibold text-white">{pick(step.title)}</h4>
                <p className="mt-1 text-sm leading-relaxed text-steel-400">{pick(step.text)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Reveal>
  )
}

export default function Experience() {
  const { t } = useLanguage()
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_30%_50%,#000_20%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          subtitle={t.experience.subtitle}
          id="experience-title"
        />
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-7">
            <span
              aria-hidden="true"
              className="absolute bottom-0 start-[11px] top-8 w-px bg-gradient-to-b from-safety-500/60 via-white/10 to-transparent"
            />
            <ol className="relative space-y-8">
              {experience.map((item) => (
                <ExperienceCard key={item.id} item={item} />
              ))}
            </ol>
          </div>
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <Approach />
          </aside>
        </div>
      </div>
    </section>
  )
}
