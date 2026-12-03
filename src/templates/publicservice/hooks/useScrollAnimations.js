import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap.js'

/**
 * Declarative scroll animations, driven by data attributes inside `scope`:
 *
 * - `data-reveal`          fade + rise when entering the viewport
 * - `data-reveal-stagger`  same, applied to each direct child in sequence
 * - `data-reveal-words`    rises each `.reveal-word` out of its mask
 * - `data-reveal-image`    wipes the frame open and settles the inner image
 * - `data-parallax="8"`    scrubbed vertical drift of the element, in yPercent
 *
 * Everything is skipped when the visitor prefers reduced motion, so content is
 * simply shown in place. Nothing pins or hijacks scrolling.
 */
export const useScrollAnimations = (scope) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const start = 'top 85%'

        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            delay: Number(el.dataset.revealDelay ?? 0),
            scrollTrigger: { trigger: el, start, once: true },
          })
        })

        gsap.utils.toArray('[data-reveal-stagger]').forEach((el) => {
          gsap.from(el.children, {
            y: 32,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.08,
            scrollTrigger: { trigger: el, start, once: true },
          })
        })

        gsap.utils.toArray('[data-reveal-words]').forEach((el) => {
          gsap.from(el.querySelectorAll('.reveal-word'), {
            yPercent: 110,
            duration: 1.1,
            ease: 'power4.out',
            stagger: 0.045,
            scrollTrigger: { trigger: el, start, once: true },
          })
        })

        gsap.utils.toArray('[data-reveal-image]').forEach((el) => {
          const img = el.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
          tl.fromTo(
            el,
            { clipPath: 'inset(12% 8% 12% 8%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out' },
          )
          if (img) tl.from(img, { scale: 1.18, duration: 1.8, ease: 'expo.out' }, 0)
        })

        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const amount = Number(el.dataset.parallax || 8)
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })

      // Image decoding can shift layout slightly; recalculate trigger positions once settled.
      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      return () => {
        window.removeEventListener('load', refresh)
        mm.revert()
      }
    },
    { scope },
  )
}
