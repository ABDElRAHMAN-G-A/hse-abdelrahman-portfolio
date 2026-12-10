const base =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ease-out focus-visible:outline-offset-4 sm:text-[0.95rem]'

const variants = {
  primary:
    'bg-safety-500 text-ink-950 shadow-[0_10px_40px_-10px_rgba(255,106,0,0.7)] hover:bg-safety-400 hover:shadow-[0_14px_50px_-8px_rgba(255,106,0,0.85)] hover:-translate-y-0.5',
  secondary:
    'border border-white/15 bg-white/[0.03] text-white backdrop-blur-md hover:border-safety-500/60 hover:bg-safety-500/10 hover:-translate-y-0.5',
}

/** Class list for button-styled links and buttons. */
export function buttonClass(variant = 'primary', extra = '') {
  return `${base} ${variants[variant] ?? variants.primary} ${extra}`
}
