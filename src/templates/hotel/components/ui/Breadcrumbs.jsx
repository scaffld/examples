import { Link } from 'react-router-dom'
import { ChevronRightIcon } from '../../icons.jsx'
import { useI18n } from '../../i18n'

/** items: [{ label, to? }]; the last item is the current page. */
const Breadcrumbs = ({ items }) => {
  const { t } = useI18n()
  return (
  <nav aria-label={t('breadcrumb')}>
    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
      {items.map((item, i) => (
        <li key={item.label} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRightIcon className="size-3.5" strokeWidth={2} aria-hidden />}
          {item.to ? (
            <Link to={item.to} className="transition-colors hover:text-ink">{item.label}</Link>
          ) : (
            <span aria-current="page" className="text-ink">{item.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
  )
}

export default Breadcrumbs
