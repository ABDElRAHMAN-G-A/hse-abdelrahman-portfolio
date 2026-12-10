import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, ShieldCheck } from 'lucide-react'
import HeroVisual from '../three/HeroVisual'
import ButtonLink from '../ui/Button'
import { useLanguage } from '../../i18n/context'
import { profile } from '../../data/profile'
import { asset } from '../../lib/asset'

const EASE = [0.16, 1, 0.3, 1]

/** One line of the hero title, revealed letter by letter. */
function TitleLine({ text, delay, className = '' }) {
  return (
    <span className={`block ${className}`} style={{ perspective: '600px' }}>
      {[...text].map((char, i) => (
        <m.span
          key={`${char}-${i}`}
          className="inline-block will-change-transform"
          style={{ transformOrigin: '50% 100%' }}
          initial={{ opacity: 0, y: '0.45em', rotateX: -75, filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: '0em', rotateX: 0, filter: 'blur(0px)' }}
          transition={{ delay: delay + i * 0.045, duration: 1.1, ease: EASE }}
        >
          {char === ' ' ? ' ' : char}
        </m.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const { t, pick } = useLanguage()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])

  const slogan = pick(profile.slogan)
  const [first, ...rest] = profile.brand.split(' ')

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* ---------- Background layers ---------- */}
      <m.div
        aria-hidden="true"
        style={{ y: gridY }}
        className="absolute inset-0 -z-30 bg-grid [mask-image:radial-gradient(ellipse_85%_75%_at_60%_35%,#000_25%,transparent_80%)]"
      />
      <m.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="absolute -top-56 start-[-15%] -z-30 size-[38rem] rounded-full bg-safety-500/10 blur-[140px]"
      />

      <HeroVisual className="absolute inset-x-0 top-10 -z-20 h-[46svh] sm:top-12 sm:h-[60svh] lg:top-0 lg:inset-y-0 lg:start-auto lg:end-[-4%] lg:h-full lg:w-[60%]" />

      {/* Legibility gradients */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-ink-900 from-55% via-ink-900/80 to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 start-0 -z-10 hidden w-[55%] bg-gradient-to-r from-ink-900 via-ink-900/70 to-transparent lg:block rtl:bg-gradient-to-l"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink-900 to-transparent"
      />

      {/* ---------- Content ---------- */}
      <m.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-16 pt-[40svh] sm:px-8 sm:pb-24 sm:pt-[44svh] lg:justify-center lg:pb-16 lg:pt-28"
      >
        <m.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: EASE }}
          className="eyebrow flex items-center gap-3 text-safety-400"
        >
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-safety-500 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-safety-500" />
          </span>
          {t.hero.eyebrow}
        </m.p>

        <h1 id="hero-title" className="relative mt-5 sm:mt-6">
          <span className="sr-only">{profile.brand}</span>
          <span
            aria-hidden="true"
            dir="ltr"
            className="keep-tracking relative block font-brand text-[clamp(2.6rem,10vw,5rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em] lg:text-[clamp(5rem,7.3vw,8.25rem)] rtl:text-right"
          >
            <TitleLine text={first} delay={0.25} className="text-safety-500 text-glow" />
            <TitleLine text={rest.join(' ')} delay={0.42} className="text-white" />
            {/* Cinematic scan line */}
            <m.span
              className="pointer-events-none absolute inset-y-[-8%] w-[2px] bg-safety-300 shadow-[0_0_24px_6px_rgba(255,106,0,0.65)]"
              initial={{ left: '0%', opacity: 0 }}
              animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
              transition={{ delay: 0.35, duration: 1.6, ease: 'easeInOut' }}
            />
          </span>
        </h1>

        <m.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.8, ease: EASE }}
          className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-base font-semibold text-white sm:mt-6 sm:text-xl"
        >
          <span>{pick(profile.name)}</span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/25 sm:block" />
          <span className="font-medium text-steel-300">{pick(profile.role)}</span>
        </m.p>

        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-display text-base font-semibold text-steel-100 sm:text-lg">
          {slogan.map((line, i) => (
            <m.span
              key={line}
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 1.1 + i * 0.18, duration: 0.8, ease: EASE }}
              className="inline-flex items-baseline gap-2"
            >
              <span aria-hidden="true" className="font-mono text-[0.68rem] font-medium text-safety-500">
                0{i + 1}
              </span>
              <span className={i === slogan.length - 1 ? 'text-safety-400' : ''}>{line}</span>
            </m.span>
          ))}
        </p>

        <m.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45, duration: 0.8, ease: EASE }}
          className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-steel-300 sm:text-lg"
        >
          {t.hero.intro}
        </m.p>

        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8, ease: EASE }}
          className="mt-7 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center"
        >
          <ButtonLink href="#projects" icon={ArrowRight} iconFlip className="whitespace-nowrap px-5 sm:px-7">
            {t.hero.ctaPrimary}
          </ButtonLink>
          <ButtonLink
            href={asset(profile.cv.file)}
            download={profile.cv.downloadName}
            variant="secondary"
            icon={Download}
            className="whitespace-nowrap px-5 sm:px-7"
          >
            {t.hero.ctaSecondary}
          </ButtonLink>
        </m.div>

        <m.a
          href="#certifications"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.8 }}
          className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-safety-500/30 bg-safety-500/10 px-3.5 py-1.5 text-xs font-semibold text-safety-300 transition hover:border-safety-500/60 hover:bg-safety-500/20"
        >
          <ShieldCheck aria-hidden="true" className="size-4" />
          {t.hero.badge}
        </m.a>
      </m.div>

      {/* Scroll cue */}
      <m.a
        href="#about"
        aria-label={t.a11y.scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="group absolute bottom-10 end-8 hidden flex-col items-center gap-3 text-steel-400 transition-colors hover:text-safety-400 lg:flex"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">{t.hero.scroll}</span>
        <span className="relative h-16 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scan bg-safety-500 motion-reduce:animate-none" />
        </span>
      </m.a>
    </section>
  )
}
