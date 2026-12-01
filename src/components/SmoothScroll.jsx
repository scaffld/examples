import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ScrollContext } from '../lib/scrollContext.js'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js'

gsap.registerPlugin(ScrollTrigger)

const HEADER_OFFSET = 0

/** Moves keyboard/screen-reader focus to the section we scrolled to. */
const focusSection = (el) => {
  if (!el) return
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

export const SmoothScroll = ({ children }) => {
  const reduced = usePrefersReducedMotion()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (reduced) return undefined

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const api = useMemo(
    () => ({
      scrollToId: (id) => {
        const el = document.getElementById(id)
        if (!el) return
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: HEADER_OFFSET, onComplete: () => focusSection(el) })
        } else {
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
          focusSection(el)
        }
      },
      lock: () => {
        lenisRef.current?.stop()
        document.documentElement.classList.add('is-locked')
      },
      unlock: () => {
        lenisRef.current?.start()
        document.documentElement.classList.remove('is-locked')
      },
    }),
    [reduced],
  )

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>
}
