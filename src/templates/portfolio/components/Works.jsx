import { useEffect, useMemo, useRef, useState } from 'react'
import { countByCategory, DISCIPLINES, PROJECT_TYPES, PROJECTS, t, TAG_LABELS } from '../content.js'
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  useCycle,
  useGSAP,
  useMediaQuery,
  useScrollReveal,
} from '../lib.js'
import { Kicker, Marquee, Plus, SlotPill, X } from '../ui.jsx'

const CYCLE_INTERVAL = 2400
const PAGE_SIZE_MOBILE = 9
const PAGE_SIZE_DESKTOP = 18

/* ---------------------------------------------------------------- Expertise */

/** Sticky red bar: "<sentence> [discipline] for … like [type]", with a filter panel. */
const Expertise = ({ filter, onFilter, count }) => {
  const [panelOpen, setPanelOpen] = useState(false)
  const [barHidden, setBarHidden] = useState(false)
  const barRef = useRef(null)
  const panelRef = useRef(null)

  const disciplineActive = DISCIPLINES.some((c) => c.id === filter)
  const typeActive = PROJECT_TYPES.some((c) => c.id === filter)
  const disciplineCycle = useCycle({ length: DISCIPLINES.length, interval: CYCLE_INTERVAL, paused: filter !== null })
  const typeCycle = useCycle({
    length: PROJECT_TYPES.length,
    interval: CYCLE_INTERVAL,
    delay: 1200,
    paused: filter !== null,
  })
  const disciplineIndex = disciplineActive ? DISCIPLINES.findIndex((c) => c.id === filter) : disciplineCycle
  const typeIndex = typeActive ? PROJECT_TYPES.findIndex((c) => c.id === filter) : typeCycle
  const disciplineWords = useMemo(() => DISCIPLINES.map((c) => c.label), [])
  const typeWords = useMemo(() => PROJECT_TYPES.map((c) => c.label), [])

  // Hide the bar while scrolling down through the list, bring it back on scroll up.
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const bar = barRef.current
      if (!bar) return
      const stuck = bar.getBoundingClientRect().top <= 0 && y > (bar.parentElement?.offsetTop ?? 0) + 400
      if (Math.abs(y - lastY) > 6) {
        setBarHidden(stuck && y > lastY && !panelOpen)
        lastY = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [panelOpen])

  useGSAP(
    () => {
      const panel = panelRef.current
      if (!panel) return
      const duration = prefersReducedMotion() ? 0 : 0.7
      if (panelOpen) {
        gsap.to(panel, { height: 'auto', duration, ease: 'expo.out' })
        gsap.fromTo(
          panel.querySelectorAll('[data-filter-option]'),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: duration * 1.2, stagger: 0.03, delay: duration * 0.15 },
        )
      } else {
        gsap.to(panel, { height: 0, duration: duration * 0.8, ease: 'expo.inOut' })
      }
    },
    { dependencies: [panelOpen] },
  )

  const choose = (category) => {
    onFilter(category)
    setPanelOpen(false)
  }

  const renderOptions = (categories) => (
    <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
      {categories.map((category) => (
        <li key={category.id} data-filter-option>
          <button
            type="button"
            aria-pressed={filter === category.id}
            onClick={() => choose(filter === category.id ? null : category.id)}
            className={`pill relative text-lead hover:bg-white hover:text-red ${
              filter === category.id ? 'bg-white text-red' : ''
            }`}
          >
            {category.label}
            <span className="absolute -top-2.5 -right-2.5 grid size-6 place-items-center rounded-full bg-red-deep text-[12px] font-bold text-white">
              {countByCategory(category.id)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <div
        ref={barRef}
        data-nav-theme={barHidden ? undefined : 'dark'}
        className={`sticky top-0 z-30 bg-red text-white transition-transform duration-700 ease-[var(--ease-out-expo)] ${
          barHidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <button
          type="button"
          aria-expanded={panelOpen}
          aria-controls="filter-panel"
          aria-label={t.works.filterHint}
          onClick={() => setPanelOpen((open) => !open)}
          className="block w-full px-(--gutter) py-4 pr-16 text-left md:py-5 md:pr-(--gutter)"
        >
          <span className="flex flex-wrap items-center justify-center gap-x-[clamp(12px,2.6vw,40px)] gap-y-2 text-[15px] md:text-lead">
            <span className="flex items-center gap-2.5 max-md:w-full max-md:justify-center">
              <span>{t.works.iDo}</span>
              <span className="max-md:hidden">
                <SlotPill words={disciplineWords} index={disciplineIndex} dimmed={typeActive} />
              </span>
            </span>
            <span className="flex items-center gap-2.5">
              <span className="md:hidden">
                <SlotPill words={disciplineWords} index={disciplineIndex} dimmed={typeActive} />
              </span>
              <span className="max-md:hidden">{t.works.for}</span>
              <span className="md:hidden">{t.works.forShort}</span>
              <SlotPill words={typeWords} index={typeIndex} dimmed={disciplineActive} />
            </span>
          </span>
        </button>

        <div ref={panelRef} id="filter-panel" className="h-0 overflow-hidden" inert={!panelOpen}>
          <div className="grid gap-8 px-(--gutter) pt-4 pb-10 md:grid-cols-[1fr_1fr] md:gap-16 md:px-[12vw]">
            {renderOptions(DISCIPLINES)}
            <div className="flex flex-col items-center gap-6 md:items-start">
              {renderOptions(PROJECT_TYPES)}
              <button
                type="button"
                data-filter-option
                aria-pressed={filter === null}
                onClick={() => choose(null)}
                className="link-underline inline-flex items-center gap-1 text-lead"
              >
                {t.works.all}
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div data-nav-theme="dark" className="relative bg-red pt-[clamp(32px,6vw,80px)] text-white">
        <h2 className="relative mx-auto w-fit px-(--gutter) text-center text-display font-bold">
          <span data-reveal className="inline-block">
            {t.works.title}
          </span>
          <span
            aria-label={t.works.projectsCount(count)}
            className="absolute top-[-0.48em] right-[calc(var(--gutter)-1.4em)] grid size-[1.55em] place-items-center overflow-hidden rounded-full bg-red-deep text-[0.25em] tracking-[-0.03em] max-md:right-1"
          >
            <span key={count} className="animate-[countIn_0.7s_var(--ease-out-expo)]">
              {count}
            </span>
          </span>
        </h2>

        <Marquee duration={55} className="mt-[clamp(28px,4vw,56px)] border-t border-dotted border-white/60 py-4">
          {[...DISCIPLINES, ...PROJECT_TYPES].map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onFilter(filter === category.id ? null : category.id)}
              aria-pressed={filter === category.id}
              className={`group flex items-baseline gap-1 px-[clamp(16px,2vw,32px)] text-headline whitespace-nowrap transition-opacity duration-500 ${
                filter && filter !== category.id ? 'opacity-40 hover:opacity-100' : ''
              }`}
            >
              <span className="link-underline group-aria-pressed:bg-[length:100%_1px]">{category.label}</span>
              <sup className="text-[0.4em] font-bold">{countByCategory(category.id)}</sup>
              <span aria-hidden="true" className="pl-[clamp(16px,2vw,32px)] text-[0.7em] opacity-60">
                ✳
              </span>
            </button>
          ))}
        </Marquee>
      </div>
    </>
  )
}

/* -------------------------------------------------------------- ProjectItem */

const openHeight = (row, ratio) =>
  Math.max(row.offsetHeight, Math.min((row.offsetWidth / ratio) * 0.62, window.innerHeight * 0.78))

const ProjectItem = ({ project, index }) => {
  const hoverable = useMediaQuery('(hover: hover) and (pointer: fine)')
  const rowRef = useRef(null)
  const timeline = useRef(null)
  const magnet = useRef(null)

  useGSAP(
    () => {
      if (!hoverable) return undefined
      gsap.set('[data-slogan-word]', { yPercent: 110 })
      magnet.current = {
        x: gsap.quickTo('[data-magnet]', 'x', { duration: 1.2, ease: 'power3.out' }),
        y: gsap.quickTo('[data-magnet]', 'y', { duration: 1.2, ease: 'power3.out' }),
      }
      return () => {
        timeline.current?.kill()
        magnet.current = null
      }
    },
    { scope: rowRef, dependencies: [hoverable] },
  )

  const open = (row) => {
    const q = gsap.utils.selector(row)
    const speed = prefersReducedMotion() ? 0.01 : 1
    timeline.current?.kill()
    timeline.current = gsap
      .timeline({ defaults: { duration: 1.1 * speed, ease: 'expo.out' } })
      .to(row, { height: openHeight(row, project.ratio) })
      .to(q('[data-media]'), { clipPath: 'inset(0% 0% 0% 0%)', ease: 'expo.inOut' }, 0)
      .fromTo(q('[data-media] img'), { scale: 1.25 }, { scale: 1, duration: 1.6 * speed }, 0)
      .to(q('[data-ink]'), { color: '#fff', borderColor: '#fff', duration: 0.5 * speed }, 0.15 * speed)
      .fromTo(
        q('[data-slogan-word]'),
        { yPercent: 110 },
        { yPercent: 0, stagger: 0.06, duration: 0.9 * speed },
        0.35 * speed,
      )
  }

  const close = (row) => {
    const q = gsap.utils.selector(row)
    const speed = prefersReducedMotion() ? 0.01 : 1
    timeline.current?.kill()
    magnet.current?.x(0)
    magnet.current?.y(0)
    timeline.current = gsap
      .timeline({ defaults: { duration: 0.8 * speed, ease: 'expo.inOut' } })
      .to(q('[data-slogan-word]'), { yPercent: 110, duration: 0.4 * speed, ease: 'expo.in' }, 0)
      .to(q('[data-media]'), { clipPath: 'inset(50% 0% 50% 0%)' }, 0)
      .to(
        q('[data-ink]'),
        { color: '#111319', borderColor: '#111319', duration: 0.3 * speed, clearProps: 'color,borderColor' },
        0.2 * speed,
      )
      .to(row, { height: 'auto' }, 0)
  }

  const follow = (event) => {
    if (!magnet.current || prefersReducedMotion()) return
    const bounds = event.currentTarget.getBoundingClientRect()
    magnet.current.x((event.clientX - bounds.left - bounds.width / 2) * 0.08)
    magnet.current.y((event.clientY - bounds.top - bounds.height / 2) * 0.12)
  }

  const tags = (
    <span data-ink className="flex flex-col items-start gap-1 pt-[0.35em] text-ink">
      {project.categories.map((category) => (
        <span key={category} data-ink className="tag">
          {TAG_LABELS[category]}
        </span>
      ))}
    </span>
  )

  if (!hoverable) {
    return (
      <article data-project className="rule-dotted py-8 text-ink">
        <div className="flex items-start justify-center gap-2">
          <h3 className="text-work font-normal">{project.title}</h3>
          <span className="text-[10px]">{tags}</span>
        </div>
        <div className="mt-5 overflow-hidden" style={{ backgroundColor: project.color, aspectRatio: project.ratio }}>
          <img
            src={project.image}
            alt={`${project.title}: ${project.description}`}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="size-full object-cover"
          />
        </div>
        <p className="mt-3 text-sm text-ink/70">{project.description}</p>
      </article>
    )
  }

  return (
    <article
      ref={rowRef}
      data-project
      tabIndex={0}
      aria-label={`${project.title}: ${project.description}`}
      onPointerEnter={(event) => open(event.currentTarget)}
      onPointerLeave={(event) => close(event.currentTarget)}
      onPointerMove={follow}
      onFocus={(event) => open(event.currentTarget)}
      onBlur={(event) => close(event.currentTarget)}
      className="relative -mx-(--gutter) overflow-hidden outline-none"
    >
      <div data-media className="absolute inset-0" style={{ backgroundColor: project.color, clipPath: 'inset(50% 0% 50% 0%)' }}>
        <img src={project.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
        <span className="absolute inset-0 bg-black/15" />
      </div>

      <div className="relative mx-(--gutter) rule-dotted">
        <div className="flex items-start justify-center py-[clamp(28px,3.2vw,46px)]">
          <div data-magnet className="flex items-start gap-3">
            <h3 data-ink className="text-work font-normal text-ink">
              {project.title}
            </h3>
            {tags}
          </div>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="absolute bottom-6 left-(--gutter) flex gap-[0.3em] text-headline font-bold text-white"
      >
        {project.slogan.map((word, i) => (
          <span key={`${word}-${i}`} className="block overflow-hidden">
            <span data-slogan-word className="block">
              {word}
            </span>
          </span>
        ))}
      </p>
      <p className="absolute right-(--gutter) bottom-7 max-w-[300px] text-right text-[13px] leading-snug text-white opacity-0 transition-opacity duration-700 [article:hover_&]:opacity-100 [article:focus_&]:opacity-100">
        {project.description}
      </p>
    </article>
  )
}

/* ---------------------------------------------------------------- Portfolio */

const Portfolio = ({ projects, filterKey }) => {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const pageSize = isMobile ? PAGE_SIZE_MOBILE : PAGE_SIZE_DESKTOP
  const listRef = useRef(null)

  // What is on screen lags behind `projects` while the old list animates out.
  const [shown, setShown] = useState({ projects, filterKey })
  const [pages, setPages] = useState(1)
  const visibleCount = pages * pageSize
  const firstVisibleNew = useRef(0)
  const hasMounted = useRef(false)

  useEffect(() => {
    if (filterKey === shown.filterKey) return undefined
    const rows = listRef.current?.querySelectorAll('[data-project]')
    const swap = () => {
      firstVisibleNew.current = 0
      setPages(1)
      setShown({ projects, filterKey })
    }
    if (!rows?.length || prefersReducedMotion()) {
      swap()
      return undefined
    }
    const tween = gsap.to(rows, {
      autoAlpha: 0,
      y: -24,
      duration: 0.35,
      stagger: 0.025,
      ease: 'power2.in',
      onComplete: swap,
    })
    return () => tween.kill()
  }, [filterKey, projects, shown.filterKey])

  // Animate newly rendered rows in (after a filter swap or "load more").
  useGSAP(
    () => {
      const rows = gsap.utils.toArray('[data-project]', listRef.current).slice(firstVisibleNew.current)
      ScrollTrigger.refresh()
      if (!rows.length || prefersReducedMotion()) return

      if (!hasMounted.current) {
        hasMounted.current = true
        gsap.set(rows, { autoAlpha: 0, y: 60 })
        ScrollTrigger.batch(rows, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              stagger: 0.08,
              ease: 'expo.out',
              clearProps: 'transform',
            }),
        })
        return
      }
      gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 60 },
        { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.06, ease: 'expo.out', clearProps: 'transform' },
      )
    },
    { scope: listRef, dependencies: [shown.filterKey, visibleCount] },
  )

  const loadMore = () => {
    firstVisibleNew.current = visibleCount
    setPages((count) => count + 1)
  }

  const visible = shown.projects.slice(0, visibleCount)
  const hasMore = shown.projects.length > visibleCount

  return (
    <div data-nav-theme="light" className="bg-cream px-[13px] pb-[clamp(80px,16vw,240px)]">
      <div className="bg-white px-(--gutter)">
        <div ref={listRef}>
          {visible.map((project, index) => (
            <ProjectItem key={project.slug} project={project} index={index} />
          ))}
        </div>

        {visible.length === 0 && <p className="py-24 text-center text-lead">{t.works.empty}</p>}

        {hasMore && (
          <div className="rule-dotted flex justify-center py-10">
            <button type="button" onClick={loadMore} className="pill group gap-2 text-lead hover:bg-ink hover:text-white">
              {t.works.loadMore}
              <Plus size={20} strokeWidth={1.5} className="transition-transform duration-500 group-hover:rotate-90" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------- Works */

/** Owns the category filter shared by the expertise bar and the project list. */
export const Works = () => {
  const [filter, setFilter] = useState(null)
  const rootRef = useRef(null)
  useScrollReveal(rootRef)

  const projects = useMemo(
    () => (filter ? PROJECTS.filter((project) => project.categories.includes(filter)) : PROJECTS),
    [filter],
  )

  return (
    <>
      <section ref={rootRef} id="works" aria-label={t.works.title} className="relative">
        <Expertise filter={filter} onFilter={setFilter} count={projects.length} />
        <Portfolio projects={projects} filterKey={filter ?? 'all'} />
      </section>

      <div data-nav-theme="light" className="bg-cream pb-[clamp(60px,7vw,90px)]">
        <Kicker as="p">{t.gotProject}</Kicker>
      </div>
    </>
  )
}
