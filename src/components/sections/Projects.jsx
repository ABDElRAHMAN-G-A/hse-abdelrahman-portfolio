import { useState } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight, CircleCheck, X } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import Dialog from '../ui/Dialog'
import { ButtonContent } from '../ui/Button'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { useLanguage } from '../../i18n/context'
import { projects } from '../../data/projects'
import { asset } from '../../lib/asset'
import { useMediaQuery } from '../../lib/hooks'
import { buttonClass } from '../../lib/ui'

function ProjectCard({ project, index, onOpen }) {
  const { t, pick } = useLanguage()
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduceMotion = useReducedMotion()
  const tilt = canHover && !reduceMotion

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 220, damping: 22 })
  const springY = useSpring(rotateY, { stiffness: 220, damping: 22 })

  const handleMove = (event) => {
    if (!tilt) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 9)
    rotateX.set(-py * 9)
  }
  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const Icon = project.icon
  const title = pick(project.title)

  return (
    <div className="h-full [perspective:1100px]">
      <m.div
        style={{ rotateX: springX, rotateY: springY }}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="h-full [transform-style:preserve-3d]"
      >
        <SpotlightCard as="article" className="group flex h-full flex-col overflow-hidden">
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
            <img
              src={asset(project.image)}
              alt=""
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/10 to-transparent"
            />
            <span className="absolute start-4 top-4 rounded-full border border-white/15 bg-ink-950/70 px-3 py-1 text-[0.7rem] font-semibold text-steel-100 backdrop-blur-md">
              {pick(project.category)}
            </span>
            <span
              aria-hidden="true"
              className="absolute end-5 top-3 font-brand text-4xl font-bold leading-none text-white/15 transition-colors duration-500 group-hover:text-safety-500/40"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-safety-500/10 text-safety-400 ring-1 ring-safety-500/20 transition group-hover:bg-safety-500 group-hover:text-ink-950">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="font-display text-xl font-semibold leading-snug text-white">{title}</h3>
            </div>
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-steel-400">{pick(project.description)}</p>
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-semibold text-safety-400 transition-colors after:absolute after:inset-0 after:z-[3] after:rounded-2xl after:content-[''] hover:text-safety-300"
            >
              {t.projects.viewDetails}
              <span className="sr-only">: {title}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              />
            </button>
          </div>
        </SpotlightCard>
      </m.div>
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const { t, pick } = useLanguage()
  // Keep the last project rendered while the dialog animates out.
  const [shown, setShown] = useState(project)
  if (project && project !== shown) setShown(project)
  const current = project ?? shown

  const goToContact = (event) => {
    event.preventDefault()
    onClose()
    window.setTimeout(() => {
      const target = document.getElementById('contact')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      target?.focus({ preventScroll: true })
    }, 80)
  }

  return (
    <Dialog open={Boolean(project)} onClose={onClose} labelledBy="project-dialog-title" className="max-w-3xl">
      {current && (
        <>
          <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
            <img
              src={asset(current.image)}
              alt={`${t.projects.imageAlt} ${pick(current.title)}`}
              width="800"
              height="500"
              className="size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/20 to-transparent"
            />
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              aria-label={t.projects.close}
              className="absolute end-4 top-4 grid size-11 place-items-center rounded-full border border-white/15 bg-ink-950/70 text-white backdrop-blur-md transition hover:border-safety-500 hover:text-safety-400"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="p-6 sm:p-10">
            <p className="eyebrow text-safety-400">{pick(current.category)}</p>
            <h2 id="project-dialog-title" className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              {pick(current.title)}
            </h2>
            <p className="mt-4 leading-relaxed text-steel-300">{pick(current.description)}</p>
            <h3 className="eyebrow mt-8 text-steel-400">{t.projects.topics}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {current.topics.map((topic) => (
                <li
                  key={topic.en}
                  className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm leading-relaxed text-steel-200"
                >
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-safety-500" />
                  <span>{pick(topic)}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={goToContact} className={buttonClass('primary', 'mt-8')}>
              <ButtonContent variant="primary" icon={ArrowRight} iconFlip>
                {t.projects.contactCta}
              </ButtonContent>
            </a>
          </div>
        </>
      )}
    </Dialog>
  )
}

export default function Projects() {
  const { t } = useLanguage()
  const [selectedId, setSelectedId] = useState(null)
  const selected = projects.find((p) => p.id === selectedId) ?? null

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-[-10%] top-1/3 size-[30rem] rounded-full bg-safety-500/[0.07] blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          subtitle={t.projects.subtitle}
          id="projects-title"
        />
        <Stagger as="ul" stagger={0.08} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <StaggerItem as="li" key={project.id}>
              <ProjectCard project={project} index={i} onOpen={() => setSelectedId(project.id)} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      <ProjectDialog project={selected} onClose={() => setSelectedId(null)} />
    </section>
  )
}
