import { Asterisk } from 'lucide-react'
import { skills } from '../../data/skills'
import { useLanguage } from '../../i18n/context'

/** Safety-tape style ticker of the skill names (decorative). */
export default function Marquee() {
  const { pick, t } = useLanguage()
  const items = [t.marquee, ...skills.map((s) => pick(s.title))]

  const row = (key) => (
    <ul key={key} className="flex shrink-0 items-center" aria-hidden={key === 'b' ? 'true' : undefined}>
      {items.map((label, i) => (
        <li key={`${key}-${i}`} className="flex items-center gap-6 pe-6">
          <span
            dir="auto"
            className="whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.18em] text-ink-950 sm:text-base"
          >
            {label}
          </span>
          <Asterisk aria-hidden="true" className="size-4 shrink-0 text-ink-950/70" strokeWidth={3} />
        </li>
      ))}
    </ul>
  )

  return (
    <div aria-hidden="true" className="relative z-20 -my-4 overflow-hidden py-6">
      <div
        dir="ltr"
        className="relative -mx-[5%] w-[110%] -rotate-[1.6deg] border-y-2 border-ink-950 bg-safety-500 py-3 shadow-[0_0_60px_-10px_rgba(255,106,0,0.6)] rtl:rotate-[1.6deg]"
      >
        <div className="marquee-track flex w-max animate-marquee motion-reduce:animate-none">
          {row('a')}
          {row('b')}
        </div>
      </div>
    </div>
  )
}
