import { Link } from 'react-router-dom'
import { brand, navLinks, contact, NAV_KEYS } from '../brand.js'
import { siteConfig } from '../../../config/siteConfig.js'
import { useI18n } from '../i18n'
import Logo from './Logo'

const Footer = () => {
  const { t } = useI18n()

  return (
    <footer className="mx-auto max-w-7xl px-5 pt-20 pb-10 md:px-8">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="h-10" />
          <p className="mt-6 max-w-[28ch] text-[0.9375rem] leading-relaxed text-muted">{contact.address}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-7">
          <div>
            <h3 className="text-sm text-muted">{t('footer.explore')}</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-[0.9375rem] hover:text-accent">{t(`nav.${NAV_KEYS[l.path]}`)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm text-muted">{t('footer.contact')}</h3>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem] [overflow-wrap:anywhere]">
              <li><a href={contact.whatsapp} target={contact.isSample ? undefined : '_blank'} rel="noreferrer" className="hover:text-accent">{contact.phone}</a></li>
              <li><a href={`mailto:${contact.email}`} className="hover:text-accent">{contact.email}</a></li>
              <li><a href={contact.maps} target="_blank" rel="noreferrer" className="hover:text-accent">{t('footer.directions')}</a></li>
            </ul>
          </div>
        </nav>
      </div>

      <p className="mt-20 border-t border-line pt-6 text-sm text-muted">
        © {siteConfig.year} {brand.name}. {t('footer.rights')}
      </p>
    </footer>
  )
}

export default Footer
