import { useRef } from 'react'
import { siteConfig } from '../config/content.js'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'
import { ButtonLink } from './ui/Button.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

/** Full-bleed conversion band whose frame opens up as it scrolls into view. */
export const CTASection = () => {
  const { cta } = siteConfig
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-cta-frame]',
          { clipPath: 'inset(10% 5% 10% 5%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: rootRef.current, start: 'top 95%', end: 'top 25%', scrub: 0.6 },
          },
        )
        gsap.fromTo(
          '[data-cta-image]',
          { scale: 1.2 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} aria-labelledby="cta-title" className="bg-white">
      <div data-cta-frame className="relative isolate overflow-hidden bg-forest text-white">
        <img
          data-cta-image
          src={cta.image.src}
          alt={cta.image.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(15,42,33,0.94)_0%,rgba(22,58,46,0.78)_45%,rgba(22,58,46,0.25)_100%)]"
        />

        <div className="container-site flex min-h-[38rem] flex-col justify-center py-24 sm:min-h-[44rem] sm:py-32">
          <p className="eyebrow text-lime" data-reveal>
            {cta.label}
          </p>
          <RevealWords id="cta-title" text={cta.title} className="display-lg mt-6 max-w-[15ch]" />
          <p className="lead mt-8 max-w-xl text-white/80" data-reveal>
            {cta.body}
          </p>
          <div className="mt-10 flex flex-col gap-3 xs:flex-row" data-reveal>
            <ButtonLink href={cta.primary.href} variant="light">
              {cta.primary.label}
            </ButtonLink>
            <ButtonLink href={cta.secondary.href} variant="outline-light" arrow={false}>
              {cta.secondary.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
