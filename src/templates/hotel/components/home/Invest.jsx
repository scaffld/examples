import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../../icons.jsx'
import { photos } from '../../data/photos.js'
import { gsap, useGSAP, SOFT, MOTION_OK } from '../../motion.js'
import { useI18n } from '../../i18n'

const forSale = [
  { name: 'Bougenville', image: photos.modern },
  { name: 'Kamboja', image: photos.residence },
  { name: 'Anggrek', image: photos.exterior },
]

const Invest = () => {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const shown = useRef(0)
  const { t } = useI18n()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      // Gentle parallax inside the frame: depth cue as the banner passes.
      gsap.fromTo('[data-track]', { yPercent: -6 }, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  // Crossfade between clusters so the change of selection reads as one calm motion.
  useGSAP(() => {
    const prev = shown.current
    if (prev === active) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const slides = gsap.utils.toArray('[data-slide]')
    gsap.to(slides[prev], { autoAlpha: 0, duration: reduce ? 0 : 0.8, ease: 'power2.out', overwrite: true })
    gsap.fromTo(
      slides[active],
      { autoAlpha: 0, scale: 1.06 },
      { autoAlpha: 1, scale: 1, duration: reduce ? 0 : 1.6, ease: SOFT, overwrite: true }
    )
    shown.current = active
  }, { scope: root, dependencies: [active] })

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <div className="relative">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface md:aspect-[16/8]">
          <div data-track className="absolute inset-x-0 -inset-y-[8%]">
            {forSale.map((c, i) => (
              <img
                key={c.name}
                data-slide
                src={c.image}
                alt={t(`home.invest.alts.${c.name}`)}
                loading="lazy"
                aria-hidden={i !== active}
                className={`absolute inset-0 h-full w-full object-cover ${i === 0 ? '' : 'invisible opacity-0'}`}
              />
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="relative mt-6 rounded-3xl bg-bg md:absolute md:bottom-6 md:left-6 md:mt-0 md:max-w-md md:bg-bg/90 md:p-8 md:shadow-[0_24px_60px_-20px_var(--shadow)] md:backdrop-blur-xl"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">{t('home.invest.eyebrow')}</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
            {t('home.invest.title')}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            {t('home.invest.body')}
          </p>

          <div role="tablist" aria-label={t('home.invest.tabs')} className="mt-6 flex flex-wrap gap-2">
            {forSale.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-[0.9375rem] transition-colors duration-300 ${
                  i === active ? 'bg-ink text-bg' : 'text-muted shadow-[inset_0_0_0_1px_var(--line)] hover:text-ink'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <Link to="/contact" className="btn btn-primary mt-8">
            {t('home.invest.cta')}
            <ArrowRightIcon className="btn-icon size-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Invest
