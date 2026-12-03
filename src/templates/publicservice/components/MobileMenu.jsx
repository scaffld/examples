import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/content.js'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js'
import { cn } from '../lib/cn.js'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'
import { ButtonLink } from './ui/Button.jsx'

export const MOBILE_MENU_ID = 'mobile-menu'

/** Full-height navigation sheet for screens below the desktop breakpoint. */
export const MobileMenu = ({ open, topOffset, onClose }) => {
  const panelRef = useRef(null)
  const [expanded, setExpanded] = useState(null)
  const { navigation, ctas, contact } = siteConfig

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  useGSAP(
    () => {
      const panel = panelRef.current
      if (!panel) return
      const motion = window.matchMedia(MOTION_OK).matches
      if (open) {
        // Visible immediately so focus can move into the panel before the tween's first tick.
        gsap.set(panel, { visibility: 'visible' })
        gsap.to(panel, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: motion ? 0.6 : 0, ease: 'expo.out' })
        if (motion) {
          gsap.fromTo(
            panel.querySelectorAll('[data-mobile-item]'),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.05, duration: 0.6, delay: 0.1 },
          )
        }
      } else {
        gsap.to(panel, {
          autoAlpha: 0,
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: motion ? 0.35 : 0,
          ease: 'power2.in',
        })
      }
    },
    { dependencies: [open] },
  )

  return (
    <div
      ref={panelRef}
      id={MOBILE_MENU_ID}
      className="invisible absolute inset-x-0 top-full overflow-y-auto overscroll-contain bg-white text-charcoal lg:hidden"
      style={{ clipPath: 'inset(0% 0% 100% 0%)', height: `calc(100dvh - ${topOffset}px)` }}
      inert={!open}
    >
      <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pt-4 pb-10">
        <ul className="border-t border-mist">
          {navigation.map((item) => {
            const isOpen = expanded === item.id
            const panelId = `mobile-sub-${item.id}`
            return (
              <li key={item.id} className="border-b border-mist" data-mobile-item>
                {item.menu ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-5 text-left font-display text-2xl font-semibold text-forest"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setExpanded(isOpen ? null : item.id)}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={cn('h-5 w-5 text-moss transition-transform duration-300', isOpen && 'rotate-180')}
                      />
                    </button>
                    <div
                      id={panelId}
                      className={cn(
                        'grid transition-[grid-template-rows] duration-500 ease-out-expo',
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                      )}
                    >
                      <div className="overflow-hidden" inert={!isOpen}>
                        <p className="pb-4 text-sm leading-relaxed text-stone">{item.menu.description}</p>
                        <ul className="pb-6">
                          {item.menu.links.map((link) => (
                            <li key={link.label}>
                              <a
                                href={link.href}
                                onClick={onClose}
                                className="block py-2.5 text-base font-medium text-charcoal"
                              >
                                {link.label}
                                {link.description && (
                                  <span className="block text-xs font-normal text-stone">{link.description}</span>
                                )}
                              </a>
                            </li>
                          ))}
                          <li>
                            <a
                              href={item.menu.cta.href}
                              onClick={onClose}
                              className="mt-2 inline-block py-2 text-sm font-semibold text-moss"
                            >
                              {item.menu.cta.label} →
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </>
                ) : (
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="block py-5 font-display text-2xl font-semibold text-forest"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            )
          })}
        </ul>

        <div className="mt-auto pt-10" data-mobile-item>
          <ButtonLink href={ctas.secondary.href} onClick={onClose} className="w-full">
            {ctas.secondary.label}
          </ButtonLink>
          <div className="mt-6 space-y-2 text-sm text-stone">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-forest">
              <Mail className="h-4 w-4 text-moss" aria-hidden="true" />
              {contact.email}
            </a>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-moss" aria-hidden="true" />
              {contact.location}
            </p>
            {contact.phone && (
              <a href={contact.telUrl} className="flex items-center gap-2 hover:text-forest">
                <Phone className="h-4 w-4 text-moss" aria-hidden="true" />
                {contact.phone}
              </a>
            )}
          </div>
        </div>
      </nav>
    </div>
  )
}
