import { useRef } from 'react'
import { brand, exclusive as c, sampleCouple } from '../content.js'
import { gsap, revealWithin, select, useMotion, waProps } from '../lib.js'
import { LineIcon, Ornament } from './art.jsx'

/** A drawn, scrolling bespoke invitation site (sample names), shown inside the device frames. */
const DemoSite = ({ className = '' }) => (
  <div className={`demo-site ${className}`} aria-hidden="true">
    <div className="ds-cover">
      <span className="ds-lang">
        <b>EN</b> / ID
      </span>
      <Ornament name="sprig" className="ds-sprig" />
      <span className="ds-kicker">Together with their families</span>
      <span className="ds-names">
        {sampleCouple.a}
        <i>&amp;</i>
        {sampleCouple.b}
      </span>
      <span className="ds-date">{sampleCouple.day}</span>
      <span className="ds-count">
        {['214', '08', '31', '12'].map((n, i) => (
          <span key={n}>
            <b>{n}</b>
            {['days', 'hours', 'min', 'sec'][i]}
          </span>
        ))}
      </span>
    </div>
    <div className="ds-letter">
      <span className="ds-kicker">A letter to you</span>
      <i />
      <i />
      <i />
      <i className="short" />
    </div>
    <div className="ds-theme">
      <span className="ds-kicker">Dress in dusk</span>
      <span className="ds-swatches">
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
    <div className="ds-story">
      <span className="ds-photo tall" />
      <span className="ds-photo" />
      <span className="ds-photo" />
    </div>
    <div className="ds-schedule">
      <span className="ds-kicker">The day</span>
      <span className="ds-row">
        <b>08.00</b> Ceremony
      </span>
      <span className="ds-row">
        <b>11.00</b> Reception
      </span>
      <span className="ds-row">
        <b>19.00</b> Dinner
      </span>
    </div>
    <div className="ds-reply">
      <span className="ds-kicker">Will you join us?</span>
      <span className="ds-field" />
      <span className="ds-field" />
      <span className="ds-send">Send reply</span>
    </div>
  </div>
)

/** Small drawn scenes for each highlight. */
const HighlightArt = ({ art }) => (
  <span className={`hl-art hl-art-${art}`} aria-hidden="true">
    {art === 'lang' && (
      <>
        <span className="pill">
          <b>EN</b>
          <span>ID</span>
        </span>
        <span className="line w80" />
        <span className="line w60" />
      </>
    )}
    {art === 'letter' && (
      <>
        <span className="line w90" />
        <span className="line w75" />
        <span className="line w85 faint" />
        <span className="line w40 fainter" />
      </>
    )}
    {art === 'reply' && (
      <>
        <span className="steps">
          <b>1</b>
          <b className="on">2</b>
          <b>3</b>
        </span>
        <span className="box" />
        <span className="box" />
        <span className="send">Next</span>
      </>
    )}
    {art === 'palette' && (
      <span className="swatches">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    )}
  </span>
)

const Exclusive = () => {
  const root = useRef(null)

  useMotion(root, (el) => {
    revealWithin(el)
    const q = gsap.utils.selector(el)
    const stage = q('.stage')[0]
    const viewport = q('.browser .viewport')[0]
    const page = q('.browser .page')[0]
    // The desktop screen scrolls through the drawn page as you scroll by.
    gsap.to(page, {
      y: () => -(page.offsetHeight - viewport.offsetHeight),
      ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top 75%', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true },
    })
    gsap.from(q('.browser'), { y: 80, autoAlpha: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: stage, start: 'top 85%', once: true } })
    gsap.from(q('.stage .phone'), { autoAlpha: 0, scale: 0.9, rotate: 6, duration: 1.8, ease: 'expo.out', delay: 0.2, scrollTrigger: { trigger: stage, start: 'top 85%', once: true } })
    gsap.to(q('.stage .phone'), { y: -70, ease: 'none', scrollTrigger: { trigger: stage, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  return (
    <section id="exclusive" ref={root} className="w-exclusive-showcase section exclusive" aria-labelledby="exclusive-title">
      <Ornament name="sprig" className="bg-sprig" data-draw="" />
      <div className="wrap">
        <div className="head">
          <div>
            <p className="kicker meta" data-reveal="">
              <span className="num">04</span> {c.eyebrow}
            </p>
            <h2 id="exclusive-title" data-reveal="">
              Made a little <em>different.</em>
            </h2>
          </div>
          <div className="intro" data-reveal="" data-delay="0.1">
            <p className="lead">{c.body}</p>
            <dl className="facts">
              {c.facts.map(([term, value]) => (
                <div key={term}>
                  <dt className="meta">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="stage">
          <figure className="browser">
            <div className="chrome" aria-hidden="true">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="tab">
                Wedding Invitation | {sampleCouple.a} &amp; {sampleCouple.b}
              </span>
              <span className="url">{`${sampleCouple.a}-${sampleCouple.b}`.toLowerCase()}.wedding</span>
            </div>
            <div className="viewport">
              <DemoSite className="page" />
            </div>
          </figure>

          <figure className="phone" aria-hidden="true">
            <div className="phone-screen">
              <DemoSite className="narrow" />
            </div>
          </figure>
          <p className="hand stage-note" aria-hidden="true">
            built from a blank page
          </p>
        </div>

        <p className="note" data-reveal="">
          <Ornament name="sparkle" className="spark" />
          {c.note}
        </p>

        <ol className="highlights">
          {c.highlights.map((h, i) => (
            <li key={h.title} className={`hl hl-${i + 1}`}>
              <div className="hl-img frame" data-reveal="mask">
                <HighlightArt art={h.art} />
              </div>
              <div className="hl-text" data-reveal="">
                <span className="num">0{i + 1}</span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="more">
          <p className="meta more-title" data-reveal="">
            Also inside
          </p>
          <ul data-stagger="">
            {c.more.map((m) => (
              <li key={m}>
                <Ornament name="sparkle" className="bullet" /> {m}
              </li>
            ))}
          </ul>
        </div>

        <div className="ctas" data-reveal="">
          <a {...waProps({ package: 'Exclusive' })} className="btn light" onClick={() => select({ package: 'Exclusive' })}>
            Discuss an Exclusive Project <LineIcon name="arrow-up" size={14} className="arrow" />
          </a>
          <a href="#contact" className="link">
            Or tell {brand.name} about your day <LineIcon name="arrow" size={14} className="arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Exclusive
