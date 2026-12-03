/**
 * Portfolio template: a one-page creative portfolio (hero, filterable works,
 * awards, about, partners, contact). All copy is placeholder content in
 * ./content.js; name, email and phone come from the URL.
 */
import './portfolio.css'
import { useEffect } from 'react'
import { About, Awards, Contact, LetsTalk, Partners } from './components/Sections.jsx'
import { Hero, Navigation } from './components/Top.jsx'
import { Works } from './components/Works.jsx'
import { ScrollTrigger, startSmoothScroll } from './lib.js'

const PortfolioTemplate = () => {
  useEffect(() => {
    const stop = startSmoothScroll()
    // Fonts change line lengths; re-measure scroll positions once they are in.
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    return stop
  }, [])

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Works />
        <LetsTalk />
        <Awards />
        <About />
        <Partners />
        <Contact />
      </main>
    </>
  )
}

export default PortfolioTemplate
