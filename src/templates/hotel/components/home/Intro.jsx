import { useCatalog } from '../../data/catalog'
import { useI18n } from '../../i18n'

const Intro = () => {
  const { totals } = useCatalog()
  const { t } = useI18n()
  const stats = [
    { value: totals.villas, label: t('home.intro.stats.villas') },
    { value: totals.clusters, label: t('home.intro.stats.clusters') },
    { value: totals.bedrooms, label: t('home.intro.stats.bedrooms') },
    { value: totals.guests, label: t('home.intro.stats.guests') },
  ]

  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40">
      <p data-reveal className="max-w-4xl text-[clamp(1.6rem,3.2vw,2.6rem)] font-normal leading-[1.25] tracking-[-0.02em]">
        {t('home.intro.lead', { n: totals.villas })}{' '}
        <span className="text-muted">{t('home.intro.rest')}</span>
      </p>

      <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-10 md:mt-28 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} data-reveal className="flex flex-col-reverse gap-2">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="text-5xl font-light tracking-[-0.04em] md:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Intro
