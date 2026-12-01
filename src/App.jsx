import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { prefersReducedMotion } from './hooks/usePrefersReducedMotion.js'
import { useScrollAnimations } from './hooks/useScrollAnimations.js'
import { SmoothScroll } from './components/SmoothScroll.jsx'
import { Intro } from './components/Intro.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { About, Expertise, Mission, Projects, Values } from './components/Sections.jsx'
import { Services } from './components/Services.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'

// Dev-only URL builder; the dynamic import is dropped from production builds.
const DevConfigPanel = import.meta.env.DEV ? lazy(() => import('./components/DevConfigPanel.jsx')) : null

const INTRO_KEY = 'intro-seen'

/** Show the brand intro once per session, and never under reduced motion. */
const shouldPlayIntro = () => {
  if (prefersReducedMotion()) return false
  try {
    return !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return true
  }
}

const Page = () => {
  const mainRef = useRef(null)
  useScrollAnimations(mainRef)
  const [introActive, setIntroActive] = useState(shouldPlayIntro)
  const [heroReady, setHeroReady] = useState(() => !introActive)

  const onReveal = useCallback(() => setHeroReady(true), [])
  const onIntroDone = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* storage unavailable: intro simply plays again next time */
    }
    setIntroActive(false)
  }, [])

  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {introActive && <Intro onReveal={onReveal} onDone={onIntroDone} />}
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Hero ready={heroReady} />
        <About />
        <Mission />
        <Projects />
        <Expertise />
        <Services />
        <Values />
        <Contact />
      </main>
      <Footer />
      {DevConfigPanel && (
        <Suspense fallback={null}>
          <DevConfigPanel />
        </Suspense>
      )}
    </div>
  )
}

const App = () => (
  <SmoothScroll>
    <Page />
  </SmoothScroll>
)

export default App
