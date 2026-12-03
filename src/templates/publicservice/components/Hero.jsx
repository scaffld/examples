import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { siteConfig } from '../config/content.js'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'
import { ButtonLink } from './ui/Button.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

export const Hero = () => {
  const { hero, services } = siteConfig
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.from('[data-hero-image]', { scale: 1.18, duration: 2.4 })
          .from('[data-hero-shade]', { autoAlpha: 0, duration: 1.4 }, 0)
          .from('[data-hero-line]', { scaleY: 0, transformOrigin: 'top', duration: 1.6, stagger: 0.1 }, 0.2)
          .from('[data-hero-eyebrow]', { y: 20, autoAlpha: 0, duration: 1 }, 0.35)
          .from('.reveal-word', { yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: 0.06 }, 0.45)
          .from('[data-hero-fade]', { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.12 }, 0.95)
          .from('[data-hero-card]', { x: 40, autoAlpha: 0, duration: 1.2 }, 1.1)
          .from('[data-hero-index] > *', { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 1.2)

        // Gentle drift as the hero scrolls away.
        gsap.to('[data-hero-media]', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-content]', {
          y: -60,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: '30% top', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(42rem,100svh)] flex-col overflow-hidden bg-forest-900 text-white"
    >
      {/* Media */}
      <div data-hero-media className="absolute inset-0 -z-20">
        <img
          data-hero-image
          src={hero.image.src}
          alt={hero.image.alt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[60%_center]"
        />
      </div>
      <div
        data-hero-shade
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,42,33,0.92)_0%,rgba(15,42,33,0.7)_42%,rgba(15,42,33,0.15)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-forest-900/90 to-transparent"
      />

      {/* Editorial grid lines */}
      <div aria-hidden="true" className="container-site pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <div className="relative h-full">
          {['33.333%', '66.666%'].map((left) => (
            <span key={left} data-hero-line className="absolute top-0 h-full w-px bg-white/10" style={{ left }} />
          ))}
        </div>
      </div>

      <div data-hero-content className="container-site relative flex flex-1 flex-col justify-end pt-40 pb-12 sm:pb-16">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p data-hero-eyebrow className="eyebrow text-lime">
              {hero.eyebrow}
            </p>
            <RevealWords
              as="h1"
              id="hero-title"
              text={hero.headline}
              onScroll={false}
              className="display-xl mt-6 max-w-[14ch] text-balance"
            />
            <p data-hero-fade className="lead mt-8 max-w-xl text-white/80">
              {hero.body}
            </p>
            <div data-hero-fade className="mt-10 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href={hero.primaryCta.href} variant="light">
                {hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={hero.secondaryCta.href} variant="outline-light" arrow={false}>
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <a
            data-hero-card
            href={hero.featured.href}
            className="group hidden items-center gap-5 border border-white/15 bg-white/5 p-4 backdrop-blur-md transition-colors hover:bg-white/10 lg:col-span-4 xl:flex"
          >
            <span className="block h-24 w-28 shrink-0 overflow-hidden">
              <img
                src={hero.featured.image.src}
                alt={hero.featured.image.alt}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110"
              />
            </span>
            <span className="flex-1">
              <span className="block text-[0.68rem] font-semibold tracking-[0.18em] text-lime uppercase">
                {hero.featured.eyebrow}
              </span>
              <span className="mt-2 block font-display text-lg leading-snug font-semibold">{hero.featured.title}</span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 self-start transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Service index strip */}
        <div className="mt-16 flex items-end justify-between gap-8 border-t border-white/20 pt-6">
          <ul data-hero-index className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
            {services.map((service) => (
              <li key={service.id}>
                <a href="#services" className="group flex items-baseline gap-3 text-sm text-white/70 hover:text-white">
                  <span className="font-display text-xs font-semibold text-lime">{service.number}</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1">{service.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#services"
            className="hidden h-12 w-12 shrink-0 items-center justify-center border border-white/30 transition-colors hover:bg-white hover:text-forest sm:flex"
            aria-label="Scroll to services"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
