import { useEffect, useRef, useState } from 'react'
import { NAV_SECTIONS, PROFILE, t } from '../content.js'
import {
  bindPointerParallax,
  canHover,
  gsap,
  HIDDEN_OFFSET,
  lockScroll,
  loopHeroTitles,
  playHeroIntro,
  prefersReducedMotion,
  scrollToTarget,
  useActiveSection,
  useGSAP,
  useNavTheme,
} from '../lib.js'
import { ChevronDown, Signature, SplitChars } from '../ui.jsx'

/** Scroll position after which the hero's inline nav is gone and the toggle takes over. */
const TOGGLE_THRESHOLD = 120

export const Navigation = () => {
  const [open, setOpen] = useState(false)
  const [toggleVisible, setToggleVisible] = useState(false)
  const theme = useNavTheme()
  const active = useActiveSection(NAV_SECTIONS)
  const overlayRef = useRef(null)
  const toggleRef = useRef(null)
  const timeline = useRef(null)

  useEffect(() => {
    const onScroll = () => setToggleVisible(window.scrollY > TOGGLE_THRESHOLD)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useGSAP(
    () => {
      timeline.current = gsap
        .timeline({ paused: true })
        .set(overlayRef.current, { visibility: 'visible' })
        .fromTo(
          overlayRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' },
        )
        .fromTo('[data-menu-item]', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, '-=0.35')
      if (prefersReducedMotion()) timeline.current.timeScale(100)
    },
    { scope: overlayRef },
  )

  useEffect(() => {
    lockScroll(open)
    if (open) {
      timeline.current?.timeScale(prefersReducedMotion() ? 100 : 1).play()
      overlayRef.current?.querySelector('button')?.focus()
    } else {
      timeline.current?.timeScale(prefersReducedMotion() ? 100 : 1.6).reverse()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const goTo = (section) => {
    setOpen(false)
    // Let the overlay start closing before the page moves.
    window.setTimeout(() => scrollToTarget(`#${section}`), 250)
  }

  const showToggle = toggleVisible || open
  const toggleColor = open || theme === 'dark' ? 'text-white' : 'text-ink'

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? t.nav.close : t.nav.menu}
        onClick={() => setOpen((value) => !value)}
        className={`fixed top-6 right-5 z-50 grid size-10 place-items-center transition-[opacity,color] duration-500 md:right-8 ${toggleColor} ${
          showToggle ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <span className="relative block h-[17px] w-[22px]" aria-hidden="true">
          {[0, 1, 2].map((line) => (
            <span
              key={line}
              className="absolute left-0 h-[3px] w-full bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]"
              style={{
                top: `${line * 7}px`,
                transform: open
                  ? line === 1
                    ? 'scaleX(0)'
                    : `translateY(${line === 0 ? 7 : -7}px) rotate(${line === 0 ? 45 : -45}deg)`
                  : 'none',
              }}
            />
          ))}
        </span>
      </button>

      <div
        ref={overlayRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        inert={!open}
        className="invisible fixed inset-0 z-40 flex flex-col items-center justify-center bg-ink text-white"
      >
        <nav aria-label="Main">
          <ul className="flex flex-col items-center gap-2 text-headline font-normal md:flex-row md:gap-3 md:text-lead">
            {NAV_SECTIONS.map((section) => (
              <li key={section} className="overflow-hidden">
                <button
                  type="button"
                  data-menu-item
                  onClick={() => goTo(section)}
                  aria-current={active === section}
                  className="link-underline inline-block"
                >
                  {t.nav[section]}.
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}

export const Hero = () => {
  const rootRef = useRef(null)
  const [titleIndex, setTitleIndex] = useState(0)
  const [slide, setSlide] = useState(0)
  const sliderRef = useRef(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return undefined
      gsap.set(root.querySelectorAll('[data-title-variant] .split-char'), { yPercent: HIDDEN_OFFSET })

      if (prefersReducedMotion()) {
        gsap.set(root.querySelectorAll('[data-title-variant="0"] .split-char'), { yPercent: 0 })
        return undefined
      }

      const onTitleChange = (event) => setTitleIndex(event.detail)
      root.addEventListener('titlechange', onTitleChange)
      const intro = playHeroIntro(root)
      const loop = loopHeroTitles(root)
      loop?.pause()
      intro.eventCallback('onComplete', () => loop?.play())
      const unbindParallax = canHover() ? bindPointerParallax(root) : undefined

      return () => {
        root.removeEventListener('titlechange', onTitleChange)
        unbindParallax?.()
      }
    },
    { scope: rootRef },
  )

  const onSliderScroll = (event) => {
    const { scrollLeft, clientWidth } = event.currentTarget
    setSlide(Math.round(scrollLeft / clientWidth))
  }

  const goToSlide = (index) => {
    const slider = sliderRef.current
    slider?.scrollTo({ left: index * slider.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  const titles = t.hero.titles
  const copyBlocks = [
    <p key="intro">{t.hero.intro}</p>,
    <p key="passion">{t.hero.passion}</p>,
    <address key="contact" className="not-italic">
      {PROFILE.address}
      <br />
      <a className="link-underline" href={PROFILE.phoneHref}>
        {PROFILE.phone}
      </a>
      <br />
      <a className="link-underline" href={`mailto:${PROFILE.email}`}>
        {PROFILE.email}
      </a>
    </address>,
  ]

  return (
    <section
      ref={rootRef}
      id="intro"
      data-nav-theme="light"
      className="relative flex min-h-[640px] flex-col overflow-hidden bg-paper h-svh"
    >
      <div data-depth="-0.6" className="absolute inset-0">
        <div data-hero-signature className="absolute inset-0">
          <Signature
            text={PROFILE.firstName.charAt(0)}
            className="top-[8%] left-[38%] text-[min(118vh,90vw)] text-mist max-md:top-[16%] max-md:left-[-6%] max-md:text-[150vw]"
          />
        </div>
      </div>

      {/* Inline nav, only on the hero; the fixed toggle takes over below it */}
      <nav aria-label="Sections" className="relative z-10 px-[var(--gutter)] pt-7 md:pt-8" data-depth="0.3">
        <ul className="grid grid-cols-3 text-[17px]">
          {NAV_SECTIONS.map((section, index) => (
            <li key={section} data-hero-nav className={index === 1 ? 'text-center' : index === 2 ? 'text-right' : ''}>
              <button type="button" className="link-underline" onClick={() => scrollToTarget(`#${section}`)}>
                {t.nav[section]}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative z-10 flex flex-1 flex-col px-[var(--gutter)]">
        <p className="mt-[clamp(40px,8vh,74px)] text-hi font-bold">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-hi className="block">
              {t.hero.hi}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-hi className="block">
              {t.hero.iam}
            </span>
          </span>
        </p>

        <h1
          aria-label={titles[titleIndex]?.join(' ')}
          aria-live="polite"
          className="mt-[clamp(32px,6.4vh,56px)] grid text-display font-bold"
          data-depth="0.4"
        >
          {titles.map((lines, index) => (
            <span key={`${lines.join(' ')}-${index}`} data-title-variant={index} className="col-start-1 row-start-1">
              {lines.map((line) => (
                <SplitChars key={line} text={line} breakWords className="block" />
              ))}
            </span>
          ))}
        </h1>

        {/* Desktop: three columns */}
        <div className="mt-auto mb-[calc(55px+clamp(48px,21vh,190px))] hidden grid-cols-[31.3%_37.2%_1fr] md:grid">
          {copyBlocks.map((block, index) => (
            <div key={index} data-hero-copy className="max-w-[350px] pr-6 text-base leading-[1.6]">
              {block}
            </div>
          ))}
        </div>

        {/* Mobile: swipeable slides with dots */}
        <div className="mt-auto mb-24 md:hidden" data-hero-copy>
          <div
            ref={sliderRef}
            onScroll={onSliderScroll}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto text-[15px] leading-[1.7] text-ink/80"
          >
            {copyBlocks.map((block, index) => (
              <div key={index} className="w-full shrink-0 snap-start pr-8">
                {block}
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {copyBlocks.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`${t.hero.slide} ${index + 1}`}
                aria-current={slide === index}
                onClick={() => goToSlide(index)}
                className="py-2"
              >
                <span
                  className={`block h-[3px] w-7 transition-colors duration-500 ${
                    slide === index ? 'bg-ink/40' : 'bg-ink/10'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        data-hero-explore
        onClick={() => scrollToTarget('#works')}
        className="roll-host absolute inset-x-0 bottom-0 z-10 flex h-[55px] flex-col items-center justify-center bg-red text-white"
      >
        <span className="roll kicker">
          <span>{t.hero.explore}</span>
          <span aria-hidden="true">{t.hero.explore}</span>
        </span>
        <ChevronDown size={16} strokeWidth={1.25} className="-mb-1" />
      </button>
    </section>
  )
}
