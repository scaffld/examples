import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { useRef, useState } from 'react'
import { siteConfig } from '../config/content.js'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'

/** One large quote at a time with previous/next controls. */
export const Testimonials = () => {
  const { testimonialsIntro, testimonials } = siteConfig
  const [index, setIndex] = useState(0)
  const quoteRef = useRef(null)
  const shownIndex = useRef(0)
  const current = testimonials[index]

  useGSAP(
    () => {
      // Only animate when the quote changes, not on first render (the section reveal handles
      // that). Comparing indexes stays correct when StrictMode runs this effect twice.
      if (shownIndex.current === index) return
      shownIndex.current = index
      if (!window.matchMedia(MOTION_OK).matches) return
      gsap.fromTo(quoteRef.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out' })
    },
    { dependencies: [index], revertOnUpdate: false },
  )

  const go = (step) => setIndex((value) => (value + step + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-paper py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 id="testimonials-title" className="eyebrow text-moss" data-reveal>
            {testimonialsIntro.label}
          </h2>
          <Quote aria-hidden="true" className="mt-10 hidden h-16 w-16 text-moss/30 lg:block" strokeWidth={1} />
        </div>

        <div className="lg:col-span-9" data-reveal>
          <div ref={quoteRef} aria-live="polite">
            <figure>
              <blockquote className="font-display text-[clamp(1.6rem,1.1rem+1.8vw,3rem)] leading-[1.18] font-medium tracking-tight text-balance text-forest">
                “{current.quote}”
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-moss" />
                <span>
                  <span className="block font-semibold text-forest">{current.role}</span>
                  <span className="block text-sm text-stone">{current.organization}</span>
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-forest/15 pt-6">
            <p className="font-display text-sm font-semibold text-forest tabular-nums" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}{' '}
              <span className="text-stone">/ {String(testimonials.length).padStart(2, '0')}</span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                className="flex h-12 w-12 items-center justify-center border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-white"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="flex h-12 w-12 items-center justify-center border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-white"
                aria-label="Next testimonial"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
