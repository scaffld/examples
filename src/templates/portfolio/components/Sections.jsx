import { useEffect, useRef, useState } from 'react'
import { AWARDS, PARTNERS, PROFILE, t, TAG_LABELS } from '../content.js'
import { gsap, prefersReducedMotion, scrollToTarget, useGSAP, useScrollReveal, useSplitReveal } from '../lib.js'
import {
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Kicker,
  Marquee,
  PillLink,
  Signature,
  SplitChars,
} from '../ui.jsx'

/* ----------------------------------------------------------------- LetsTalk */

/** Dark "let's talk" call to action that follows the project list. */
export const LetsTalk = () => {
  const rootRef = useRef(null)
  useSplitReveal(rootRef)
  useScrollReveal(rootRef)

  return (
    <section
      ref={rootRef}
      data-nav-theme="dark"
      aria-labelledby="talk-title"
      className="relative overflow-hidden bg-ink py-[clamp(120px,16vw,230px)] text-white"
    >
      <div data-parallax="12" className="absolute inset-0">
        <Signature
          text={PROFILE.firstName}
          className="top-[2%] left-[6%] text-[clamp(260px,46vw,760px)] text-ink-soft max-md:left-[-20%]"
        />
      </div>

      <div className="relative flex flex-col items-center px-(--gutter) text-center">
        <h2 id="talk-title" aria-label={t.talk.title} data-split-reveal className="text-display font-bold">
          <SplitChars text={t.talk.title} breakWords />
        </h2>
        <p data-reveal className="mt-[clamp(20px,2.2vw,34px)] text-lead">
          {t.talk.availability}
        </p>
        <PillLink
          data-reveal
          href={`mailto:${PROFILE.email}`}
          label={t.talk.cta}
          className="mt-[clamp(24px,2.8vw,40px)]"
        />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------- Awards */

const AwardEntry = ({ award }) => {
  const meta = award.personal
    ? t.awards.personal
    : [award.client && `${t.awards.client} ${award.client}`, award.agency && `${t.awards.agency} ${award.agency}`]
        .filter(Boolean)
        .join(' / ')

  return (
    <li data-reveal>
      <a href={award.url} className="group block">
        <p className="text-micro">{meta}</p>
        <h3 className="mt-[clamp(12px,1.6vw,22px)] flex items-start gap-2 text-headline font-normal">
          <span className="link-underline pb-[0.06em] [background-size:0%_2px] group-hover:[background-size:100%_2px]">
            {award.title}
          </span>
          <ArrowUpRight
            strokeWidth={1.25}
            className="size-[0.7em] shrink-0 -translate-x-2 translate-y-1 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
          />
        </h3>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Disciplines">
          {award.disciplines.map((discipline) => (
            <li key={discipline} className="tag">
              {TAG_LABELS[discipline]}
            </li>
          ))}
        </ul>
        <ul className="mt-6 text-[17px] leading-[1.25]">
          {award.awards.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </a>
    </li>
  )
}

export const Awards = () => {
  const rootRef = useRef(null)
  useScrollReveal(rootRef)

  return (
    <section
      ref={rootRef}
      data-nav-theme="light"
      aria-label={t.awards.kicker}
      className="bg-paper pt-[clamp(56px,5.5vw,80px)] pb-[clamp(80px,9vw,140px)]"
    >
      <Kicker>{t.awards.kicker}</Kicker>
      <ul className="mx-auto mt-[clamp(56px,7vw,110px)] grid max-w-[1290px] gap-x-[clamp(40px,8vw,120px)] gap-y-[clamp(56px,5.5vw,80px)] px-(--gutter) md:grid-cols-2">
        {AWARDS.map((award) => (
          <AwardEntry key={award.title} award={award} />
        ))}
      </ul>
    </section>
  )
}

/* -------------------------------------------------------------------- About */

export const About = () => {
  const rootRef = useRef(null)
  useScrollReveal(rootRef)

  // Desktop: the discipline list stays pinned and each line lights up as the story scrolls past.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return undefined
      const media = gsap.matchMedia()
      media.add('(min-width: 768px)', () => {
        const items = gsap.utils.toArray('[data-discipline]')
        gsap.set(items, { opacity: 0.35 })
        gsap.to(items, {
          opacity: 1,
          stagger: 0.5,
          ease: 'none',
          scrollTrigger: { trigger: '[data-story]', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
        })
      })
      return () => media.revert()
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="about"
      data-nav-theme="dark"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-red pt-[clamp(48px,4.4vw,64px)] pb-[clamp(80px,8vw,120px)] text-white"
    >
      <Signature
        text={PROFILE.firstName.charAt(0)}
        className="top-[14%] right-[-6%] text-[clamp(500px,70vw,1100px)] text-white/[0.06] max-md:hidden"
      />

      <Kicker>{t.about.kicker}</Kicker>

      <div className="relative mx-auto mt-[clamp(48px,7vw,100px)] grid max-w-[1205px] gap-y-10 px-(--gutter) md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.6fr)] md:gap-x-[clamp(32px,3.4vw,50px)] xl:grid-cols-[auto_minmax(0,1fr)_540px]">
        <h2 id="about-title" data-reveal className="text-headline font-bold md:pt-[0.12em]">
          {t.about.title}
        </h2>

        {/* Disciplines: pinned list on desktop, marquee on mobile */}
        <div className="max-md:hidden">
          <ul className="sticky top-28 text-headline leading-[1.33] font-normal">
            {t.about.disciplines.map((discipline) => (
              <li key={discipline} data-discipline>
                {discipline}
              </li>
            ))}
          </ul>
        </div>
        <Marquee duration={28} className="-mx-(--gutter) md:hidden">
          {t.about.disciplines.map((discipline) => (
            <span key={discipline} className="px-4 text-headline whitespace-nowrap">
              {discipline} <span className="pl-4 opacity-50">/</span>
            </span>
          ))}
        </Marquee>

        <div data-story className="space-y-[1.1em] text-lead">
          {t.about.story.map((paragraph, index) => (
            <p key={index} data-reveal>
              {paragraph.map((sentence) => (
                <span key={sentence} className="block">
                  {sentence}
                </span>
              ))}
            </p>
          ))}
          <p data-reveal>
            <span className="block">{t.about.rate}</span>
            <span className="block">
              {t.about.proofBefore}
              <a href={PROFILE.instagram} className="underline decoration-1 underline-offset-4 hover:decoration-2">
                {t.about.proofLink}
              </a>
              {t.about.proofAfter}
            </span>
          </p>
        </div>
      </div>

      <div className="relative mt-[clamp(80px,9vw,140px)] flex flex-col items-center px-(--gutter) text-center">
        <p data-reveal className="text-lead">
          {t.talk.availability}
        </p>
        <PillLink data-reveal href={`mailto:${PROFILE.email}`} label={t.talk.cta} className="mt-6 hover:!text-red" />
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- Partners */

const WORDMARK_CLASSES = {
  heavy: 'text-[clamp(72px,8.5vw,124px)] font-black italic tracking-[-0.12em]',
  wide: 'text-[clamp(20px,1.7vw,26px)] font-extrabold tracking-[-0.04em]',
  stacked: 'text-[clamp(64px,7vw,104px)] font-black tracking-[-0.1em] leading-[0.8]',
  script: 'font-script text-[clamp(48px,4.6vw,68px)]',
  mono: 'font-mono text-[clamp(15px,1.3vw,19px)] uppercase tracking-[0.18em]',
}

export const Partners = () => {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  useScrollReveal(rootRef)

  const updateEdges = () => {
    const track = trackRef.current
    if (!track) return
    setEdges({
      start: track.scrollLeft < 8,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 8,
    })
  }

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [])

  const step = (direction) => {
    const track = trackRef.current
    const item = track?.firstElementChild
    if (!track || !item) return
    track.scrollBy({ left: direction * item.offsetWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  const arrowClass = 'grid size-10 place-items-center transition-opacity duration-300 disabled:opacity-0'

  return (
    <section
      ref={rootRef}
      data-nav-theme="light"
      aria-label={t.partners.kicker}
      className="bg-cream pt-[clamp(80px,9.7vw,140px)] pb-[clamp(56px,5vw,72px)]"
    >
      <Kicker>{t.partners.kicker}</Kicker>

      <div className="relative mx-auto mt-[clamp(48px,7vw,100px)] max-w-[1180px] px-[clamp(40px,4vw,64px)]">
        <button
          type="button"
          aria-label={t.partners.prev}
          onClick={() => step(-1)}
          disabled={edges.start}
          className={`${arrowClass} absolute top-[90px] left-0 -translate-y-1/2`}
        >
          <ChevronLeft strokeWidth={1} />
        </button>

        <ul
          ref={trackRef}
          onScroll={updateEdges}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {PARTNERS.map((partner, index) => (
            <li key={partner.name} data-reveal="fade" className="w-full shrink-0 snap-start sm:w-1/2 lg:w-1/3">
              <a href={partner.url} aria-label={`${partner.name}: ${partner.role}`} className="group flex flex-col items-center">
                <span
                  className={`flex h-[150px] w-full items-center justify-center ${
                    index > 0 ? 'sm:border-l sm:border-dotted sm:border-ink' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`text-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-110 ${
                      WORDMARK_CLASSES[partner.style]
                    }`}
                  >
                    {partner.wordmark}
                  </span>
                </span>
                <span className="link-underline mt-6 text-micro uppercase group-hover:bg-[length:100%_1px]">
                  {partner.role}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={t.partners.next}
          onClick={() => step(1)}
          disabled={edges.end}
          className={`${arrowClass} absolute top-[90px] right-0 -translate-y-1/2`}
        >
          <ChevronRight strokeWidth={1} />
        </button>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Contact */

const Footer = () => (
  <footer className="relative grid grid-cols-1 items-center gap-3 border-t border-dotted border-white/25 px-(--gutter) py-6 text-micro text-white/60 md:grid-cols-2">
    <p>
      © {new Date().getFullYear()} {PROFILE.fullName}, {t.contact.rights}
    </p>
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      className="group inline-flex items-center gap-1 justify-self-start hover:text-white md:justify-self-end"
    >
      {t.contact.backToTop}
      <ArrowUp size={12} className="transition-transform duration-500 group-hover:-translate-y-0.5" />
    </button>
  </footer>
)

export const Contact = () => {
  const rootRef = useRef(null)
  useScrollReveal(rootRef)
  useSplitReveal(rootRef)

  return (
    <section
      ref={rootRef}
      id="contact"
      data-nav-theme="dark"
      aria-label={t.nav.contact}
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-white"
    >
      <div data-parallax="10" className="absolute inset-0">
        <Signature
          text={PROFILE.firstName}
          className="top-[22%] left-[4%] text-[clamp(300px,52vw,860px)] text-ink-deep max-md:left-[-30%]"
        />
      </div>

      <div className="relative flex flex-1 flex-col items-center justify-center px-(--gutter) py-32 text-center">
        {/* Portrait placeholder: swap for an <img> of the person */}
        <figure
          data-reveal="mask"
          role="img"
          aria-label={t.contact.portraitAlt}
          className="mb-12 grid aspect-[4/5] w-[clamp(140px,13vw,200px)] place-items-center bg-ink-soft text-micro uppercase text-white/50"
        >
          Portrait
        </figure>

        <ul className="flex flex-wrap justify-center text-headline font-bold">
          {PROFILE.socials.map((social, index) => (
            <li key={social.label} data-reveal>
              <a href={social.href} className="link-underline [background-size:0%_3px] hover:[background-size:100%_3px]">
                {social.label}
              </a>
              {index < PROFILE.socials.length - 1 && <span aria-hidden="true">.</span>}
            </li>
          ))}
        </ul>

        <a data-reveal href={PROFILE.phoneHref} className="link-underline mt-[clamp(24px,2.6vw,40px)] text-lead">
          {PROFILE.phone}
        </a>

        <PillLink
          data-reveal
          href={`mailto:${PROFILE.email}`}
          label={PROFILE.email}
          className="mt-[clamp(24px,2.4vw,36px)]"
        />
      </div>

      <Footer />
    </section>
  )
}
