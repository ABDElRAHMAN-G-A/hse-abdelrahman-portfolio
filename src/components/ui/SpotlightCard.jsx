/**
 * Card with a cursor-following orange border glow (see `.spotlight` in index.css).
 * Works with any element via `as`.
 */
export default function SpotlightCard({ as: Tag = 'div', className = '', children, onPointerMove, ...rest }) {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
    onPointerMove?.(event)
  }

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={`spotlight rounded-2xl border border-white/[0.07] bg-gradient-to-b from-ink-750/80 to-ink-850/80 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
