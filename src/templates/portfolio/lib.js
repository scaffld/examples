import { useEffect, useState, useSyncExternalStore } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)
gsap.defaults({ ease: 'expo.out', duration: 1 })

export { gsap, ScrollTrigger, useGSAP }

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True on devices with a precise pointer that can hover (desktop mouse / trackpad). */
export const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

/* ---------------------------------------------------------- Smooth scroll */

let lenis = null

/** Starts Lenis and drives it from GSAP's ticker so ScrollTrigger stays in sync. */
export const startSmoothScroll = () => {
  if (lenis || prefersReducedMotion()) return () => {}
  const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1 })
  const tick = (time) => instance.raf(time * 1000)
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  lenis = instance
  return () => {
    gsap.ticker.remove(tick)
    instance.destroy()
    lenis = null
  }
}

export const scrollToTarget = (target) => {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, easing: (x) => 1 - Math.pow(1 - x, 4) })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'auto' })
    return
  }
  const element = typeof target === 'string' ? document.querySelector(target) : target
  element?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export const lockScroll = (locked) => {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
    return
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/* ------------------------------------------------------------------ Hooks */

export const useMediaQuery = (query) =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )

/** Returns an index that steps through 0..length-1 on a timer. */
export const useCycle = ({ length, interval, delay = 0, paused = false }) => {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (paused || length < 2) return undefined
    let intervalId
    const timeoutId = window.setTimeout(() => {
      setIndex((current) => (current + 1) % length)
      intervalId = window.setInterval(() => setIndex((current) => (current + 1) % length), interval)
    }, delay + interval)
    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
    }
  }, [length, interval, delay, paused])
  return index % Math.max(length, 1)
}

/** Id of the section crossing the middle of the viewport, or null. */
export const useActiveSection = (ids) => {
  const [active, setActive] = useState(null)
  const key = ids.join(',')
  useEffect(() => {
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
          else setActive((current) => (current === entry.target.id ? null : current))
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])
  return active
}

/** Reads `data-nav-theme` from the section under a fixed point, so fixed controls stay readable. */
export const useNavTheme = (probeY = 40) => {
  const [theme, setTheme] = useState('light')
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      for (const section of document.querySelectorAll('[data-nav-theme]')) {
        const { top, bottom } = section.getBoundingClientRect()
        if (top <= probeY && bottom > probeY) {
          setTheme(section.dataset.navTheme === 'dark' ? 'dark' : 'light')
          return
        }
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [probeY])
  return theme
}

/* ------------------------------------------------------------- Animations */

/**
 * Reveals every `[data-reveal]` inside `scope` as it enters the viewport.
 * "up" (default) rises and fades, "fade" only fades, "mask" wipes in from the bottom.
 */
export const useScrollReveal = (scope) => {
  useGSAP(
    () => {
      const targets = gsap.utils.toArray('[data-reveal]', scope.current)
      if (!targets.length) return
      if (prefersReducedMotion()) {
        gsap.set(targets, { clearProps: 'all', autoAlpha: 1 })
        return
      }
      targets.forEach((element) => {
        const kind = element.dataset.reveal
        if (kind === 'mask') gsap.set(element, { clipPath: 'inset(100% 0% 0% 0%)' })
        else gsap.set(element, { autoAlpha: 0, y: kind === 'fade' ? 0 : 48 })
      })
      ScrollTrigger.batch(targets, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => {
          const masks = batch.filter((element) => element.dataset.reveal === 'mask')
          const others = batch.filter((element) => element.dataset.reveal !== 'mask')
          if (others.length) gsap.to(others, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 })
          if (masks.length)
            gsap.to(masks, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', stagger: 0.1 })
        },
      })
    },
    { scope },
  )
}

/** `[data-split-reveal]` headings slide their characters up; `[data-parallax="n"]` layers drift n%. */
export const useSplitReveal = (scope) => {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray('[data-split-reveal]', scope.current).forEach((heading) => {
        const chars = heading.querySelectorAll('.split-char')
        gsap.set(chars, { yPercent: 175 })
        ScrollTrigger.create({
          trigger: heading,
          start: 'top 88%',
          once: true,
          onEnter: () => gsap.to(chars, { yPercent: 0, duration: 1.2, stagger: 0.03, ease: 'expo.out' }),
        })
      })
      gsap.utils.toArray('[data-parallax]', scope.current).forEach((layer) => {
        const amount = Number(layer.dataset.parallax)
        gsap.fromTo(
          layer,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope },
  )
}

/** yPercent that puts a glyph fully below its mask (glyphs are taller than the 0.74 line box). */
export const HIDDEN_OFFSET = 175
const CHAR_IN = { yPercent: 0, duration: 1.1, stagger: 0.028, ease: 'expo.out' }
const CHAR_OUT = { yPercent: -HIDDEN_OFFSET, duration: 0.7, stagger: 0.018, ease: 'expo.in' }
const HOLD_SECONDS = 3.2

/** Page-load entrance: greeting, first title, intro copy, signature and the explore bar. */
export const playHeroIntro = (root) => {
  const firstChars = root.querySelector('[data-title-variant="0"]')?.querySelectorAll('.split-char') ?? []
  return gsap
    .timeline({ delay: 0.15 })
    .from('[data-hero-nav]', { autoAlpha: 0, y: -16, duration: 1, stagger: 0.08 })
    .from('[data-hero-hi]', { yPercent: 110, duration: 1.1, stagger: 0.1 }, 0.1)
    .to(firstChars, CHAR_IN, 0.25)
    .from('[data-hero-signature]', { autoAlpha: 0, scale: 0.86, rotate: -6, duration: 2.2 }, 0.2)
    .from('[data-hero-copy]', { autoAlpha: 0, y: 32, duration: 1.2, stagger: 0.1 }, 0.7)
    .from('[data-hero-explore]', { yPercent: 100, duration: 1, ease: 'expo.inOut' }, 0.6)
}

/** Endless loop through every title variant after the first one has been revealed. */
export const loopHeroTitles = (root) => {
  const variants = gsap.utils.toArray('[data-title-variant]', root)
  if (variants.length < 2) return null
  const loop = gsap.timeline({ repeat: -1, delay: HOLD_SECONDS })
  variants.forEach((variant, index) => {
    const next = variants[(index + 1) % variants.length]
    loop
      .to(variant.querySelectorAll('.split-char'), CHAR_OUT)
      .set(variant.querySelectorAll('.split-char'), { yPercent: HIDDEN_OFFSET })
      .to(next.querySelectorAll('.split-char'), CHAR_IN, '-=0.25')
      .call(() => root.dispatchEvent(new CustomEvent('titlechange', { detail: (index + 1) % variants.length })))
      .to({}, { duration: HOLD_SECONDS })
  })
  return loop
}

/** Layers marked `data-depth` drift with the pointer; larger depth = more travel. */
export const bindPointerParallax = (root) => {
  const layers = gsap.utils.toArray('[data-depth]', root).map((element) => ({
    depth: Number(element.dataset.depth),
    x: gsap.quickTo(element, 'x', { duration: 1.6, ease: 'power3.out' }),
    y: gsap.quickTo(element, 'y', { duration: 1.6, ease: 'power3.out' }),
  }))
  const onMove = (event) => {
    const offsetX = event.clientX / window.innerWidth - 0.5
    const offsetY = event.clientY / window.innerHeight - 0.5
    layers.forEach((layer) => {
      layer.x(offsetX * 40 * layer.depth)
      layer.y(offsetY * 40 * layer.depth)
    })
  }
  root.addEventListener('pointermove', onMove)
  return () => root.removeEventListener('pointermove', onMove)
}
