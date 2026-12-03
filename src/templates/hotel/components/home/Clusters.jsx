import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from '../../icons.jsx'
import { useCatalog } from '../../data/catalog'
import { useI18n } from '../../i18n'

// Asymmetric 2x2: wide/narrow on the first row, narrow/wide on the second.
const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']
const ratios = ['aspect-[4/3] md:aspect-[16/10]', 'aspect-[4/3] md:aspect-[5/4]', 'aspect-[4/3] md:aspect-[5/4]', 'aspect-[4/3] md:aspect-[16/10]']

const Clusters = () => {
  const { villas: clusters } = useCatalog()
  const { t, feature } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-40">
      <h2 data-reveal className="max-w-2xl text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">
        {t('home.clusters.title')}
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-16 md:grid-cols-12 md:gap-y-16">
        {clusters.map((c, i) => (
          <Link
            key={c.name}
            to={`/villas/${c.slug}`}
            data-reveal
            className={`group block ${spans[i % 4]} ${i % 2 === 1 ? 'md:mt-16' : ''}`}
          >
            <div className={`overflow-hidden rounded-3xl bg-surface ${ratios[i % 4]}`}>
              <img
                src={c.image}
                alt={t('home.clusters.alt', { name: c.name })}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{c.name}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{t('home.clusters.count', { n: c.villas, beds: c.bedrooms })}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">{c.highlights.map(feature).join(', ')}</p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color] duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUpRightIcon className="size-4" strokeWidth={2} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Clusters
