import { useEffect } from 'react'

/** Prevents the page behind an overlay from scrolling while `locked` is true. */
export const useLockBodyScroll = (locked) => {
  useEffect(() => {
    if (!locked) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [locked])
}
