import { ChevronDown, Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/content.js'
import { useScrolled } from '../hooks/useScrolled.js'
import { cn } from '../lib/cn.js'
import { AnnouncementBar } from './AnnouncementBar.jsx'
import { megaMenuPanelId } from '../lib/ids.js'
import { MegaMenu } from './MegaMenu.jsx'
import { MOBILE_MENU_ID, MobileMenu } from './MobileMenu.jsx'
import { ButtonLink } from './ui/Button.jsx'
import { Logo } from './ui/Logo.jsx'

const CLOSE_DELAY_MS = 160

/**
 * Fixed site header. Transparent over the hero, solid once the page scrolls or
 * a menu opens. The announcement bar slides away on scroll.
 */
export const Navbar = () => {
  const { navigation, ctas, company } = siteConfig
  const scrolled = useScrolled(40)
  const [announcement, setAnnouncement] = useState(true)
  const [openId, setOpenId] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef(undefined)
  const headerRef = useRef(null)
  const triggerRefs = useRef({})

  const openItem = navigation.find((item) => item.id === openId && item.menu) ?? null
  const solid = scrolled || Boolean(openItem) || mobileOpen

  const cancelClose = () => window.clearTimeout(closeTimer.current)
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setOpenId(null), CLOSE_DELAY_MS)
  }
  const closeMenu = useCallback(() => setOpenId(null), [])
  const closeMobile = useCallback(() => setMobileOpen(false), [])

  // Escape closes the open mega menu and returns focus to its trigger.
  useEffect(() => {
    if (!openId) return
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      triggerRefs.current[openId]?.focus()
      setOpenId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openId])

  // Close the desktop menu when the viewport drops to the mobile layout, and vice versa.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = () => (mql.matches ? setMobileOpen(false) : setOpenId(null))
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const onTriggerKeyDown = (event, id) => {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    setOpenId(id)
    // Wait a frame for the panel to become focusable, then move into it.
    requestAnimationFrame(() => {
      document.getElementById(megaMenuPanelId(id))?.querySelector('a')?.focus()
    })
  }

  // Close when focus leaves the header entirely (e.g. tabbing past the last link).
  const onHeaderBlur = (event) => {
    if (!headerRef.current?.contains(event.relatedTarget)) setOpenId(null)
  }

  return (
    <header
      ref={headerRef}
      onBlur={onHeaderBlur}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo',
        announcement && scrolled && !mobileOpen ? '-translate-y-10' : 'translate-y-0',
      )}
    >
      <a
        href="#main"
        className="sr-only z-50 bg-white px-4 py-2 text-forest focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>

      {announcement && <AnnouncementBar onDismiss={() => setAnnouncement(false)} />}

      <div
        className={cn(
          'relative transition-colors duration-500',
          solid ? 'bg-white text-charcoal shadow-[0_1px_0_rgba(30,36,32,0.08)]' : 'bg-transparent text-white',
        )}
        onPointerLeave={(event) => event.pointerType === 'mouse' && scheduleClose()}
        onPointerEnter={cancelClose}
      >
        {/* Soft scrim keeps white nav text legible over bright hero imagery. */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent transition-opacity duration-500',
            solid ? 'opacity-0' : 'opacity-100',
          )}
        />
        <nav aria-label="Primary" className="container-site relative flex h-20 items-center justify-between gap-6">
          <a href="#top" className="shrink-0" aria-label={`${company.name} — home`} onClick={closeMenu}>
            <Logo tone={solid ? 'dark' : 'light'} />
          </a>

          <ul className="hidden items-center lg:flex">
            {navigation.map((item) => {
              const isOpen = openId === item.id
              const isContactLink = !item.menu && item.href === ctas.secondary.href
              return (
                <li key={item.id} className={cn(isContactLink && 'xl:hidden')}>
                  {item.menu ? (
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.id] = el
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={megaMenuPanelId(item.id)}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return
                        cancelClose()
                        setOpenId(item.id)
                      }}
                      onKeyDown={(event) => onTriggerKeyDown(event, item.id)}
                      className="group relative flex h-20 items-center gap-1 px-3 text-[0.86rem] font-medium tracking-wide xl:px-4"
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'h-3.5 w-3.5 opacity-60 transition-transform duration-300',
                          isOpen && 'rotate-180',
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-3 bottom-0 h-0.5 origin-left bg-moss transition-transform duration-500 ease-out-expo xl:inset-x-4',
                          isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                        )}
                      />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="group relative flex h-20 items-center px-3 text-[0.86rem] font-medium tracking-wide xl:px-4"
                      onPointerEnter={(event) => event.pointerType === 'mouse' && scheduleClose()}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-0 h-0.5 origin-left scale-x-0 bg-moss transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                      />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden xl:block">
              <ButtonLink
                href={ctas.secondary.href}
                variant={solid ? 'primary' : 'outline-light'}
                className="min-h-11"
                onClick={closeMenu}
              >
                {ctas.secondary.label}
              </ButtonLink>
            </div>
            <button
              type="button"
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <MegaMenu item={openItem} onClose={closeMenu} onPointerEnter={cancelClose} onPointerLeave={scheduleClose} />
        <MobileMenu open={mobileOpen} topOffset={announcement ? 120 : 80} onClose={closeMobile} />
      </div>
    </header>
  )
}
