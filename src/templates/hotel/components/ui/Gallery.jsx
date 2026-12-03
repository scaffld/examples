import { useRef, useState } from 'react'
import { ArrowsPointingOutIcon, ChevronLeftIcon, ChevronRightIcon } from '../../icons.jsx'
import Lightbox from './Lightbox'
import { useI18n } from '../../i18n'
import { gsap, useGSAP, SOFT, prefersReduced } from '../../motion.js'

const roundBtn = 'grid size-11 place-items-center rounded-full bg-bg/85 text-ink backdrop-blur transition-[transform,background-color] duration-300 hover:bg-bg active:scale-95'

/** Main photo + thumbnail strip; the main photo opens the lightbox. */
const Gallery = ({ photos, alt }) => {
  const root = useRef(null)
  const strip = useRef(null)
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const { t } = useI18n()

  const go = (i) => {
    const next = (i + photos.length) % photos.length
    setIndex(next)
    strip.current?.children[next]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: prefersReduced() ? 'auto' : 'smooth' })
  }

  useGSAP(() => {
    if (prefersReduced()) return
    gsap.fromTo('[data-main]', { autoAlpha: 0.2, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 1.1, ease: SOFT })
  }, { scope: root, dependencies: [index] })

  if (!photos.length) return null

  return (
    <div ref={root}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface md:aspect-[16/9]">
        <button type="button" onClick={() => setOpen(true)} className="group block h-full w-full cursor-zoom-in" aria-label={t('gallery.open')}>
          <img data-main src={photos[index]} alt={t('gallery.photo', { alt, i: index + 1 })} className="h-full w-full object-cover" />
          <span className={`${roundBtn} absolute top-4 right-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100`}>
            <ArrowsPointingOutIcon className="size-5" strokeWidth={1.75} />
          </span>
        </button>
        {photos.length > 1 && (
          <div className="absolute right-4 bottom-4 flex gap-2">
            <button type="button" onClick={() => go(index - 1)} aria-label={t('gallery.prev')} className={roundBtn}>
              <ChevronLeftIcon className="size-5" strokeWidth={2} />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={t('gallery.next')} className={roundBtn}>
              <ChevronRightIcon className="size-5" strokeWidth={2} />
            </button>
          </div>
        )}
      </div>

      {photos.length > 1 && (
        <div ref={strip} className="mt-3 flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => go(i)}
              aria-label={t('gallery.show', { i: i + 1 })}
              aria-current={i === index}
              className={`relative aspect-[4/3] w-24 shrink-0 snap-start overflow-hidden rounded-2xl transition-[opacity,transform] duration-500 ease-spring md:w-28 ${
                i === index ? 'opacity-100' : 'opacity-55 hover:-translate-y-0.5 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              {i === index && <span className="absolute inset-0 rounded-2xl ring-2 ring-accent ring-inset" />}
            </button>
          ))}
        </div>
      )}

      <Lightbox photos={photos} index={index} open={open} onClose={() => setOpen(false)} onIndex={go} alt={alt} />
    </div>
  )
}

export default Gallery
