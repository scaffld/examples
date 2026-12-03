import { Check } from 'lucide-react'
import { siteConfig } from '../config/content.js'
import { cn } from '../lib/cn.js'
import { ArrowLink } from './ui/ArrowLink.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

/** One asymmetric image/text composition. Odd blocks mirror the layout. */
const FeatureBlock = ({ feature, index, total }) => {
  const reversed = index % 2 === 1
  const counter = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  return (
    <article
      id={feature.id}
      aria-labelledby={`${feature.id}-title`}
      className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8"
    >
      <div className={cn('relative lg:col-span-7 lg:row-start-1', reversed ? 'lg:col-start-6' : 'lg:col-start-1')}>
        {/* Offset geometric block behind the photo. */}
        <span
          aria-hidden="true"
          className={cn(
            'absolute -bottom-6 hidden h-40 w-40 bg-mist sm:block lg:-bottom-10 lg:h-56 lg:w-56',
            reversed ? '-left-6 lg:-left-10' : '-right-6 lg:-right-10',
          )}
        />
        <div data-reveal-image className="relative aspect-[4/3] overflow-hidden bg-mist lg:aspect-[7/5.4]">
          <div data-parallax="6" className="absolute inset-x-0 -top-[8%] h-[116%]">
            <img
              src={feature.image.src}
              alt={feature.image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-0 bg-white px-4 py-3 font-display text-xs font-semibold tracking-[0.2em] text-forest',
            reversed ? 'right-0' : 'left-0',
          )}
        >
          {counter}
        </span>
      </div>

      <div className={cn('lg:row-start-1', reversed ? 'lg:col-span-4 lg:col-start-1' : 'lg:col-span-4 lg:col-start-9')}>
        <p className="eyebrow text-moss" data-reveal>
          {feature.label}
        </p>
        <RevealWords
          as="h3"
          id={`${feature.id}-title`}
          text={feature.title}
          className="mt-5 font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-[1.08] font-semibold tracking-tight text-forest"
        />
        <p className="mt-6 leading-relaxed text-stone" data-reveal>
          {feature.body}
        </p>
        <ul className="mt-8 border-t border-mist" data-reveal-stagger>
          {feature.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-3 border-b border-mist py-3.5 text-[0.92rem] font-medium text-ink"
            >
              <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-moss" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-8" data-reveal>
          <ArrowLink href={feature.cta.href}>{feature.cta.label}</ArrowLink>
        </div>
      </div>
    </article>
  )
}

export const FeatureSection = () => {
  const { featuresIntro, features } = siteConfig

  return (
    <section id="solutions" aria-labelledby="solutions-title" className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-6 border-b border-mist pb-14 lg:grid-cols-12 lg:pb-20">
          <p className="eyebrow text-moss lg:col-span-4 lg:pt-4" data-reveal>
            {featuresIntro.label}
          </p>
          <RevealWords
            id="solutions-title"
            text={featuresIntro.title}
            className="display-lg text-forest lg:col-span-8"
          />
        </div>

        <div className="mt-16 space-y-24 sm:mt-24 sm:space-y-32 lg:space-y-40">
          {features.map((feature, index) => (
            <FeatureBlock key={feature.id} feature={feature} index={index} total={features.length} />
          ))}
        </div>
      </div>
    </section>
  )
}
