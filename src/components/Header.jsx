import { useCallback, useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/content.js'
import { siteConfig } from '../config/siteConfig.js'
import { useSmoothScroll } from '../lib/scrollContext.js'
import { Wordmark } from './ui.jsx'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export const Header = () => {
  const { scrollToId, lock, unlock } = useSmoothScroll()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  // Header turns solid once the hero has scrolled away.
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px' },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const close = useCallback(
    (returnFocus = true) => {
      setOpen(false)
      unlock()
      if (returnFocus) toggleRef.current?.focus()
    },
    [unlock],
  )

  // Escape to close + focus trap while the mobile menu is open.
  useEffect(() => {
    if (!open) return undefined
    lock()
    const panelLinks = headerRef.current.querySelectorAll('#mobile-menu a')
    panelLinks[0]?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab') return
      const focusables = [...headerRef.current.querySelectorAll(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      )
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, lock, close])

  // Close the menu if the viewport grows to desktop width.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 900px)')
    const onChange = (e) => e.matches && open && close(false)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [open, close])

  const go = (id) => (event) => {
    event.preventDefault()
    if (open) close(false)
    scrollToId(id)
  }

  return (
    <header
      ref={headerRef}
      className={`site-header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}
    >
      <div className="container site-header__bar">
        <a href="#top" className="site-header__brand" onClick={go('top')} aria-label={`${siteConfig.business}, back to top`}>
          <Wordmark />
        </a>

        <nav className="site-nav" aria-label="Primary">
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

        <a href="#contact" className="btn btn--ghost site-header__cta" onClick={go('contact')}>
          {siteConfig.cta}
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => (open ? close() : setOpen(true))}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-toggle__label" aria-hidden="true">
            {open ? 'Close' : 'Menu'}
          </span>
          <span className="menu-toggle__icon" aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ol>
            {navLinks.map((link, i) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={go(link.id)}>
                  <span className="mobile-menu__index">{String(i + 1).padStart(2, '0')}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu__footer">
          <p>{siteConfig.service}</p>
          {siteConfig.hasLocation && <p>{siteConfig.location}</p>}
          {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
        </div>
      </div>
    </header>
  )
}
