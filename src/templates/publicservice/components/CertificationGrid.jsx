import { siteConfig } from '../config/content.js'
import { ArrowLink } from './ui/ArrowLink.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

/**
 * Typographic placeholder marks. Deliberately not real certification logos —
 * swap in verified credentials via `site.config.ts`.
 */
export const CertificationGrid = () => {
  const { certificationsIntro, certifications } = siteConfig

  return (
    <section id="standards" aria-labelledby="standards-title" className="bg-white py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow text-moss" data-reveal>
              {certificationsIntro.label}
            </p>
            <RevealWords
              id="standards-title"
              text={certificationsIntro.title}
              className="display-md mt-6 max-w-[18ch] text-forest"
            />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-stone" data-reveal>
              {certificationsIntro.body}
            </p>
          </div>
        </div>

        <ul
          className="mt-14 grid grid-cols-2 border-t border-l border-mist sm:mt-20 md:grid-cols-3 xl:grid-cols-6"
          data-reveal-stagger
        >
          {certifications.map((cert) => (
            <li
              key={cert.mark}
              className="group relative flex aspect-square flex-col items-center justify-center border-r border-b border-mist p-4 text-center transition-colors duration-500 hover:bg-paper"
            >
              <span
                aria-hidden="true"
                className="flex h-20 w-20 items-center justify-center rounded-full border border-forest/25 text-forest/80 transition-colors duration-500 group-hover:border-moss group-hover:text-moss sm:h-24 sm:w-24"
              >
                <span className="font-display text-lg font-extrabold tracking-[0.08em] sm:text-xl">{cert.mark}</span>
              </span>
              <span className="mt-5 font-display text-sm font-semibold text-forest">{cert.name}</span>
              <span className="mt-1 text-xs text-stone">{cert.detail}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center" data-reveal>
          <p className="max-w-lg text-xs text-stone">{certificationsIntro.disclaimer}</p>
          <ArrowLink href={certificationsIntro.cta.href}>{certificationsIntro.cta.label}</ArrowLink>
        </div>
      </div>
    </section>
  )
}
