import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { useLanguage } from '../../i18n/context'
import { skills } from '../../data/skills'

function SkillCard({ skill, index }) {
  const { pick } = useLanguage()
  const Icon = skill.icon
  return (
    <SpotlightCard
      as="article"
      className="group relative flex h-full gap-4 overflow-hidden p-5 transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:block sm:p-6"
    >
      <div className="flex shrink-0 items-start justify-between sm:mb-6">
        <span className="grid size-11 place-items-center rounded-xl border border-safety-500/25 bg-safety-500/10 text-safety-400 transition-all duration-500 group-hover:border-safety-500 group-hover:bg-safety-500 group-hover:text-ink-950 group-hover:shadow-[0_0_30px_-4px_rgba(255,106,0,0.8)] sm:size-12">
          <Icon
            aria-hidden="true"
            className="size-5 transition-transform duration-500 group-hover:scale-110 sm:size-6"
            strokeWidth={1.75}
          />
        </span>
        <span
          aria-hidden="true"
          className="hidden font-mono text-xs text-steel-500 transition-colors group-hover:text-safety-500 sm:inline"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold leading-snug text-white">{pick(skill.title)}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-steel-400 sm:mt-2.5">{pick(skill.text)}</p>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-safety-500 via-safety-400 to-transparent transition-transform duration-700 group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l"
      />
    </SpotlightCard>
  )
}

export default function Skills() {
  const { t } = useLanguage()
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_20%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          subtitle={t.skills.subtitle}
          id="skills-title"
        />
        <Stagger as="ul" stagger={0.05} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skills.map((skill, i) => (
            <StaggerItem
              as="li"
              key={skill.id}
              className={i === skills.length - 1 && skills.length % 3 === 1 ? 'lg:col-start-2 xl:col-start-auto' : ''}
            >
              <SkillCard skill={skill} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
