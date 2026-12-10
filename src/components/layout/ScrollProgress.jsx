import { m, useScroll, useSpring } from 'framer-motion'

/** Thin orange reading-progress bar at the very top of the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-safety-600 via-safety-500 to-safety-300 shadow-[0_0_12px_rgba(255,106,0,0.9)] rtl:origin-right"
    />
  )
}
