import { useMemo, useRef, useState } from 'react'
import { worldMapDots, worldMapPins, worldMapSize } from '../assets/worldMapDots.js'
import { siteConfig } from '../config/content.js'
import { cn } from '../lib/cn.js'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'
import { ArrowLink } from './ui/ArrowLink.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

const HIGHLIGHT_RADIUS = 14

/** Curved connection from headquarters to a region marker. */
const arcPath = ([x1, y1], [x2, y2]) => {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.28
  return `M${x1},${y1} Q${mx},${my} ${x2},${y2}`
}

const WorldMap = ({ regions, activeRegion, hqLabel }) => {
  const hq = worldMapPins.hq
  const active = regions.find((region) => region.id === activeRegion)
  const activePin = active ? worldMapPins[active.pin] : null

  // Dots near the hovered region are tinted to show its footprint.
  const highlighted = useMemo(() => {
    if (!activePin) return new Set()
    const set = new Set()
    worldMapDots.forEach(([x, y], index) => {
      if (Math.hypot(x - activePin[0], (y - activePin[1]) * 1.3) < HIGHLIGHT_RADIUS) set.add(index)
    })
    return set
  }, [activePin])

  return (
    <svg
      viewBox={`0 0 ${worldMapSize.width} ${worldMapSize.height}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Map of operating regions: ${regions.map((r) => r.name).join(', ')}. Headquarters in ${hqLabel.replace(' HQ', '')}.`}
    >
      <g data-map-dots>
        {worldMapDots.map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={0.26}
            className={cn('transition-[fill] duration-500', highlighted.has(index) ? 'fill-moss-300' : 'fill-white/22')}
          />
        ))}
      </g>

      <g fill="none" strokeWidth={0.18} strokeLinecap="round">
        {regions.map((region) => (
          <path
            key={region.id}
            data-map-arc
            d={arcPath(hq, worldMapPins[region.pin])}
            pathLength={1}
            strokeDasharray="1"
            className={cn(
              'transition-[stroke] duration-500',
              activeRegion === region.id ? 'stroke-lime' : 'stroke-white/35',
            )}
          />
        ))}
      </g>

      {regions.map((region) => {
        const [x, y] = worldMapPins[region.pin]
        const isActive = activeRegion === region.id
        return (
          <g key={region.id} data-map-pin>
            <circle cx={x} cy={y} r={0.9} className="map-pulse fill-moss-300/60" />
            <circle
              cx={x}
              cy={y}
              r={isActive ? 0.95 : 0.7}
              className={cn('transition-all duration-500', isActive ? 'fill-lime' : 'fill-moss-300')}
            />
          </g>
        )
      })}

      <g data-map-pin>
        <circle cx={hq[0]} cy={hq[1]} r={1.3} className="map-pulse fill-lime/70" />
        <rect x={hq[0] - 0.9} y={hq[1] - 0.9} width={1.8} height={1.8} className="fill-lime" />
        <text
          x={hq[0] + 1.7}
          y={hq[1] + 0.42}
          className="fill-white font-sans text-[1.15px] font-semibold tracking-[0.12em]"
        >
          {hqLabel.toUpperCase()}
        </text>
      </g>
    </svg>
  )
}

export const GlobalPresence = () => {
  const { globalPresence } = siteConfig
  const [activeRegion, setActiveRegion] = useState(null)
  const rootRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-map]', start: 'top 75%', once: true } })
        tl.from('[data-map-dots] circle', { autoAlpha: 0, duration: 0.6, stagger: { amount: 1.2, from: 'random' } })
          .fromTo(
            '[data-map-arc]',
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.15 },
            0.5,
          )
          .from('[data-map-pin]', { autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 0.9)
      })
    },
    { scope: rootRef },
  )

  return (
    <section
      ref={rootRef}
      id="global"
      aria-labelledby="global-title"
      className="relative isolate overflow-hidden bg-charcoal py-24 text-white sm:py-32"
    >
      <img
        src={globalPresence.backgroundImage.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-[0.16] mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal via-charcoal/70 to-charcoal"
      />

      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-lime" data-reveal>
              {globalPresence.label}
            </p>
            <RevealWords id="global-title" text={globalPresence.title} className="display-md mt-6 max-w-[16ch]" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="leading-relaxed text-white/70" data-reveal>
              {globalPresence.body}
            </p>
            <dl className="mt-10 grid grid-cols-3 border-t border-white/15" data-reveal-stagger>
              {globalPresence.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse border-r border-white/15 pt-6 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4"
                >
                  <dt className="mt-2 text-xs leading-snug text-white/60">{stat.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-map className="relative mt-16 -mx-5 sm:mx-0 lg:mt-20">
          <WorldMap
            regions={globalPresence.regions}
            activeRegion={activeRegion}
            hqLabel={globalPresence.headquarters}
          />
        </div>

        <ul className="mt-12 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
          {globalPresence.regions.map((region) => (
            <li key={region.id}>
              <button
                type="button"
                onPointerEnter={() => setActiveRegion(region.id)}
                onPointerLeave={() => setActiveRegion(null)}
                onFocus={() => setActiveRegion(region.id)}
                onBlur={() => setActiveRegion(null)}
                onClick={() => setActiveRegion(activeRegion === region.id ? null : region.id)}
                aria-pressed={activeRegion === region.id}
                className="group relative w-full border-b border-white/15 py-6 text-left sm:pr-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-0 left-0 h-0.5 w-full origin-left bg-lime transition-transform duration-700 ease-out-expo',
                    activeRegion === region.id ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
                <span className="block font-display text-xl font-semibold">{region.name}</span>
                <span className="mt-2 block text-sm text-white/60">{region.summary}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-12" data-reveal>
          <ArrowLink href={globalPresence.cta.href} tone="light">
            {globalPresence.cta.label}
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}
