import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import { useSmoothScroll, ScrollTrigger } from '../motion.js'

const NAV_OFFSET = -96

const Layout = ({ ribbon }) => {
  const { pathname, hash } = useLocation()
  const lastPath = useRef(null)
  useSmoothScroll()

  // New page: start at the top. With a #hash: glide to that section (e.g. /contact#book).
  useEffect(() => {
    const lenis = window.__lenis
    const newPage = lastPath.current !== pathname
    lastPath.current = pathname

    let frame
    // Lazy pages may not be in the DOM yet, so look for the target for up to ~1s.
    const seek = (tries) => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!target) {
        if (tries > 0) frame = requestAnimationFrame(() => seek(tries - 1))
        return
      }
      if (lenis) lenis.scrollTo(target, { offset: NAV_OFFSET, duration: 1.4 })
      else target.scrollIntoView({ block: 'start' })
    }

    frame = requestAnimationFrame(() => {
      if (newPage) {
        if (lenis) lenis.scrollTo(0, { immediate: true })
        else window.scrollTo(0, 0)
        ScrollTrigger.refresh()
      }
      if (hash) seek(60)
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return (
    <div className="min-h-[100dvh] bg-bg text-ink">
      <Nav />
      <Outlet />
      <Footer />
      {ribbon}
    </div>
  )
}

export default Layout
