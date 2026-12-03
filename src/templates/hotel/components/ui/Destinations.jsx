import { ArrowUpRightIcon } from '../../icons.jsx'
import { destinations } from '../../data/catalog.js'
import { brand } from '../../brand.js'
import { useI18n } from '../../i18n'

const groups = [
  { title: 'destinations.within', items: destinations.filter((d) => d.km <= 5) },
  { title: 'destinations.further', items: destinations.filter((d) => d.km > 5) },
]

// Searches Google Maps near the business (destinations are generic sample names).
const directionsUrl = (name) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${brand.location}`.trim())}`

const Destinations = () => {
  const { t, locale, lang } = useI18n()
  const km = (n) => n.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

  return (
  <div className="flex flex-col gap-10">
    {groups.map((g) => (
      <div key={g.title}>
        <h3 className="px-4 text-sm text-muted">{t(g.title)}</h3>
        <ul className="mt-2">
          {g.items.map((d) => (
            <li key={d.name.en}>
              <a
                href={directionsUrl(d.name[lang])}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-300 hover:bg-surface"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{d.name[lang]}</span>
                  <span className="block text-[0.9375rem] text-muted">{d.note[lang]}</span>
                </span>
                <span className="shrink-0 text-[0.9375rem] tabular-nums text-muted">{km(d.km)} km</span>
                <ArrowUpRightIcon
                  className="size-4 shrink-0 text-muted transition-[transform,color] duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={2}
                  aria-label={t('destinations.directions')}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
    <p className="px-4 text-sm text-muted">{t('destinations.note')}</p>
  </div>
  )
}

export default Destinations
