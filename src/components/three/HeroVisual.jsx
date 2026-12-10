import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { HardHat } from 'lucide-react'

// Three.js is split into its own chunk and loaded after first paint.
const HeroScene = lazy(() => import('./HeroScene'))

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative grid size-64 place-items-center sm:size-80">
        <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-safety-500/40" />
        <div className="absolute inset-8 rounded-full border border-safety-500/25" />
        <div className="absolute inset-16 rounded-full bg-safety-500/10 blur-2xl" />
        <HardHat
          className="relative size-28 text-safety-500 drop-shadow-[0_0_30px_rgba(255,106,0,0.7)]"
          strokeWidth={1.25}
        />
      </div>
    </div>
  )
}

export default function HeroVisual({ className = '' }) {
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const handleFail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    // Defer the 3D scene until the browser is idle so text paints first.
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 1200 })
      return () => window.cancelIdleCallback(id)
    }
    const id = window.setTimeout(() => setReady(true), 300)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      {/* Ambient glow behind the model (also visible while it loads) */}
      <div className="absolute start-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-safety-500/15 blur-[90px] rtl:translate-x-1/2" />
      {failed ? (
        <Fallback />
      ) : (
        ready && (
          <Suspense fallback={null}>
            <HeroScene onFail={handleFail} />
          </Suspense>
        )
      )}
    </div>
  )
}
