import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { ShieldCheck, Target, Users, Factory, Eye, ShieldAlert, HeartPulse } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import AnimatedCounter from '../ui/AnimatedCounter'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { useLanguage } from '../../i18n/context'
import { profile } from '../../data/profile'
import { stats } from '../../data/stats'
import { asset } from '../../lib/asset'

const FOCUS_ICONS = [ShieldCheck, Target, Users, Factory]
const PILLAR_ICONS = [Eye, ShieldAlert, HeartPulse]

function Corner({ className }) {
  return <span aria-hidden="true" className={`absolute size-6 border-safety-500 ${className}`} />
}

function PortraitCard() {
  const { t, pick } = useLanguage()
  return (
    <figure className="relative mx-auto w-full max-w-md">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-800 shadow-2xl shadow-black/50">
        <img
          src={asset(profile.photo)}
          alt={profile.photoIsPlaceholder ? t.about.photoAlt : t.about.photoAltReal}
          width="800"
          height="1000"
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
        {/* Scanner sweep */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 animate-scan bg-[linear-gradient(to_bottom,transparent_44%,rgba(255,106,0,0.16)_50%,transparent_56%)] motion-reduce:hidden" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950 via-ink-950/75 to-transparent"
        />
        <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <p className="font-display text-2xl font-semibold text-white">{pick(profile.name)}</p>
          <p className="mt-1 text-sm text-steel-300">{pick(profile.role)}</p>
          <a
            href="#certifications"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-safety-500/40 bg-safety-500/15 px-3 py-1.5 text-xs font-semibold text-safety-300 transition hover:bg-safety-500/25"
          >
            <ShieldCheck aria-hidden="true" className="size-4" />
            {t.hero.badge}
          </a>
        </figcaption>
      </div>

      <Corner className="-start-2 -top-2 rounded-ss-lg border-s-2 border-t-2" />
      <Corner className="-end-2 -top-2 rounded-se-lg border-e-2 border-t-2" />
      <Corner className="-bottom-2 -start-2 rounded-es-lg border-b-2 border-s-2" />
      <Corner className="-bottom-2 -end-2 rounded-ee-lg border-b-2 border-e-2" />

      <div
        aria-hidden="true"
        className="absolute -end-3 top-8 hidden rounded-2xl border border-white/10 bg-ink-850/90 px-4 py-3 shadow-xl shadow-black/40 backdrop-blur-md sm:block lg:-end-6"
      >
        <p className="keep-tracking font-brand text-xs font-bold tracking-[0.3em] text-safety-500">HSE</p>
        <p className="mt-1 text-xs text-steel-200">{t.hero.eyebrow}</p>
      </div>
    </figure>
  )
}

export default function About() {
  const { t, pick } = useLanguage()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  const glowY = useTransform(scrollYProgress, [0, 1], ['-25%', '25%'])

  // Static class names so Tailwind can detect them.
  const statColumns =
    { 1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }[stats.length] ?? 'sm:grid-cols-2 lg:grid-cols-4'

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <m.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute end-[-15%] top-1/4 size-[32rem] rounded-full bg-safety-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <m.div style={{ y: photoY }}>
              <PortraitCard />
            </m.div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeading index="01" eyebrow={t.about.eyebrow} title={t.about.title} id="about-title" />
            <Reveal className="mt-8">
              <p className="border-s-2 border-safety-500 bg-safety-500/[0.06] py-4 pe-4 ps-5 text-base font-medium leading-relaxed text-steel-100 sm:py-5 sm:pe-6 sm:ps-6 sm:text-lg">
                {t.about.summary}
              </p>
            </Reveal>
            <Reveal as="p" className="mt-8 text-lg font-medium leading-relaxed text-steel-100 sm:text-xl">
              {t.about.lead}
            </Reveal>
            {t.about.body.map((paragraph) => (
              <Reveal as="p" key={paragraph.slice(0, 24)} className="mt-5 leading-relaxed text-steel-300">
                {paragraph}
              </Reveal>
            ))}

            <h3 className="eyebrow mt-12 text-steel-400">{t.about.focusTitle}</h3>
            <Stagger as="ul" className="mt-5 grid gap-4 sm:grid-cols-2">
              {t.about.focus.map((item, i) => {
                const Icon = FOCUS_ICONS[i % FOCUS_ICONS.length]
                return (
                  <StaggerItem as="li" key={item.title}>
                    <SpotlightCard className="group h-full p-5">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-safety-500/10 text-safety-400 ring-1 ring-safety-500/20 transition group-hover:bg-safety-500 group-hover:text-ink-950">
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <h4 className="font-display font-semibold text-white">{item.title}</h4>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-steel-400">{item.text}</p>
                    </SpotlightCard>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        </div>

        {/* ---------- Real, editable counters ---------- */}
        <div className="mt-20 sm:mt-28">
          <h3 className="eyebrow text-steel-400">{t.about.statsTitle}</h3>
          <Stagger
            as="dl"
            className={`mt-6 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] ${statColumns}`}
          >
            {stats.map((stat) => {
              const label = typeof pick(stat.label) === 'function' ? pick(stat.label)(stat.value) : pick(stat.label)
              return (
                <StaggerItem key={stat.id} className="group relative flex flex-col-reverse bg-ink-850 p-8 sm:p-10">
                  <dt className="mt-3 text-sm font-medium text-steel-300">{label}</dt>
                  <dd className="font-display text-6xl font-bold leading-none text-white sm:text-7xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="transition-colors group-hover:text-safety-400"
                    />
                  </dd>
                  <span
                    aria-hidden="true"
                    className="absolute start-8 top-0 h-0.5 w-10 bg-safety-500 shadow-[0_0_12px_rgba(255,106,0,0.9)] transition-all duration-500 group-hover:w-24 sm:start-10"
                  />
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>

        {/* ---------- Philosophy pillars (the slogan) ---------- */}
        <div className="mt-20 sm:mt-28">
          <h3 className="eyebrow text-steel-400">{t.about.pillarsTitle}</h3>
          <div className="relative mt-8">
            <span
              aria-hidden="true"
              className="absolute inset-x-[16%] top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-safety-500/50 to-transparent md:block"
            />
            <Stagger as="ol" className="relative grid gap-5 md:grid-cols-3" stagger={0.12}>
              {t.about.pillars.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length]
                return (
                  <StaggerItem as="li" key={pillar.title}>
                    <SpotlightCard className="group h-full p-7">
                      <div className="flex items-center justify-between">
                        <span className="relative grid size-12 place-items-center rounded-full border border-safety-500/40 bg-ink-900 font-mono text-sm font-semibold text-safety-400 shadow-[0_0_24px_-4px_rgba(255,106,0,0.5)]">
                          0{i + 1}
                        </span>
                        <Icon
                          aria-hidden="true"
                          className="size-6 text-steel-500 transition-colors duration-500 group-hover:text-safety-400"
                        />
                      </div>
                      <h4 className="mt-6 font-display text-xl font-semibold text-white">{pillar.title}</h4>
                      <p className="mt-3 text-sm leading-relaxed text-steel-400">{pillar.text}</p>
                    </SpotlightCard>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}
