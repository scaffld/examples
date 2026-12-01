import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { siteConfig } from '../config/siteConfig.js'

const SAFETY_TIMEOUT_MS = 3500

/**
 * Short brand reveal. Purely decorative: it never blocks for more than ~1.8s,
 * any click or key skips it, and App doesn't render it under reduced motion.
 */
export const Intro = ({ onReveal, onDone }) => {
  const rootRef = useRef(null)
  const doneRef = useRef(false)

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      onReveal()
      onDone()
    }

    const root = rootRef.current
    const tl = gsap.timeline({ onComplete: finish })
    tl.from(root.querySelectorAll('.intro__char'), {
      yPercent: 110,
      duration: 0.7,
      ease: 'power3.out',
      stagger: { amount: 0.35 },
    })
      .from(root.querySelector('.intro__rule'), { scaleX: 0, duration: 0.6, ease: 'power2.inOut' }, '-=0.3')
      .add(onReveal, '+=0.2')
      .to(root, { yPercent: -100, duration: 0.8, ease: 'power3.inOut' }, '<')

    const skip = () => tl.progress(1)
    window.addEventListener('keydown', skip, { once: true })
    window.addEventListener('pointerdown', skip, { once: true })
    const safety = window.setTimeout(finish, SAFETY_TIMEOUT_MS)

    return () => {
      tl.kill()
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
      window.clearTimeout(safety)
    }
  }, [onReveal, onDone])

  return (
    <div ref={rootRef} className="intro" aria-hidden="true">
      <div className="intro__inner">
        <p className="intro__word">
          {[...siteConfig.business].map((char, i) => (
            <span key={i} className="intro__mask">
              <span className="intro__char">{char === ' ' ? ' ' : char}</span>
            </span>
          ))}
        </p>
        <span className="intro__rule" />
      </div>
    </div>
  )
}
