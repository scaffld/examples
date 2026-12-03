import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../icons.jsx'
import UnitGrid from '../components/ui/UnitGrid'
import { useCatalog } from '../data/catalog'
import { useI18n } from '../i18n'
import { useReveal } from '../motion.js'

const Villas = () => {
  const root = useRef(null)
  const { villas, allUnits, totals } = useCatalog()
  const { t } = useI18n()
  useReveal(root)

  return (
    <main ref={root} className="mx-auto max-w-7xl px-5 pt-32 pb-28 md:px-8 md:pt-40 md:pb-40">
      <title>{t('meta.villas')}</title>

      <header className="max-w-3xl">
        <h1 data-reveal className="text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[1.04] tracking-[-0.04em]">
          {t('villas.title', { n: totals.villas, c: totals.clusters })}
        </h1>
        <p data-reveal className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">
          {t('villas.sub', { g: totals.guests })}
        </p>
      </header>

      <ul className="mt-16 md:mt-24">
        {villas.map((v) => (
          <li key={v.slug} data-reveal className="border-t border-line">
            <Link
              to={`/villas/${v.slug}`}
              className="group grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-12 md:gap-8 md:py-10"
            >
              <div className="md:col-span-7">
                <h2 className="flex items-center gap-4 text-[clamp(2rem,4.4vw,3.5rem)] font-medium tracking-[-0.035em] transition-transform duration-700 ease-spring group-hover:translate-x-2 motion-reduce:transition-none">
                  {v.name}
                  <ArrowRightIcon className="size-6 -translate-x-3 text-accent opacity-0 transition-[transform,opacity] duration-500 ease-spring group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={2} />
                </h2>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-muted">{t('villas.describe', v)}</p>
              </div>
              <div className="overflow-hidden rounded-3xl bg-surface md:col-span-4 md:col-start-9">
                <img
                  src={v.image}
                  alt={t('villas.rowAlt', { name: v.name })}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.05]"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <section id="all" className="mt-28 scroll-mt-24 md:mt-40">
        <h2 data-reveal className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {t('villas.all')}
        </h2>
        <div data-reveal className="mt-10">
          <UnitGrid units={allUnits} />
        </div>
      </section>
    </main>
  )
}

export default Villas
