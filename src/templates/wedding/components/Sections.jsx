import { useRef, useState } from 'react'
import { brand, contact, designs, faqs, features, closing, nav, occasions, packages, steps } from '../content.js'
import { gsap, inquiryMessage, revealWithin, ScrollTrigger, useMotion, useSelection, waProps, whatsappLink } from '../lib.js'
import { ArtPanel, BrandMark, LineIcon, Ornament, StepArt } from './art.jsx'

export const HowItWorks = () => {
  const root = useRef(null)

  useMotion(root, (el) => {
    revealWithin(el)
    const q = gsap.utils.selector(el)
    const trigger = { trigger: q('.steps')[0], start: 'top 75%', end: 'bottom 60%', scrub: 0.8 }
    gsap
      .matchMedia()
      .add('(min-width: 900px)', () => {
        gsap.fromTo(q('.thread path'), { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: trigger })
      })
      .add('(max-width: 899px)', () => {
        gsap.fromTo(q('.spine'), { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: trigger })
      })
    q('.step').forEach((step) => {
      gsap.from(step.querySelectorAll('.art path, .art rect, .art circle'), {
        drawSVG: 0,
        duration: 1.8,
        ease: 'power2.inOut',
        stagger: 0.08,
        scrollTrigger: { trigger: step, start: 'top 80%', once: true },
      })
    })
  })

  return (
    <section id="process" ref={root} className="w-how-it-works section process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="head">
          <p className="kicker meta" data-reveal="">
            <span className="num">05</span> How it works
          </p>
          <h2 id="process-title" data-reveal="">
            From yes to <em>sent.</em>
          </h2>
          <p className="lead" data-reveal="">
            Four simple steps, all over WhatsApp. No forms to wrestle with, no software to learn.
          </p>
        </div>

        <div className="steps-wrap">
          <svg className="thread" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M8 40C78 16 242 64 312 40S555 16 625 40 868 64 938 40 1130 20 1196 34" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="spine" aria-hidden="true" />

          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.no} className="step" style={{ '--i': i }}>
                <span className="dot" aria-hidden="true" />
                <StepArt name={s.art} className="art" />
                <span className="num step-no">{s.no}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="hand sign" data-reveal="">
          and that’s it, your guests are on their way
          <Ornament name="heart" className="heart" />
        </p>
      </div>
    </section>
  )
}

const availability = (list) => (list.length === 3 ? 'Every package' : list.length === 2 ? 'Premium & Exclusive' : 'Exclusive')
const tone = (list) => ['all', 'plus', 'excl'][3 - list.length]

