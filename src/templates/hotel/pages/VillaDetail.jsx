import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRightIcon } from '../icons.jsx'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import UnitGrid from '../components/ui/UnitGrid'
import Lightbox from '../components/ui/Lightbox'
import NotFound from './NotFound'
import { useCatalog } from '../data/catalog'
import { useI18n } from '../i18n'
import { gsap, useGSAP, useReveal, MOTION_OK } from '../motion.js'

// Five photos from across the cluster's room types, interleaved so one type doesn't dominate.
function mosaicPhotos(v) {
  const sets = [...new Map(v.units.map((u) => [u.roomTypeLabel, u.photos])).values()]
  const out = []
  for (let i = 0; out.length < 5 && sets.some((s) => s[i]); i++) {
    for (const s of sets) if (s[i] && out.length < 5) out.push(s[i])
  }
  return out
}

// 5 cells: one large tile and four small ones. On desktop the grid has fixed row heights
// so the small tiles always fill the big tile's height exactly.
const tiles = [
  'col-span-2 row-span-2 aspect-square md:aspect-auto',
  'aspect-[4/3] md:aspect-auto',
  'aspect-[4/3] md:aspect-auto',
  'aspect-[4/3] md:aspect-auto',
  'aspect-[4/3] md:aspect-auto',
]

const VillaDetail = () => {
  const { villa: slug } = useParams()
  const { villas, findVilla } = useCatalog()
  const { t } = useI18n()
  const v = findVilla(slug)
  const root = useRef(null)
  const [photo, setPhoto] = useState(null)
  useReveal(root)

  useGSAP(() => {
    const hero = root.current?.querySelector('[data-hero]')
    if (!hero) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo(hero.firstElementChild, { yPercent: -5 }, {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  if (!v) return <NotFound title={t('cluster.notFound')} back={{ to: '/villas', label: t('cluster.seeAll') }} />

  const photos = mosaicPhotos(v)
  const next = villas[(villas.indexOf(v) + 1) % villas.length]
  const stats = [
    { value: v.villas, label: t('cluster.stats.villas', { n: v.villas }) },
    { value: v.bedrooms, label: t('cluster.stats.bedrooms') },
    { value: v.pools, label: t('cluster.stats.pools') },
    { value: v.jacuzzis, label: t('cluster.stats.jacuzzis') },
  ].filter((s) => s.value !== 0)

  return (
    <main ref={root} className="mx-auto max-w-7xl px-5 pt-28 pb-28 md:px-8 md:pt-32 md:pb-40">
      <title>{t('meta.cluster', { name: v.name })}</title>
      <Breadcrumbs items={[{ label: t('nav.villas'), to: '/villas' }, { label: v.name }]} />

      <header className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <h1 data-reveal className="text-[clamp(3rem,8vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.045em]">{v.name}</h1>
          <p data-reveal className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">{t('villas.describe', v)}</p>
        </div>
        <dl data-reveal className="grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-5">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="text-4xl font-light tracking-[-0.04em]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div data-hero data-reveal className="relative mt-12 aspect-[4/3] overflow-hidden rounded-3xl bg-surface md:mt-16 md:aspect-[21/9]">
        <img src={v.image} alt={t('cluster.heroAlt', { name: v.name })} className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover" />
      </div>

      {photos.length === 5 && (
        <section className="mt-28 md:mt-40">
          <h2 data-reveal className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">{t('cluster.inside', { name: v.name })}</h2>
          <div className="mt-10 grid grid-cols-2 gap-3 md:h-[min(42vw,600px)] md:grid-cols-4 md:grid-rows-2 md:gap-4">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                data-reveal
                onClick={() => setPhoto(i)}
                aria-label={t('cluster.openPhoto', { i: i + 1, name: v.name })}
                className={`group cursor-zoom-in overflow-hidden rounded-3xl bg-surface ${tiles[i]}`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.05]" />
              </button>
            ))}
          </div>
          <Lightbox
            photos={photos}
            index={photo ?? 0}
            open={photo !== null}
            onClose={() => setPhoto(null)}
            onIndex={setPhoto}
            alt={t('cluster.inside', { name: v.name })}
          />
        </section>
      )}

      <section className="mt-28 md:mt-40">
        <h2 data-reveal className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">{t('cluster.choose')}</h2>
        <div data-reveal className="mt-10">
          <UnitGrid units={v.units} showCluster={false} />
        </div>
      </section>

      <Link to={`/villas/${next.slug}`} className="group mt-28 flex items-center justify-between gap-6 border-t border-line pt-8 md:mt-40">
        <span>
          <span className="block text-sm text-muted">{t('cluster.next')}</span>
          <span className="mt-1 block text-[clamp(2rem,5vw,4rem)] font-medium tracking-[-0.04em] transition-transform duration-700 ease-spring group-hover:translate-x-2">
            {next.name}
          </span>
        </span>
        <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color,border-color] duration-500 ease-spring group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
          <ArrowRightIcon className="size-5" strokeWidth={2} />
        </span>
      </Link>
    </main>
  )
}

// Keyed on the slug so moving between clusters remounts cleanly (fresh reveals and triggers).
const VillaDetailRoute = () => <VillaDetail key={useParams().villa} />

export default VillaDetailRoute
