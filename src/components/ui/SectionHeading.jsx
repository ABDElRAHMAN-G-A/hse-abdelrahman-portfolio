import { Reveal } from './Reveal'

/** Consistent section header: numbered eyebrow, title and optional subtitle. */
export default function SectionHeading({ index, eyebrow, title, subtitle, id, align = 'start', className = '' }) {
  const centered = align === 'center'
  return (
    <header className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal as="p" className={`eyebrow flex items-center gap-3 text-safety-400 ${centered ? 'justify-center' : ''}`}>
        <span
          aria-hidden="true"
          className="h-px w-10 bg-gradient-to-r from-safety-500 to-safety-500/0 rtl:bg-gradient-to-l"
        />
        {index && (
          <span aria-hidden="true" className="font-mono text-safety-500">
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="mt-5 font-display text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance"
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal as="p" delay={0.16} className="mt-5 text-base leading-relaxed text-steel-300 sm:text-lg text-pretty">
          {subtitle}
        </Reveal>
      )}
    </header>
  )
}
