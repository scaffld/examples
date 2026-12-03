import { photos } from '../../data/photos.js'
import { useI18n } from '../../i18n'

const features = ['Private Pool', 'Jacuzzi', 'Rooftop', 'Karaoke', 'Mini Kitchen', 'Sunken Lounge', 'Smart TV', 'WiFi']

const Interior = () => {
  const { t, feature } = useI18n()

  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="overflow-hidden rounded-3xl lg:col-span-7">
          <img src={photos.living} alt={t('home.interior.alt')} loading="lazy" className="aspect-[4/3] w-full object-cover" />
        </div>

        <div className="lg:col-span-5">
          <h2 data-reveal className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.03em]">
            {t('home.interior.title')}
          </h2>
          <p data-reveal className="mt-6 max-w-[42ch] text-lg leading-relaxed text-muted">{t('home.interior.body')}</p>
          <ul data-reveal className="mt-10 flex flex-wrap gap-2">
            {features.map((f) => (
              <li key={f} className="rounded-full bg-bg px-4 py-2 text-[0.9375rem] text-ink">
                {feature(f)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Interior
