import { useEffect, useRef, useState } from 'react'
import { createHeroScene } from './createHeroScene'

/**
 * Mounts the Three.js hero scene. Rendering pauses automatically when the
 * hero is off-screen or the tab is hidden, and stays static for users who
 * prefer reduced motion. Calls `onFail` if WebGL is unavailable.
 */
export default function HeroScene({ onFail }) {
  const containerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    // A fresh canvas per mount avoids re-using a disposed WebGL context.
    const canvas = document.createElement('canvas')
    canvas.className = 'block h-full w-full'
    canvas.setAttribute('aria-hidden', 'true')
    container.appendChild(canvas)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lowPower = window.matchMedia('(max-width: 767px)').matches || (navigator.hardwareConcurrency || 8) <= 4

    let scene
    try {
      scene = createHeroScene(canvas, { reducedMotion, lowPower })
    } catch (error) {
      console.warn('[HeroScene] WebGL unavailable, showing fallback.', error)
      canvas.remove()
      onFail?.()
      return undefined
    }

    let inView = true
    const sync = () => scene.setActive(inView && document.visibilityState === 'visible')

    const resizeObserver = new ResizeObserver(() => scene.resize())
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        sync()
      },
      { threshold: 0.01 },
    )
    intersectionObserver.observe(container)
    document.addEventListener('visibilitychange', sync)
    sync()

    const frame = requestAnimationFrame(() => setVisible(true))

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', sync)
      scene.dispose()
      canvas.remove()
    }
  }, [onFail])

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 transition-opacity duration-[1800ms] ease-out ${visible ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
