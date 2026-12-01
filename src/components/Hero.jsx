import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { siteConfig } from '../config/siteConfig.js'
import { images } from '../data/images.js'
import { useSmoothScroll } from '../lib/scrollContext.js'
import { Media } from './ui.jsx'

export const Hero = ({ ready }) => {
  const rootRef = useRef(null)
  const { scrollToId } = useSmoothScroll()
  const words = siteConfig.tagline.split(' ')

  useGSAP(
    () => {
      if (!ready) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.hero__media img', { scale: 1.12, duration: 2.2, ease: 'power2.out' })
          .from('.hero__word-inner', { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.2)
          .from('.hero [data-hero-fade]', { autoAlpha: 0, y: 16, duration: 0.9, stagger: 0.1 }, 0.6)

        // Gentle drift of the image as the hero scrolls away.
        gsap.to('.hero__media', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: rootRef, dependencies: [ready] },
  )

  return (
    <section id="hero" className="hero" ref={rootRef} aria-labelledby="hero-title">
      <Media image={images.hero} className="hero__media" priority reveal={false} parallax={false} />
      <div className="hero__shade" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--light" data-hero-fade>
          {siteConfig.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title">
          {words.map((word, i) => (
            <Fragment key={i}>
              <span className="hero__word">
                <span className="hero__word-inner">{word}</span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>

        <div className="hero__meta">
          <p className="hero__service" data-hero-fade>
            <span className="sr-only">{siteConfig.business}: </span>
            {siteConfig.service}
          </p>
          {siteConfig.hasLocation && (
            <p className="hero__location" data-hero-fade>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path
                  d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="8" cy="6.5" r="1.6" fill="currentColor" />
              </svg>
              {siteConfig.location}
            </p>
          )}
          <a
            href="#about"
            className="scroll-cue"
            data-hero-fade
            onClick={(event) => {
              event.preventDefault()
              scrollToId('about')
            }}
          >
            <span>Scroll</span>
            <span className="scroll-cue__line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
