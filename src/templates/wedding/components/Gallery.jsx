import { useRef, useState } from 'react'
import { designCategories, designs, sampleGuest } from '../content.js'
import { EASE, gsap, revealWithin, ScrollTrigger, select, useMotion, waProps } from '../lib.js'
import { LineIcon, MockInvite, Ornament } from './art.jsx'

const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
const countWord = words[designs.length] || String(designs.length)

const TemplateCard = ({ design, guest }) => {
  const choose = () => select({ package: 'Basic', template: design.name })
  return (
    <article className="w-template-card card" aria-labelledby={`tpl-${design.id}`}>
      <div className="top meta">
        <span className="num">No. {design.index}</span>
        <span>{design.category}</span>
      </div>

      {/* Hover (or focus) opens the drawn invitation, just like a guest would. */}
      <div className="shot frame print" tabIndex={0} aria-label={`${design.name}: ${design.description}`}>
        <MockInvite design={design.id} guest={guest} className="img base" />
        <MockInvite design={design.id} view="open" className="img open" />
        <span className="reveal-panel">
          <span className="desc">{design.description}</span>
          <span className="swatches" aria-hidden="true">
            {design.swatches.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
          <span className="peek meta">
            <LineIcon name="eye" size={16} /> Hover to open
          </span>
        </span>
      </div>

      <div className="body">
        <h3 id={`tpl-${design.id}`}>{design.name}</h3>
        <p className="desc-touch muted">{design.description}</p>
        <div className="actions">
          <a {...waProps({ package: 'Basic', template: design.name })} className="choose" onClick={choose}>
            Choose this design
          </a>
        </div>
      </div>
    </article>
  )
}

const Gallery = () => {
  const root = useRef(null)
  const [active, setActive] = useState('All')
  const [guestInput, setGuestInput] = useState('')
  const guest = guestInput.trim().slice(0, 60) || sampleGuest
  const shown = active === 'All' ? designs : designs.filter((d) => d.category === active)

  const filter = (category) => {
    setActive(category)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  useMotion(root, (el) => {
    revealWithin(el)
    gsap.from(el.querySelectorAll('.grid > li > *'), {
      autoAlpha: 0,
      y: 70,
      clearProps: 'transform',
      duration: 1.4,
      ease: EASE,
      stagger: 0.09,
      scrollTrigger: { trigger: el.querySelector('.grid'), start: 'top 85%', once: true },
    })
  })

  return (
    <section id="invitations" ref={root} className="w-template-gallery section gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="kicker meta" data-reveal="">
              <span className="num">02</span> The collection
            </p>
            <h2 id="gallery-title" data-reveal="">
              Find the one that <em>feels like you.</em>
            </h2>
          </div>
          <p className="lead" data-reveal="" data-delay="0.1">
            {countWord} ready-made designs, each one personalized with your names, details, photographs, and a link for every guest.
          </p>
        </div>

        <div className="controls" data-reveal="">
          <div className="filters" role="group" aria-label="Filter by style">
            {designCategories.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={active === c} onClick={() => filter(c)}>
                {c}
              </button>
            ))}
          </div>

          <label className="guest">
            <span className="meta">Preview with a guest’s name</span>
            <input value={guestInput} onChange={(e) => setGuestInput(e.target.value)} type="text" maxLength={60} placeholder={sampleGuest} autoComplete="off" />
            <Ornament name="sparkle" className="guest-spark" />
          </label>
        </div>
      </div>

      <ul className="grid" aria-live="polite">
        {shown.map((d) => (
          <li key={d.id}>
            <TemplateCard design={d} guest={guest} />
          </li>
        ))}
      </ul>

      <p className="wrap foot muted" data-reveal="">
        Each preview is drawn live. Type a name above and every cover greets that guest.
      </p>
    </section>
  )
}

export default Gallery
