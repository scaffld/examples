import { siteConfig } from '../config/content.js'
import { ButtonLink } from './ui/Button.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

export const AboutSection = () => {
  const { about, company } = siteConfig

  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-site">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-moss" data-reveal>
            {about.label}
          </p>
          <p className="font-display text-sm font-semibold tracking-[0.18em] text-stone uppercase" data-reveal>
            {company.industry}
          </p>
        </div>
        <RevealWords
          id="about-title"
          text={about.title}
          className="display-lg mt-8 max-w-[18ch] text-balance text-forest"
        />

        <div className="mt-16 grid gap-16 sm:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <div data-reveal-image className="relative aspect-[5/4] overflow-hidden bg-mist">
              <div data-parallax="6" className="absolute inset-x-0 -top-[8%] h-[116%]">
                <img
                  src={about.primaryImage.src}
                  alt={about.primaryImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div
              className="relative -mt-16 ml-auto w-1/2 border-[10px] border-white bg-white sm:-mt-28 sm:w-[42%] lg:absolute lg:-right-20 lg:-bottom-20 lg:mt-0"
              data-reveal
              data-reveal-delay="0.2"
            >
              <img
                src={about.secondaryImage.src}
                alt={about.secondaryImage.alt}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-10">
            <div className="space-y-5 leading-relaxed text-stone" data-reveal-stagger>
              {about.body.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'lead text-ink' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <ol className="mt-10 border-t border-mist" data-reveal-stagger>
              {about.values.map((value, index) => (
                <li key={value.title} className="grid grid-cols-[2.5rem_1fr] border-b border-mist py-5">
                  <span className="font-display text-xs font-semibold text-moss">0{index + 1}</span>
                  <span>
                    <span className="block font-display font-semibold text-forest">{value.title}</span>
                    <span className="mt-1 block text-sm text-stone">{value.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-10" data-reveal>
              <ButtonLink href={about.cta.href}>{about.cta.label}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
