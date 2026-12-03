import { useRef } from 'react'
import { siteConfig } from '../config/content.js'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'
import { RevealWords } from './ui/RevealWords.jsx'

/** Oversized impact figures that count up once when scrolled into view. */
export const Statistics = () => {
  const { statisticsIntro, statistics } = siteConfig
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('[data-count]').forEach((el) => {
          const target = Number(el.dataset.count)
          const counter = { value: 0 }
          el.textContent = '0'
          gsap.to(counter, {
            value: target,
            duration: 2.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = Math.round(counter.value).toLocaleString('en-US')
            },
          })
        })
        gsap.from('[data-stat-rule]', {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.12,
          scrollTrigger: { trigger: '[data-stat-grid]', start: 'top 85%', once: true },
        })
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="impact"
      aria-labelledby="impact-title"
      className="relative isolate overflow-hidden bg-forest py-24 text-white sm:py-32"
    >
      {/* Faint engineering grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:96px_96px] [mask-image:linear-gradient(to_bottom_left,black,transparent_65%)]"
      />

      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-lime" data-reveal>
              {statisticsIntro.label}
            </p>
            <RevealWords id="impact-title" text={statisticsIntro.title} className="display-lg mt-6" />
          </div>
          <p className="text-sm text-white/50 lg:col-span-4 lg:col-start-9 lg:text-right" data-reveal>
            {statisticsIntro.disclaimer}
          </p>
        </div>

        <dl data-stat-grid className="mt-16 grid gap-x-8 gap-y-14 sm:mt-24 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span data-stat-rule aria-hidden="true" className="mb-8 block h-px w-full bg-white/25" />
              <dt className="order-2 mt-4 font-display text-lg font-semibold">{stat.label}</dt>
              <dd className="order-1 font-display text-[clamp(4rem,2.4rem+5vw,7.5rem)] leading-none font-semibold tracking-[-0.045em] tabular-nums">
                <span className="sr-only">
                  {stat.prefix}
                  {stat.value}
                  {stat.suffix}
                </span>
                <span aria-hidden="true">
                  {stat.prefix}
                  <span data-count={stat.value}>{stat.value.toLocaleString('en-US')}</span>
                  <span className="text-moss-300">{stat.suffix}</span>
                </span>
              </dd>
              <dd className="order-3 mt-2 max-w-[17rem] text-sm leading-relaxed text-white/60">{stat.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
