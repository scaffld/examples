import { ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap.js'
import { megaMenuPanelId } from '../lib/ids.js'
import { ArrowLink } from './ui/ArrowLink.jsx'

/**
 * Full-width dropdown panel under the navbar. One panel element is reused for
 * every category so switching between categories cross-fades its contents
 * rather than collapsing and reopening.
 */
export const MegaMenu = ({ item, onClose, onPointerEnter, onPointerLeave }) => {
  const panelRef = useRef(null)
  // Keep showing the last category while the panel animates closed.
  const [shown, setShown] = useState(item)
  if (item && item !== shown) setShown(item)

  const open = Boolean(item)
  const menu = shown?.menu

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
            panel.querySelectorAll('[data-menu-item]'),
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.035, delay: 0.05, overwrite: true },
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
    { dependencies: [open, shown?.id] },
  )

  return (
    <>
      {/* Dim the page behind an open menu; clicking it closes the menu. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        onPointerEnter={onPointerLeave}
        className={`absolute inset-x-0 top-full hidden h-[100dvh] bg-charcoal/40 backdrop-blur-[2px] transition-opacity duration-500 lg:block ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <div
        ref={panelRef}
        id={shown ? megaMenuPanelId(shown.id) : undefined}
        role="region"
        aria-label={menu ? `${menu.heading} menu` : undefined}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className="invisible absolute inset-x-0 top-full hidden border-t border-mist bg-white text-charcoal shadow-[0_30px_60px_-30px_rgba(15,42,33,0.35)] lg:block"
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        inert={!open}
      >
        {menu && (
          <div className="container-site grid grid-cols-12 gap-10 py-12">
            <div className="col-span-4 pr-6" data-menu-item>
              <p className="eyebrow text-moss">Explore</p>
              <p className="mt-5 font-display text-3xl font-semibold tracking-tight text-forest">{menu.heading}</p>
              <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-stone">{menu.description}</p>
              <ArrowLink href={menu.cta.href} onClick={onClose} className="mt-8">
                {menu.cta.label}
              </ArrowLink>
            </div>

            <ul className="col-span-4 border-t border-mist">
              {menu.links.map((link) => (
                <li key={link.label} data-menu-item>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center justify-between gap-6 border-b border-mist py-4 transition-colors hover:border-moss focus-visible:border-moss"
                  >
                    <span>
                      <span className="block font-display text-[1.05rem] font-semibold text-forest">{link.label}</span>
                      {link.description && (
                        <span className="mt-1 block text-[0.82rem] text-stone">{link.description}</span>
                      )}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 -translate-x-2 text-moss opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>

            {menu.featured && (
              <a href={menu.featured.href} onClick={onClose} className="group col-span-4 block" data-menu-item>
                <span className="block aspect-[16/10] overflow-hidden bg-mist">
                  <img
                    src={menu.featured.image.src}
                    alt={menu.featured.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
                  />
                </span>
                <span className="mt-4 block text-[0.7rem] font-semibold tracking-[0.18em] text-moss uppercase">
                  {menu.featured.eyebrow}
                </span>
                <span className="mt-2 block font-display text-lg leading-snug font-semibold text-forest group-hover:underline group-hover:decoration-moss group-hover:underline-offset-4">
                  {menu.featured.title}
                </span>
              </a>
            )}
          </div>
        )}
      </div>
    </>
  )
}
