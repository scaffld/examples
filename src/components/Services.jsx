import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'
import { getServices } from '../data/content.js'
import { Eyebrow, Media } from './ui.jsx'

/**
 * Process-led services: a numbered editorial list. On desktop a sticky image
 * follows whichever stage is in the middle of the viewport; on mobile each
 * stage carries its own image.
 */
export const Services = () => {
  const services = getServices(siteConfig)
  const [active, setActive] = useState(0)
  const listRef = useRef(null)

  useEffect(() => {
    const items = listRef.current.querySelectorAll('[data-stage]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.stage))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h2 id="services-title" className="display display--lg" data-reveal>
              How we work
            </h2>
          </div>
          <p className="section-head__note" data-reveal>
            {siteConfig.service}, delivered through five clear stages, each with its own decisions,
            deliverables and sign-off.
          </p>
        </div>

        <div className="grid-12 services__layout">
          <div className="services__sticky" aria-hidden="true">
            <div className="services__frame">
              {services.map((service, i) => (
                <img
                  key={service.title}
                  src={service.image.src}
                  alt=""
                  width={service.image.width}
                  height={service.image.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: service.image.position }}
                  className={i === active ? 'is-active' : ''}
                />
              ))}
              <span className="services__counter">
                {String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <ol className="services__list" ref={listRef}>
            {services.map((service, i) => (
              <li
                key={service.title}
                data-stage={i}
                className={`stage ${i === active ? 'is-active' : ''}`}
              >
                <Media image={service.image} className="stage__media" ratio="3 / 2" parallax={false} />
                <span className="stage__number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="stage__text">
                  <h3 className="stage__title">{service.title}</h3>
                  <p>{service.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
