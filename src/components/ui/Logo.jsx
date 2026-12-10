/** Hexagon + hard-hat brand mark. */
export function LogoMark({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-hex" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffb066" />
          <stop offset="1" stopColor="#ff6a00" />
        </linearGradient>
      </defs>
      <path
        d="M20 2.6 35.1 11.3v17.4L20 37.4 4.9 28.7V11.3Z"
        fill="rgba(255,106,0,0.08)"
        stroke="url(#logo-hex)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12.6 24.4a7.4 7.4 0 0 1 14.8 0Z" fill="#ff6a00" />
      <path d="M18.9 17.2h2.2v7.2h-2.2z" fill="#0a0a0b" opacity="0.55" />
      <path d="M10.4 26h19.2" stroke="#ff8a2b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/** Full wordmark — always Latin, left-to-right, in every language. */
export default function Logo({ className = '' }) {
  return (
    <span dir="ltr" className={`inline-flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <LogoMark className="size-8 shrink-0 sm:size-9" />
      <span className="keep-tracking whitespace-nowrap font-brand text-[0.78rem] font-bold leading-none tracking-[0.08em] text-white min-[400px]:text-[0.88rem] sm:text-base sm:tracking-[0.12em]">
        <span className="text-safety-500">HSE</span> ABD EL RAHMAN
      </span>
    </span>
  )
}
