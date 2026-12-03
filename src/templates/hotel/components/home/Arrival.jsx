import { Link } from 'react-router-dom'
import { MapPinIcon } from '../../icons.jsx'
import { photos } from '../../data/photos.js'
import { contact } from '../../brand.js'
import { useI18n } from '../../i18n'

const Arrival = () => {
  const { t } = useI18n()

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-12 px-5 pb-28 md:grid-cols-12 md:px-8 md:pb-40">
      <div className="md:col-span-5">
        <h2 data-reveal className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          {t('home.arrival.title')}
        </h2>
        <p data-reveal className="mt-6 max-w-[40ch] text-lg leading-relaxed text-muted">{t('home.arrival.body')}</p>
        <Link
          data-reveal
          to="/contact#nearby"
          className="mt-6 inline-block text-[0.9375rem] text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-current"
        >
          {t('home.arrival.nearby')}
        </Link>
        <a
          data-reveal
          href={contact.maps}
          target="_blank"
          rel="noreferrer"
          className="group mt-10 flex max-w-sm items-start gap-4 border-t border-line pt-6"
        >
          <MapPinIcon className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
          <span>
            <span className="block text-ink">{contact.address}</span>
            <span className="mt-1 block text-[0.9375rem] text-muted underline decoration-line underline-offset-4 transition-colors group-hover:text-ink group-hover:decoration-current">
              {t('footer.directions')}
            </span>
          </span>
        </a>
      </div>

      <div data-reveal className="overflow-hidden rounded-3xl bg-surface md:col-span-6 md:col-start-7">
        <img src={photos.village} alt={t('home.arrival.alt')} loading="lazy" className="aspect-[16/10] w-full object-cover" />
      </div>
    </section>
  )
}

export default Arrival
