import { Link } from 'react-router-dom'
import { ArrowUpRightIcon } from '../../icons.jsx'
import { useI18n } from '../../i18n'

const UnitCard = ({ unit, showCluster = true, className = '', ...rest }) => {
  const { t } = useI18n()
  const tag = unit.pool ? t('grid.pool') : unit.jacuzzi ? t('grid.jacuzzi') : null

  return (
    <Link to={`/villas/${unit.clusterSlug}/${unit.slug}`} className={`group block ${className}`} {...rest}>
      <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-surface">
        <img
          src={unit.cover}
          alt={t('card.alt', { label: unit.label })}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-medium tracking-[-0.02em]">
            {showCluster ? unit.label : t('card.villa', { code: unit.code })}
          </h3>
          <p className="mt-1 text-[0.9375rem] text-muted">
            {t('card.specs', unit)}
          </p>
          {tag && <p className="mt-2 inline-block rounded-full bg-surface px-3 py-1 text-xs text-ink">{tag}</p>}
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color,border-color] duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
          <ArrowUpRightIcon className="size-4" strokeWidth={2} />
        </span>
      </div>
    </Link>
  )
}

export default UnitCard
