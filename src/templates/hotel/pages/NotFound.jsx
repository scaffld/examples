import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'

const NotFound = ({ title, back }) => {
  const { t } = useI18n()
  const link = back ?? { to: '/', label: t('notFound.home') }

  return (
    <main className="mx-auto flex min-h-[70dvh] max-w-7xl flex-col items-start justify-center px-5 pt-32 pb-20 md:px-8">
      <title>{t('meta.notFound')}</title>
      <h1 className="text-[clamp(2.2rem,5vw,4rem)] font-medium tracking-[-0.035em]">{title ?? t('notFound.title')}</h1>
      <p className="mt-4 text-lg text-muted">{t('notFound.body')}</p>
      <Link to={link.to} className="btn btn-primary mt-8">{link.label}</Link>
    </main>
  )
}

export default NotFound
