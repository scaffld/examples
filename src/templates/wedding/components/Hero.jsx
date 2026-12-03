import { useRef } from 'react'
import { brand, sampleGuest } from '../content.js'
import { EASE, fontsReady, gsap, SplitText, useMotion } from '../lib.js'
import { ArtPanel, LineIcon, MockInvite, Ornament } from './art.jsx'

const Hero = () => {
  const root = useRef(null)

  useMotion(root, (el) => {
    const q = gsap.utils.selector(el)
    // Hide first, then split once fonts are in so line breaks are real.
    gsap.set(q('.h-line, .fade, .phone, .photo-small'), { autoAlpha: 0 })
    gsap.set(q('.arch'), { clipPath: 'inset(100% 0% 0% 0%)' })
    let split
    let cancelled = false

    fontsReady().then(() => {
      if (cancelled) return
      split = SplitText.create(q('.h-line'), { type: 'lines', mask: 'lines', linesClass: 'split-line' })
      gsap
        .timeline({ defaults: { ease: EASE } })
        .set(q('.h-line'), { autoAlpha: 1 })
        .from(split.lines, { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.1)
        .to(q('.arch'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0)
        .from(q('.arch .art-panel'), { scale: 1.3, duration: 2.2, ease: 'expo.out' }, 0.2)
        .to(q('.fade'), { autoAlpha: 1, duration: 1.2, stagger: 0.1 }, 0.7)
        .from(q('.fade'), { y: 18, duration: 1.2, stagger: 0.1 }, 0.7)
        .to(q('.photo-small'), { autoAlpha: 1, duration: 1.2 }, 1)
        .from(q('.photo-small'), { y: 50, duration: 1.6 }, 1)
        .to(q('.phone'), { autoAlpha: 1, duration: 1.2 }, 1.15)
        .from(q('.phone'), { y: 80, rotate: 2, duration: 1.8 }, 1.15)
        .from(q('.sprig path, .sprig ellipse, .sprig circle'), { drawSVG: 0, duration: 2.4, stagger: 0.05, ease: 'power2.inOut' }, 0.6)
        .from(q('.note path'), { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' }, 2)
    })

    // Gentle scroll parallax once the intro has played.
    const scrub = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to(q('.arch .art-panel'), { yPercent: 10, ease: 'none', scrollTrigger: scrub })
    gsap.to(q('.phone-wrap'), { y: -90, ease: 'none', scrollTrigger: scrub })
    gsap.to(q('.photo-small-wrap'), { y: -40, ease: 'none', scrollTrigger: scrub })

    return () => {
      cancelled = true
      split?.revert()
    }
  })

  return (
    <section id="top" ref={root} className="w-hero-section hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="copy">
          <p className="meta hero-meta fade">
            {brand.meta.map((item, i) => (
              <span key={item} className="meta-item">
                <span>{item}</span>
                {i < brand.meta.length - 1 && (
                  <span className="slash" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </p>

          <h1 id="hero-title" className="title">
            <span className="h-line">Your Story,</span>
            <span className="h-line">Beautifully</span>
            <span className="h-line indent">
              <em>Invited.</em>
            </span>
          </h1>

          <div className="below">
            <p className="lead fade">{brand.intro}</p>
            <div className="ctas fade">
              <a href="#invitations" className="btn">
                Explore Invitations <LineIcon name="arrow" size={16} className="arrow" />
              </a>
              <a href="#process" className="link">
                How It Works
              </a>
            </div>
          </div>
        </div>

        <div className="visual" aria-hidden="true">
          <Ornament name="sprig" className="sprig" />
          <Ornament name="sparkle" className="spark s1" />
          <Ornament name="sparkle" className="spark s2" />

          <div className="arch frame">
            <ArtPanel tone="dusk" ornament="sprig" className="art-hero">
              <span className="art-monogram">
                R<i>&amp;</i>S
              </span>
            </ArtPanel>
          </div>

          <div className="photo-small-wrap">
            <div className="photo-small frame">
              <ArtPanel tone="blush" ornament="blossom" />
            </div>
          </div>

          <div className="phone-wrap">
            <figure className="phone">
              <MockInvite design="botanical" guest={sampleGuest} className="phone-mock" />
            </figure>
            <p className="note hand fade">
              <span>
                their name,
                <br />
                right on the cover
              </span>
              <svg viewBox="0 0 60 36" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 30C20 34 40 26 54 10" />
                <path d="M45 10.5l9-.8.6 9" />
              </svg>
            </p>
          </div>
        </div>
      </div>

      <div className="wrap hero-foot fade">
        <span className="meta">Scroll to begin</span>
        <span className="foot-line" aria-hidden="true" />
        <span className="meta">{brand.footnote}</span>
      </div>
    </section>
  )
}

export default Hero
