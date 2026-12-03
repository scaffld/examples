/**
 * Public-service / corporate template: a single-page site for an infrastructure,
 * engineering or public-service organization. Ported from the standalone
 * "publicservice" project; business details come from the URL (see config/content.js).
 */
import { useRef } from 'react'
import { Footer } from './components/Footer.jsx'
import { Navbar } from './components/Navbar.jsx'
import { useScrollAnimations } from './hooks/useScrollAnimations.js'
import { HomePage } from './sections/HomePage.jsx'
import './publicservice.css'

const PublicService = () => {
  const mainRef = useRef(null)
  useScrollAnimations(mainRef)

  return (
    <>
      <Navbar />
      <main ref={mainRef} id="main" tabIndex={-1} className="focus:outline-none">
        <HomePage />
      </main>
      <Footer />
    </>
  )
}

export default PublicService
