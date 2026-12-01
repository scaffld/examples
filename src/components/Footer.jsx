import { siteConfig } from '../config/siteConfig.js'
import { navLinks } from '../data/content.js'
import { useSmoothScroll } from '../lib/scrollContext.js'
import { Wordmark } from './ui.jsx'

export const Footer = () => {
  const { scrollToId } = useSmoothScroll()
  const go = (id) => (event) => {
    event.preventDefault()
    scrollToId(id)
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Wordmark className="wordmark--xl" />
            <p>{siteConfig.service}</p>
            {siteConfig.hasLocation && <p>{siteConfig.location}</p>}
          </div>

          <nav aria-label="Footer">
            <h2 className="site-footer__heading">Explore</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={go(link.id)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {(siteConfig.email || siteConfig.phone) && (
            <div>
              <h2 className="site-footer__heading">Get in touch</h2>
              <ul>
                {siteConfig.email && (
                  <li>
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  </li>
                )}
                {siteConfig.phone && (
                  <li>
                    <a href={siteConfig.telUrl}>{siteConfig.phone}</a>
                  </li>
                )}
                {siteConfig.whatsappUrl && (
                  <li>
                    <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="site-footer__bottom">
          <p>
            &copy; {siteConfig.year} {siteConfig.business}. All rights reserved.
          </p>
          <a href="#top" onClick={go('top')}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
