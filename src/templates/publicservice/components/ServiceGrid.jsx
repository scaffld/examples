import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '../config/content.js'
import { selectService } from '../lib/events.js'
import { RevealWords } from './ui/RevealWords.jsx'

/** Numbered service index: an editorial list rather than a card grid. */
export const ServiceGrid = () => {
  const { servicesIntro, services } = siteConfig

  return (
    <section id="services" aria-labelledby="services-title" className="bg-paper py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-moss" data-reveal>
              {servicesIntro.label}
            </p>
            <RevealWords id="services-title" text={servicesIntro.title} className="display-md mt-6 text-forest" />
            <p className="mt-6 max-w-sm leading-relaxed text-stone" data-reveal>
              {servicesIntro.body}
            </p>
          </div>
        </div>

        <ol className="border-t border-forest/15 lg:col-span-8" data-reveal-stagger>
          {services.map((service) => (
            <li key={service.id} className="border-b border-forest/15">
              <a
                href="#contact"
                onClick={() => selectService(service.title)}
                className="group relative grid gap-4 py-8 transition-colors duration-500 hover:bg-white sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6 sm:px-6 sm:py-10"
                aria-label={`${service.title} — enquire about this service`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full w-0.5 origin-top scale-y-0 bg-moss transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                />
                <span className="font-display text-sm font-semibold text-moss">{service.number}</span>
                <span>
                  <span className="block font-display text-2xl font-semibold tracking-tight text-forest sm:text-[1.9rem]">
                    {service.title}
                  </span>
                  <span className="mt-3 block max-w-2xl leading-relaxed text-stone">{service.summary}</span>
                  <span className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {service.capabilities.map((capability) => (
                      <span key={capability} className="flex items-center gap-2 text-[0.82rem] font-medium text-ink">
                        <span aria-hidden="true" className="h-1 w-1 bg-moss" />
                        {capability}
                      </span>
                    ))}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-12 w-12 items-center justify-center self-start border border-forest/20 text-forest transition-all duration-500 group-hover:border-moss group-hover:bg-moss group-hover:text-white sm:flex"
                >
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
