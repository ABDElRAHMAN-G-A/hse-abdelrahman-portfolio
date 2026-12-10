import { LazyMotion, MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/layout/ScrollProgress'
import Marquee from './components/ui/Marquee'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Certifications from './components/sections/Certifications'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import { useLanguage } from './i18n/context'

// Animation features are fetched in a separate chunk after first render.
const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

export default function App() {
  const { t } = useLanguage()

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-safety-500 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink-950"
        >
          {t.a11y.skip}
        </a>

        {/* Film-grain texture over the whole page */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] bg-noise opacity-[0.025]" />

        <ScrollProgress />
        <Navbar />

        <main id="main" tabIndex={-1} className="relative overflow-x-clip focus:outline-none">
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Certifications />
          <Experience />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
