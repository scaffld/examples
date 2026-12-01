import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Declarative scroll motion for everything inside `scopeRef`:
 *   [data-reveal]        fade + rise into view
 *   [data-reveal-media]  clip-path reveal of an image frame
 *   [data-parallax]      subtle vertical drift of an image inside its frame
 * Content is fully visible by default; motion is only added when the user
 * has no reduced-motion preference.
 */
export const useScrollAnimations = (scopeRef) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 28,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })

        gsap.utils.toArray('[data-reveal-media]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(12% 8% 12% 8%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.5,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            },
          )
        })

        gsap.utils.toArray('[data-parallax]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.14 },
            {
              yPercent: 6,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })

      // Lazy images change layout height as they load; keep trigger positions accurate.
      const onLoad = () => ScrollTrigger.refresh()
      const imgs = scopeRef.current.querySelectorAll('img')
      imgs.forEach((img) => img.addEventListener('load', onLoad, { once: true }))

      return () => {
        imgs.forEach((img) => img.removeEventListener('load', onLoad))
        mm.revert()
      }
    },
    { scope: scopeRef },
  )
}
