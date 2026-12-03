/**
 * Wedding invitation service template: a one-page landing for a studio that
 * sells digital wedding invitations (designs, packages, process, FAQ, WhatsApp
 * inquiry form). Ported from a Vue landing page; every image is drawn in code.
 */
import './theme.css'
import './sections.css'
import './extras.css'
import { useEffect, useState } from 'react'
import { siteConfig } from '../../config/siteConfig.js'
import { DemoRibbon } from '../shared/parts.jsx'
import { brand, contact } from './content.js'
import { scrollToHash, ScrollTrigger, startSmoothScroll, stopSmoothScroll, waProps } from './lib.js'
import { LineIcon } from './components/art.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Gallery from './components/Gallery.jsx'
import Packages from './components/Packages.jsx'
import Exclusive from './components/Exclusive.jsx'
import { Contact, Faq, FeatureGrid, Footer, HowItWorks, Occasions } from './components/Sections.jsx'

// In-page anchors scroll smoothly (through Lenis when active).
const onClick = (event) => {
  const link = event.target.closest?.('a[href^="#"]')
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey) return
  const hash = link.getAttribute('href')
  if (hash.length > 1 && document.querySelector(hash)) {
    event.preventDefault()
    scrollToHash(hash)
  }
}

const WeddingTemplate = () => {
  const [showFloat, setShowFloat] = useState(false)

  useEffect(() => {
    startSmoothScroll()
    const onScroll = () => {
      const section = document.getElementById('contact')
      const nearContact = section && section.getBoundingClientRect().top < window.innerHeight * 0.8
      setShowFloat(window.scrollY > window.innerHeight * 0.9 && !nearContact)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    // Layout settles once fonts arrive; re-measure the scroll triggers.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const timer = window.location.hash ? setTimeout(() => scrollToHash(window.location.hash), 300) : null
    return () => {
      stopSmoothScroll()
      window.removeEventListener('scroll', onScroll)
      clearTimeout(timer)
    }
  }, [])

  return (
    // Clicks on in-page links are delegated here; the links themselves stay keyboard-accessible.
    <div className="wd" onClick={onClick}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Intro />
        <Gallery />
        <Packages />
        <Exclusive />
        <HowItWorks />
        <FeatureGrid />
        <Occasions />
        <Faq />
        <Contact />
      </main>
      <Footer year={siteConfig.year} />
      <DemoRibbon />

      {contact.whatsapp && (
        <a {...waProps()} className="float-wa" data-hidden={!showFloat} aria-label={`Chat with ${brand.name} on WhatsApp`} tabIndex={showFloat ? 0 : -1}>
          <LineIcon name="whatsapp" size={24} />
        </a>
      )}
    </div>
  )
}

export default WeddingTemplate
