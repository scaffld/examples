import { useRef, useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Bars2Icon, XMarkIcon } from '../icons.jsx'
import { navLinks, contact, NAV_KEYS } from '../brand.js'
import ThemeToggle from './ui/ThemeToggle'
import Logo from './Logo'
import LanguageToggle from './ui/LanguageToggle'
import { useI18n } from '../i18n'
import { gsap, useGSAP, ScrollTrigger, SPRING, MOTION_OK } from '../motion.js'


const Nav = () => {
  const root = useRef(null)
  const bar = useRef(null)
  const menu = useRef(null)
  const tl = useRef(null)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { t } = useI18n()
  const label = (path) => t(`nav.${NAV_KEYS[path]}`)

  useGSAP(() => {
    // Frosted background appears once the page leaves the very top.
    const st = ScrollTrigger.create({
      start: 'top -24',
      onToggle: (self) => bar.current?.toggleAttribute('data-scrolled', self.isActive),
    })

    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.from(bar.current, { y: -24, autoAlpha: 0, duration: 1.2, ease: SPRING, delay: 0.1 })
    })

    tl.current = gsap
      .timeline({ paused: true })
      .set(menu.current, { display: 'flex' })
      .fromTo(menu.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' })
      .fromTo(
        menu.current.querySelectorAll('[data-item]'),
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, ease: SPRING, stagger: 0.05 },
        '<0.05'
      )

    return () => { st.kill(); mm.revert() }
  }, { scope: root })

  useEffect(() => {
    if (!tl.current) return
    if (open) {
      tl.current.timeScale(1).play()
      window.__lenis?.stop()
    } else {
      tl.current.timeScale(1.6).reverse()
      window.__lenis?.start()
    }
  }, [open])

  // Hover pill springs in behind the label; it stays visible on the current page.
  const linkClass = ({ isActive }) =>
    `relative rounded-full px-3.5 py-2 text-[0.9375rem] transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-surface before:transition-[transform,opacity] before:duration-500 before:ease-spring ${
      isActive ? 'text-ink before:scale-100 before:opacity-100' : 'text-muted hover:text-ink before:scale-75 before:opacity-0 hover:before:scale-100 hover:before:opacity-100'
    }`

  return (
    <div ref={root}>
    <header
      ref={bar}
      className="group fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500 data-scrolled:bg-bg/80 data-scrolled:shadow-[0_1px_0_var(--line)] data-scrolled:backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link to="/" onClick={close} aria-label={t('nav.homeAria')} className="shrink-0">
          <Logo />
        </Link>

        <div className="isolate hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === '/'} className={linkClass}>
              {label(link.path)}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <LanguageToggle className="mr-1" />
          <ThemeToggle />
          <Link to="/contact#book" onClick={close} className="btn btn-primary hidden py-2.5! px-5! sm:inline-flex">
            {t('nav.book')}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            className="relative z-10 grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
          >
            {open ? <XMarkIcon className="size-6" /> : <Bars2Icon className="size-6" />}
          </button>
        </div>
      </nav>
    </header>

      <div
        id="mobile-menu"
        ref={menu}
        className="invisible fixed inset-0 z-30 hidden flex-col justify-between bg-bg px-5 pt-28 pb-10 lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.path} data-item>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                onClick={close}
                className={({ isActive }) =>
                  `block py-2 text-4xl font-medium tracking-tight ${isActive ? 'text-ink' : 'text-muted'}`
                }
              >
                {label(link.path)}
              </NavLink>
            </li>
          ))}
        </ul>
        <div data-item className="flex flex-col gap-4">
          <Link to="/contact#book" onClick={close} className="btn btn-primary justify-center">
            {t('nav.book')}
          </Link>
          <p className="text-sm text-muted">{contact.address}</p>
        </div>
      </div>
    </div>
  )
}

export default Nav
