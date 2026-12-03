import { useEffect, useRef } from 'react'
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from '../../icons.jsx'
import { gsap, useGSAP, SOFT, prefersReduced } from '../../motion.js'
import { useI18n } from '../../i18n'

const navBtn = 'grid size-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-[background-color,transform] hover:bg-white/20 active:scale-95'

/** Full-screen photo viewer on a native <dialog>: Esc closes, arrow keys step through. */
const Lightbox = ({ photos, index, open, onClose, onIndex, alt }) => {
  const dialog = useRef(null)
  const img = useRef(null)
  const { t } = useI18n()
  const step = (d) => onIndex((index + d + photos.length) % photos.length)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) {
      el.showModal()
      window.__lenis?.stop()
    } else if (!open && el.open) {
      el.close()
    }
    if (!open) window.__lenis?.start()
  }, [open])

  useGSAP(() => {
    if (!open || prefersReduced()) return
    gsap.fromTo(img.current, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: SOFT })
  }, { dependencies: [index, open] })

  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onKeyDown={onKey}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={t('gallery.viewer')}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-[#11130f]/95 p-0 text-white backdrop:bg-transparent"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 py-4">
          <p className="text-sm text-white/70" aria-live="polite">{t('gallery.counter', { i: index + 1, n: photos.length })}</p>
          <button type="button" onClick={onClose} aria-label={t('gallery.close')} className={navBtn}>
            <XMarkIcon className="size-5" strokeWidth={2} />
          </button>
        </div>
        <div className="relative flex flex-1 items-center justify-center px-4 pb-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
          {open && (
            <img ref={img} src={photos[index]} alt={t('gallery.photo', { alt, i: index + 1 })} className="max-h-[80dvh] max-w-full rounded-2xl object-contain" />
          )}
          {photos.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label={t('gallery.prev')} className={`${navBtn} absolute left-4 md:left-8`}>
                <ChevronLeftIcon className="size-5" strokeWidth={2} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t('gallery.next')} className={`${navBtn} absolute right-4 md:right-8`}>
                <ChevronRightIcon className="size-5" strokeWidth={2} />
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default Lightbox
