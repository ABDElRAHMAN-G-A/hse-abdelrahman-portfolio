import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../i18n/context'

/**
 * Counts up from 0 to `value` when scrolled into view.
 * Screen readers always get the final value.
 */
export default function AnimatedCounter({ value, suffix = '', duration = 1.8, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()
  const { formatNumber } = useLanguage()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    const controls = animate(0, value, {
      duration: reduceMotion ? 0 : duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, value, duration, reduceMotion])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">
        {formatNumber(value)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {formatNumber(current)}
        {suffix}
      </span>
    </span>
  )
}
