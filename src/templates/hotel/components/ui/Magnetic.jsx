import { useRef } from 'react'
import { gsap, useGSAP, FINE_POINTER } from '../../motion.js'

/**
 * Pulls its child gently toward the cursor and springs back on leave.
 * Moves a wrapper, not the button, so the button's own hover/press transforms stay intact.
 * Mouse + trackpad only; inert on touch and under reduced motion.
 */
const Magnetic = ({ children, strength = 0.25, className = '' }) => {
  const ref = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(FINE_POINTER, () => {
      const el = ref.current
      const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1, 0.55)' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1, 0.55)' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - (r.left + r.width / 2)) * strength)
        yTo((e.clientY - (r.top + r.height / 2)) * strength)
      }
      const leave = () => { xTo(0); yTo(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  )
}

export default Magnetic
