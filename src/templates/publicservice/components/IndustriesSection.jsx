import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '../config/content.js'
import { cn } from '../lib/cn.js'
import { RevealWords } from './ui/RevealWords.jsx'

/**
 * Industry panels. On desktop they form an accordion that widens the hovered
 * or focused panel; on smaller screens they become a swipeable rail.
 */
export const IndustriesSection = () => {
  const { industriesIntro, industries } = siteConfig
  const [active, setActive] = useState(0)

  return (
    <section id="industries" aria-labelledby="industries-title" className="bg-paper py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-moss" data-reveal>
              {industriesIntro.label}
            </p>
            <RevealWords
              id="industries-title"
              text={industriesIntro.title}
              className="display-md mt-6 max-w-[20ch] text-forest"
            />
          </div>
          <p className="leading-relaxed text-stone lg:col-span-4 lg:col-start-9" data-reveal>
            {industriesIntro.body}
          </p>
        </div>
      </div>

      <div className="mt-14 sm:mt-20 lg:container-site">
        <ul
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:h-[36rem] lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0"
          data-reveal-stagger
        >
          {industries.map((industry, index) => {
            const isActive = active === index
            return (
              <li
                key={industry.id}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={cn(
                  'group relative isolate w-[78%] shrink-0 snap-start overflow-hidden bg-forest text-white xs:w-[60%] sm:w-[42%] lg:w-auto lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-out-expo',
                  isActive ? 'lg:grow-[3.2]' : 'lg:grow',
                )}
              >
                <div className="relative aspect-[3/4] lg:absolute lg:inset-0 lg:aspect-auto">
                  <img
                    src={industry.image.src}
                    alt={industry.image.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.4s] ease-out-expo',
                      isActive ? 'lg:scale-100' : 'lg:scale-110',
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900/95 via-forest-900/30 to-forest-900/45"
                  />

                  <div className="absolute inset-0 flex flex-col justify-between p-6 lg:p-8">
                    <span className="font-display text-xs font-semibold tracking-[0.2em] text-lime">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      {/* Collapsed desktop panels show the name vertically so it never truncates. */}
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="hidden rotate-180 font-display text-xl font-semibold whitespace-nowrap [writing-mode:vertical-rl] lg:block"
                        >
                          {industry.name}
                        </span>
                      )}
                      <h3
                        className={cn(
                          'font-display text-2xl leading-tight font-semibold lg:whitespace-nowrap',
                          !isActive && 'lg:sr-only',
                        )}
                      >
                        {industry.name}
                      </h3>
                      <div
                        className={cn(
                          'transition-all duration-700 ease-out-expo',
                          isActive ? 'lg:max-h-40 lg:opacity-100' : 'lg:max-h-0 lg:opacity-0',
                          'lg:overflow-hidden',
                        )}
                      >
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{industry.summary}</p>
                        <a
                          href="#contact"
                          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white"
                          aria-label={`Discuss ${industry.name} projects`}
                        >
                          <span className="underline decoration-white/40 underline-offset-4 group-hover:decoration-lime">
                            Discuss your project
                          </span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
