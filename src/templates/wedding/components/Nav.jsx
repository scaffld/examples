import { useEffect, useRef, useState } from 'react'
import { brand, nav } from '../content.js'
import { lockScroll, waProps } from '../lib.js'
import { BrandMark, LineIcon } from './art.jsx'

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)
  const openRef = useRef(open)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 400 && y > lastY.current && !openRef.current)
      lastY.current = y
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('keydown', onKey)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [])

  useEffect(() => {
    openRef.current = open
    lockScroll(open)
  }, [open])

  const close = () => setOpen(false)
  const state = [scrolled && 'scrolled', hidden && 'hidden', open && 'open'].filter(Boolean).join(' ')

  return (
    <header className={`w-site-nav nav ${state}`}>
      <div className="wrap nav-row">
        <a href="#top" className="logo" aria-label={`${brand.name}, back to top`} onClick={close}>
          <BrandMark />
        </a>

        <nav className="links" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="actions">
          <a href="#contact" className="btn small cta">
            Create Your Invitation
          </a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <LineIcon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="sheet menu-enter-active" role="dialog" aria-modal="true" aria-label="Menu">
          <nav aria-label="Mobile">
            <ol className="sheet-links">
              {nav.map((item, i) => (
                <li key={item.href} style={{ '--i': i }}>
                  <a href={item.href} onClick={close}>
                    <span className="num">0{i + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="sheet-foot">
            <a href="#contact" className="btn" onClick={close}>
              Create Your Invitation
            </a>
            <a {...waProps()} className="link" onClick={close}>
              <LineIcon name="whatsapp" size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Nav
