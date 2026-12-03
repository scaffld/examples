// WhatsApp links, the shared package/template selection, and the motion system
// (GSAP + ScrollTrigger + Lenis), ported from the Vue original.
import { useEffect, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import Lenis from 'lenis'
import { brand, contact } from './content.js'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const EASE = 'expo.out'
export { gsap, ScrollTrigger, SplitText }

/* ---------- WhatsApp ---------- */
// eslint-disable-next-line no-control-regex -- stripping control characters is the point
const clean = (value) => String(value ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim()

const formatDate = (iso) => {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return clean(iso)
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

export const inquiryMessage = ({ name, package: pkg, template, date, notes } = {}) => {
  const details = [
    ['Name', clean(name)],
    ['Package', clean(pkg)],
    ['Template', clean(template)],
    ['Wedding Date', formatDate(date)],
    ['Notes', clean(notes)],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)

  return [
    `Hello ${brand.name}! I'm interested in creating a digital wedding invitation.`,
    details.length ? details.join('\n') : '',
    "I'd like to know more about the process.",
  ]
    .filter(Boolean)
    .join('\n\n')
}

/** wa.me link, or the contact section while no number is set. */
export const whatsappLink = (inquiry) => {
  if (!contact.whatsapp) return '#contact'
  const base = `https://wa.me/${contact.whatsapp}`
  return inquiry ? `${base}?text=${encodeURIComponent(inquiryMessage(inquiry))}` : base
}

/** Props for a WhatsApp link: opens a new tab only when it leaves the page. */
export const waProps = (inquiry) => {
  const href = whatsappLink(inquiry)
  return href.startsWith('http') ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href }
}

/* ---------- shared selection ---------- */
// Choosing a template or package anywhere pre-fills the inquiry form.
let selection = { package: '', template: '' }
const listeners = new Set()

export const select = (next) => {
  selection = { ...selection, ...next }
  listeners.forEach((l) => l())
}

export const useSelection = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => selection,
  )

/* ---------- motion ---------- */
let lenis = null
const tick = (time) => lenis?.raf(time * 1000)

export const startSmoothScroll = () => {
  if (lenis || !window.matchMedia(MOTION_OK).matches) return
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
}

export const stopSmoothScroll = () => {
  gsap.ticker.remove(tick)
  lenis?.destroy()
  lenis = null
}

/** Pause / resume page scrolling (menus, dialogs). */
export const lockScroll = (locked) => {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Scroll to an in-page anchor such as "#packages", keeping the query string. */
export const scrollToHash = (hash) => {
  const target = hash && hash.length > 1 ? document.querySelector(hash) : null
  if (!target) return
  const offset = -72
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 })
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' })
  history.replaceState(null, '', hash)
}

/** Wait for web fonts (with a cap) so text splitting measures real lines. */
export const fontsReady = (timeout = 1200) =>
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, timeout))])

/**
 * Scope GSAP to a component root. `setup(root)` runs for motion-OK visitors
 * and everything it creates is reverted on unmount.
 */
export const useMotion = (ref, setup) => {
  useEffect(() => {
    const mm = gsap.matchMedia(ref.current)
    mm.add(MOTION_OK, () => setup(ref.current))
    return () => mm.revert()
    // setup is defined inline by each section and only needs to run once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

// Elements already animated by a nested section, so a parent never animates them twice.
const claimed = new WeakSet()
const claim = (nodes) => [...nodes].filter((el) => !claimed.has(el) && claimed.add(el))

/**
 * Generic scroll reveals inside a root:
 *   [data-reveal]        fade + rise (children of [data-stagger] cascade)
 *   [data-reveal="mask"] clip-path reveal
 *   [data-draw]          SVG strokes draw themselves
 *   [data-parallax="n"]  gentle vertical drift
 */
export const revealWithin = (root) => {
  const all = (selector) => claim(root.querySelectorAll(selector))

  all('[data-reveal]:not([data-reveal="mask"])').forEach((el) => {
    gsap.from(el, {
      autoAlpha: 0,
      y: 28,
      duration: 1.1,
      ease: EASE,
      delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })

  all('[data-stagger]').forEach((group) => {
    gsap.from(group.children, {
      autoAlpha: 0,
      y: 24,
      duration: 1,
      ease: EASE,
      stagger: Number(group.dataset.stagger || 0.08),
      scrollTrigger: { trigger: group, start: 'top 86%', once: true },
    })
  })

  all('[data-reveal="mask"]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.5,
        ease: 'expo.inOut',
        delay: Number(el.dataset.delay || 0),
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    )
  })

  all('[data-draw]').forEach((svg) => {
    gsap.from(svg.querySelectorAll('path, circle, ellipse, line, polyline'), {
      drawSVG: 0,
      duration: 2.2,
      ease: 'power2.inOut',
      stagger: 0.06,
      scrollTrigger: { trigger: svg, start: 'top 90%', once: true },
    })
  })

  all('[data-parallax]').forEach((el) => {
    const strength = Number(el.dataset.parallax || 8)
    gsap.fromTo(
      el,
      { yPercent: strength / 2 },
      {
        yPercent: -strength / 2,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  })
}
