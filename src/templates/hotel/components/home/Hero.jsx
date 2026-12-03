import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../../icons.jsx'
import { photos } from '../../data/photos.js'
import Magnetic from '../ui/Magnetic'
import { useI18n } from '../../i18n'
import { gsap, useGSAP, SPRING, SOFT, MOTION_OK } from '../../motion.js'

const Hero = () => {
  const root = useRef(null)
  const { t } = useI18n()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap
        .timeline({ delay: 0.15 })
        .from('[data-line]', { yPercent: 110, duration: 1.3, ease: SPRING, stagger: 0.09 })
        .from('[data-fade]', { autoAlpha: 0, y: 16, duration: 1, ease: SPRING, stagger: 0.08 }, '-=0.9')
        .from('[data-frame]', { clipPath: 'inset(8% 6% 0% 6% round 24px)', duration: 1.8, ease: SOFT }, 0.2)
        .from('[data-photo]', { scale: 1.18, duration: 2.2, ease: SOFT }, 0.2)

      // Slow drift as the hero scrolls away, so the photo feels deeper than the page.
      gsap.to('[data-photo]', {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  return (
    <section ref={root} className="mx-auto flex min-h-[100dvh] max-w-7xl flex-col px-5 pt-24 pb-5 md:px-8 md:pt-28 md:pb-8">
      <h1 className="max-w-4xl text-[clamp(2.4rem,5.6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.035em]">
        <span className="block overflow-hidden pb-1">
          <span data-line className="block text-balance">{t('home.hero.line1')}</span>
        </span>
        <span className="block overflow-hidden pb-1">
          <span data-line className="block text-balance text-muted">
            {t('home.hero.line2a')}<em className="font-normal italic">{t('home.hero.em')}</em>{t('home.hero.line2b')}
          </span>
        </span>
      </h1>

      <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
        <p data-fade className="max-w-md text-lg leading-relaxed text-muted">
          {t('home.hero.sub')}
        </p>
        <div data-fade className="flex flex-wrap gap-3">
          <Magnetic>
            <Link to="/villas" className="btn btn-primary">
              {t('home.hero.explore')}
              <ArrowRightIcon className="btn-icon size-4" strokeWidth={2} />
            </Link>
          </Magnetic>
          <Link to="/contact" className="btn btn-ghost">{t('home.hero.invest')}</Link>
        </div>
      </div>

      <div
        data-frame
        className="relative mt-8 min-h-[300px] flex-1 overflow-hidden rounded-3xl bg-surface md:mt-10"
        style={{ clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
      >
        <img
          data-photo
          src={photos.hero}
          alt={t('home.hero.alt')}
          fetchPriority="high"
          className="absolute inset-0 h-[112%] w-full -translate-y-[6%] object-cover object-[50%_45%] will-change-transform"
        />
      </div>
    </section>
  )
}

export default Hero
