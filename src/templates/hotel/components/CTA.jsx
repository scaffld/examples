import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../icons.jsx'
import Magnetic from './ui/Magnetic'
import { contact } from '../brand.js'
import { useI18n } from '../i18n'

const CTA = () => {
  const { t } = useI18n()

  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
      <div data-reveal className="rounded-3xl bg-surface px-6 py-16 md:px-16 md:py-24">
        <h2 className="max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.035em]">
          {t('cta.title')}
          <span className="block text-muted">{t('cta.sub')}</span>
        </h2>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <Magnetic className="self-start">
            <Link to="/contact#book" className="btn btn-primary">
              {t('nav.book')}
              <ArrowRightIcon className="btn-icon size-4" strokeWidth={2} />
            </Link>
          </Magnetic>
          <p className="text-[0.9375rem] text-muted">
            {t('cta.orEmail')}{' '}
            <a href={`mailto:${contact.email}`} className="text-ink underline decoration-line underline-offset-4 hover:decoration-current">
              {contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default CTA
