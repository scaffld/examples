import { Fragment, useRef } from 'react'
import { intro } from '../content.js'
import { gsap, revealWithin, useMotion } from '../lib.js'
import { ArtPanel, LineIcon, Ornament } from './art.jsx'

// Small art panels set between the phrases of the statement.
const inline = [{ shape: 'oval', tone: 'blush' }, null, { shape: 'pill', tone: 'dusk' }, null]

const Intro = () => {
  const root = useRef(null)

  useMotion(root, (el) => {
    revealWithin(el)
    const q = gsap.utils.selector(el)
    gsap.from(q('.inline-img'), {
      width: 0,
      duration: 1.4,
      ease: 'expo.inOut',
      stagger: 0.15,
      scrollTrigger: { trigger: q('.statement')[0], start: 'top 80%', once: true },
    })
    q('.benefit').forEach((item) => {
      gsap.from(item.querySelectorAll('.icon path'), {
        drawSVG: 0,
        duration: 1.6,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: item, start: 'top 88%', once: true },
      })
    })
  })

  return (
    <section id="about" ref={root} className="w-brand-intro section intro" aria-labelledby="intro-title">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="kicker meta" data-reveal="">
              <span className="num">01</span> The idea
            </p>
            <h2 id="intro-title" data-reveal="">
              More than an <em>invitation.</em>
            </h2>
          </div>
          <div className="aside" data-reveal="" data-delay="0.15">
            <p className="lead">{intro.body}</p>
            <p className="hand note">made with love, shared with ease</p>
          </div>
        </div>

        <p className="statement serif" aria-label={intro.phrases.join(' ')}>
          {intro.phrases.map((phrase, i) => (
            <Fragment key={phrase}>
              <span className="phrase" data-reveal="" data-delay={i * 0.08} aria-hidden="true">
                {phrase}
              </span>{' '}
              {inline[i] && (
                <span className={`inline-img ${inline[i].shape}`} aria-hidden="true">
                  <ArtPanel tone={inline[i].tone} ornament={null} />
                </span>
              )}
            </Fragment>
          ))}
          <Ornament name="heart" className="heart" data-draw="" />
        </p>

        <ul className="benefits">
          {intro.benefits.map((b, i) => (
            <li key={b.title} className="benefit" data-reveal="" data-delay={(i % 3) * 0.08}>
              <span className="num idx">0{i + 1}</span>
              <LineIcon name={b.icon} size={34} className="icon" />
              <h3>{b.title}</h3>
              <p className="muted">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Intro