export const FeatureGrid = () => {
  const root = useRef(null)

  useMotion(root, (el) => {
    revealWithin(el)
    el.querySelectorAll('.feature').forEach((item) => {
      gsap.from(item.querySelectorAll('.f-icon path'), {
        drawSVG: 0,
        duration: 1.4,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: item, start: 'top 90%', once: true },
      })
    })
  })

  return (
    <section id="features" ref={root} className="w-feature-grid section features" aria-labelledby="features-title">
      <div className="wrap layout">
        <div className="side">
          <div className="sticky">
            <p className="kicker meta" data-reveal="">
              <span className="num">06</span> What’s included
            </p>
            <h2 id="features-title" data-reveal="">
              Every little <em>detail,</em> considered.
            </h2>
            <p className="lead" data-reveal="">
              The practical things your guests need, made beautiful. Here is what each package includes.
            </p>
            <ul className="legend" data-reveal="" aria-label="Legend">
              <li>
                <i className="all" /> Every package
              </li>
              <li>
                <i className="plus" /> Premium &amp; Exclusive
              </li>
              <li>
                <i className="excl" /> Exclusive
              </li>
            </ul>
            <div className="photo frame oval" data-reveal="mask">
              <ArtPanel tone="sage" ornament="sprig" />
            </div>
          </div>
        </div>

        <ul className="grid">
          {features.map((f, i) => (
            <li key={f.title} className="feature" data-reveal="" data-delay={(i % 2) * 0.08}>
              <LineIcon name={f.icon} size={30} className="f-icon" />
              <div>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
                <p className={`avail meta ${tone(f.in)}`}>
                  <i />
                  {availability(f.in)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const Occasions = () => {
  const root = useRef(null)
  useMotion(root, revealWithin)

  return (
    <section id="occasions" ref={root} className="w-occasions-section occasions" aria-labelledby="occasions-title">
      <div className="wrap layout">
        <div className="left">
          <p className="kicker meta" data-reveal="">
            <span className="num">07</span> Occasions
          </p>
          <h2 id="occasions-title" data-reveal="">
            {occasions.title}
          </h2>
        </div>
        <div className="right">
          <p className="primary serif" data-reveal="">
            <em>{occasions.primary}</em>, first and always.
          </p>
          <ul className="others" data-stagger="">
            {occasions.others.map((o) => (
              <li key={o}>
                <Ornament name="blossom" className="flower" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export const Faq = () => {
  const root = useRef(null)
  const [openIndex, setOpenIndex] = useState(0)
  useMotion(root, revealWithin)

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? -1 : i)
    // Panel heights change the page length; let scroll triggers re-measure.
    setTimeout(() => ScrollTrigger.refresh(), 650)
  }

  return (
    <section id="faq" ref={root} className="w-faq-accordion section faq" aria-labelledby="faq-title">
      <div className="wrap layout">
        <div className="side">
          <p className="kicker meta" data-reveal="">
            <span className="num">08</span> Questions
          </p>
          <h2 id="faq-title" data-reveal="">
            Good to <em>know.</em>
          </h2>
          <p className="hand ask" data-reveal="">
            still curious? just ask us
          </p>
          <a {...waProps()} className="link" data-reveal="">
            <LineIcon name="whatsapp" size={18} /> Ask on WhatsApp
          </a>
        </div>

        <div className="list" data-reveal="">
          {faqs.map((item, i) => (
            <div key={item.q} className={`item ${openIndex === i ? 'open' : ''}`}>
              <h3>
                <button id={`faq-q-${i}`} type="button" className="q" aria-expanded={openIndex === i} aria-controls={`faq-a-${i}`} onClick={() => toggle(i)}>
                  <span className="num q-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="q-text">{item.q}</span>
                  <span className="toggle" aria-hidden="true">
                    <LineIcon name="plus" size={20} />
                  </span>
                </button>
              </h3>
              <div id={`faq-a-${i}`} className="a" role="region" aria-labelledby={`faq-q-${i}`} inert={openIndex !== i}>
                <div className="a-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const today = new Date().toISOString().slice(0, 10)

export const Contact = () => {
  const root = useRef(null)
  const selection = useSelection()
  const [form, setForm] = useState({ name: '', package: '', template: '', date: '', notes: '' })
  const [seen, setSeen] = useState(selection)

  // Choices made earlier on the page flow into the form.
  if (seen !== selection) {
    setSeen(selection)
    setForm((f) => ({ ...f, package: selection.package || f.package, template: selection.template }))
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const showTemplate = form.package === '' || form.package === 'Basic'
  const inquiry = { ...form, template: showTemplate ? form.template : '' }
  const link = whatsappLink(inquiry)

  // Open WhatsApp in a new tab; fall back to same-tab if a popup was blocked.
  const send = (e) => {
    e.preventDefault()
    if (!link.startsWith('http')) {
      document.getElementById('contact')?.scrollIntoView()
      return
    }
    const win = window.open(link, '_blank')
    if (win) win.opener = null
    else window.location.assign(link)
  }

  useMotion(root, (el) => {
    revealWithin(el)
    gsap.from(el.querySelector('.title-swash path'), {
      drawSVG: 0,
      duration: 2,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: el, start: 'top 60%', once: true },
    })
  })

  return (
    <section id="contact" ref={root} className="w-contact-section section contact" aria-labelledby="contact-title">
      <div className="wrap layout">
        <div className="left">
          <p className="kicker meta" data-reveal="">
            <span className="num">09</span> Begin
          </p>
          <h2 id="contact-title" className="title" data-reveal="">
            Let your story <em>begin here.</em>
            <Ornament name="swash" className="title-swash" />
          </h2>
          <p className="lead" data-reveal="">
            {closing.body}
          </p>

          <div className="direct" data-reveal="">
            {contact.whatsapp ? (
              <a {...waProps({})} className="btn">
                <LineIcon name="whatsapp" size={18} /> Chat on WhatsApp
              </a>
            ) : (
              <p className="muted wa-missing">WhatsApp number not set yet.</p>
            )}
            <ul className="channels">
              {contact.whatsapp && (
                <li>
                  <span className="meta">WhatsApp</span>
                  <a {...waProps()} className="serif">
                    {contact.whatsappDisplay}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <span className="meta">Email</span>
                  <a href={`mailto:${contact.email}`} className="serif">
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="stack">
          <div className="photo frame arch" data-reveal="mask">
            <ArtPanel tone="blush" ornament="heart" />
          </div>

          <form className="form" data-reveal="" onSubmit={send}>
            <p className="form-title serif">Tell us about your day</p>
            <p className="form-sub muted">Everything is optional. We’ll prepare a WhatsApp message for you to send.</p>

            <div className="field">
              <label htmlFor="f-name" className="meta">
                Your name
              </label>
              <input id="f-name" value={form.name} onChange={set('name')} type="text" maxLength={80} autoComplete="name" placeholder="e.g. Nadia" />
            </div>

            <div className="row">
              <div className="field">
                <label htmlFor="f-package" className="meta">
                  Package
                </label>
                <select id="f-package" value={form.package} onChange={set('package')}>
                  <option value="">Not sure yet</option>
                  {packages.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-date" className="meta">
                  Wedding date
                </label>
                <input id="f-date" value={form.date} onChange={set('date')} type="date" min={today} />
              </div>
            </div>

            {showTemplate && (
              <div className="field">
                <label htmlFor="f-template" className="meta">
                  Template
                </label>
                <select id="f-template" value={form.template} onChange={set('template')}>
                  <option value="">No preference yet</option>
                  {designs.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name} · {t.category}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="field">
              <label htmlFor="f-notes" className="meta">
                Anything else?
              </label>
              <textarea id="f-notes" value={form.notes} onChange={set('notes')} rows={3} maxLength={600} placeholder="Number of events, languages, a song you love…" />
            </div>

            <details className="preview">
              <summary className="meta">Preview your message</summary>
              <pre>{inquiryMessage(inquiry)}</pre>
            </details>

            <button type="submit" className="btn submit" disabled={!contact.whatsapp} title={contact.whatsapp ? undefined : 'WhatsApp number not set yet'}>
              Create My Invitation <LineIcon name="arrow-up" size={15} className="arrow" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export const Footer = ({ year }) => (
  <footer className="w-site-footer footer">
    <div className="wrap">
      <div className="top">
        <div className="about">
          <BrandMark />
          <p className="muted">Personalized digital wedding invitations, designed with care and shared with a single link.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="links">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="reach">
          {contact.whatsapp && (
            <a {...waProps()} className="link">
              <LineIcon name="whatsapp" size={16} /> {contact.whatsappDisplay}
            </a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="link">
              <LineIcon name="mail" size={16} /> {contact.email}
            </a>
          )}
          <a href="#top" className="link">
            Back to top <LineIcon name="arrow-up" size={14} className="arrow" />
          </a>
        </div>
      </div>

      <p className="wordmark serif" aria-hidden="true" style={{ fontSize: `min(22rem, ${Math.min(22, Math.round(150 / brand.name.length))}vw)` }}>
        {brand.name}
      </p>

      <div className="bottom meta">
        <span>
          © {year} {brand.name}
        </span>
        <span>{brand.footnote}</span>
      </div>
    </div>
  </footer>
)
