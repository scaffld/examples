import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRightIcon, CheckIcon } from '../icons.jsx'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Gallery from '../components/ui/Gallery'
import UnitCard from '../components/ui/UnitCard'
import Magnetic from '../components/ui/Magnetic'
import CopyButton from '../components/ui/CopyButton'
import NotFound from './NotFound'
import { useCatalog } from '../data/catalog'
import { useI18n } from '../i18n'
import { contact } from '../brand.js'
import { useReveal } from '../motion.js'

const UnitDetail = () => {
  const { villa: villaSlug, unit: unitSlug } = useParams()
  const { findVilla, findUnit } = useCatalog()
  const { t, feature } = useI18n()
  const v = findVilla(villaSlug)
  const u = findUnit(villaSlug, unitSlug)
  const root = useRef(null)
  useReveal(root)

  if (!u) {
    return (
      <NotFound
        title={t('unit.notFound')}
        back={v ? { to: `/villas/${v.slug}`, label: t('unit.backCluster', { name: v.name }) } : { to: '/villas', label: t('cluster.seeAll') }}
      />
    )
  }

  const others = v.units.filter((x) => x.code !== u.code)
  const specs = [
    { value: u.bedrooms, label: t('unit.bedrooms', { n: u.bedrooms }) },
    { value: u.bathrooms, label: t('unit.bathrooms', { n: u.bathrooms }) },
    { value: u.capacity, label: t('unit.guests') },
  ]
  const bookHref = `/contact?villa=${encodeURIComponent(u.label)}#book`

  return (
    <main ref={root} className="mx-auto max-w-7xl px-5 pt-28 pb-28 md:px-8 md:pt-32 md:pb-40">
      <title>{t('meta.unit', { label: u.label })}</title>
      <Breadcrumbs items={[{ label: t('nav.villas'), to: '/villas' }, { label: v.name, to: `/villas/${v.slug}` }, { label: u.code }]} />

      <header className="mt-8 md:mt-10">
        <h1 data-reveal className="text-[clamp(2.6rem,6.5vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          {v.name} <span className="text-muted">{u.code}</span>
        </h1>
        <p data-reveal className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">{t('unit.describe', u)}</p>
      </header>

      <div data-reveal className="mt-10 md:mt-14">
        <Gallery photos={u.photos} alt={u.label} />
        {u.roomTypeLabel && <p className="mt-2 text-sm text-muted">{t('unit.photosNote', { label: u.roomTypeLabel })}</p>}
      </div>

      <div className="mt-16 grid grid-cols-1 gap-14 md:mt-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <dl data-reveal className="grid grid-cols-3 gap-6 border-t border-line pt-8">
            {specs.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="text-4xl font-light tracking-[-0.04em] md:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>

          {u.highlights.length > 0 && (
            <section data-reveal className="mt-14">
              <h2 className="text-2xl font-medium tracking-[-0.02em]">{t('unit.highlights')}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {u.highlights.map((f) => (
                  <li key={f} className="rounded-full bg-surface px-4 py-2 text-[0.9375rem]">{feature(f)}</li>
                ))}
              </ul>
            </section>
          )}

          <section data-reveal className="mt-14">
            <h2 className="text-2xl font-medium tracking-[-0.02em]">{t('unit.amenities')}</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {u.amenities.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[0.9375rem]">
                  <CheckIcon className="size-4 shrink-0 text-accent" strokeWidth={2.25} />
                  {feature(f)}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div data-reveal className="rounded-3xl bg-surface p-7 md:p-9 lg:sticky lg:top-28">
            <h2 className="text-2xl font-medium tracking-[-0.02em]">{t('unit.stayAt', { code: u.code })}</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {t('unit.stayBody')}
            </p>
            <Magnetic className="mt-7">
              <Link to={bookHref} className="btn btn-primary">
                {t('nav.book')}
                <ArrowRightIcon className="btn-icon size-4" strokeWidth={2} />
              </Link>
            </Magnetic>
            <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
              <span>
                <span className="block text-sm text-muted">{t('unit.call')}</span>
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="text-[0.9375rem] hover:text-accent">{contact.phone}</a>
              </span>
              <CopyButton value={contact.phone} label={t('contact.copyPhone')} />
            </div>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="mt-28 md:mt-40">
          <div className="flex items-end justify-between gap-6">
            <h2 data-reveal className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">{t('unit.moreIn', { name: v.name })}</h2>
            <Link to={`/villas/${v.slug}`} className="shrink-0 text-[0.9375rem] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-current">
              {t('unit.seeAll', { n: v.villas })}
            </Link>
          </div>
          <div data-reveal className="-mx-5 mt-10 flex snap-x scroll-px-5 gap-6 overflow-x-auto px-5 pb-4 md:mx-0 md:scroll-px-0 md:px-0 [scrollbar-width:thin]">
            {others.map((x) => (
              <UnitCard key={x.code} unit={x} showCluster={false} className="w-[78vw] shrink-0 snap-start sm:w-80" />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

// Keyed on the route so moving between villas remounts cleanly (fresh reveals, gallery at photo 1).
const UnitDetailRoute = () => {
  const { villa, unit } = useParams()
  return <UnitDetail key={`${villa}/${unit}`} />
}

export default UnitDetailRoute
