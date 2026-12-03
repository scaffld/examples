import { useRef, useState } from 'react'
import { comparison, packages } from '../content.js'
import { gsap, revealWithin, select, useMotion, waProps } from '../lib.js'
import { LineIcon, MockInvite } from './art.jsx'

const ctaProps = (pkg) => (pkg.cta.whatsapp ? waProps({ package: pkg.name }) : { href: pkg.cta.href })

const Comparison = () => {
  const root = useRef(null)
  const [current, setCurrent] = useState(1) // mobile: Premium shown first
  useMotion(root, revealWithin)
  const n = packages.length

  return (
    <div ref={root} className="w-package-comparison wrap compare" role="region" aria-labelledby="compare-title">
      <div className="compare-head">
        <h3 id="compare-title" data-reveal="">
          Side by side.
        </h3>
        <p className="muted" data-reveal="">
          Basic personalizes one of our templates. Premium customizes the design around your story. Exclusive is built from scratch.
        </p>
      </div>

      <table className="table" data-reveal="">
        <caption className="sr-only">Comparison of the Basic, Premium, and Exclusive packages</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Feature</span>
            </th>
            {packages.map((pkg) => (
              <th key={pkg.id} scope="col" className={`col-${pkg.id}`}>
                <span className="th-name">{pkg.name}</span>
                <span className="th-tag">{pkg.tagline}</span>
              </th>
            ))}
          </tr>
        </thead>
        {comparison.map((group) => (
          <tbody key={group.group}>
            <tr className="group">
              <th scope="rowgroup" colSpan={4} className="meta">
                {group.group}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, i) => (
                  <td key={packages[i].id} className={`col-${packages[i].id}`}>
                    {value === true ? (
                      <span className="yes">
                        <LineIcon name="check" size={16} label="Included" />
                      </span>
                    ) : value === false ? (
                      <span className="no" aria-label="Not included">
                        —
                      </span>
                    ) : (
                      <span className="txt">{value}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <div className="mobile">
        <div className="tabs" role="tablist" aria-label="Choose a package to compare">
          {packages.map((pkg, i) => (
            <button
              key={pkg.id}
              id={`cmp-tab-${pkg.id}`}
              type="button"
              role="tab"
              aria-selected={current === i}
              aria-controls={`cmp-panel-${pkg.id}`}
              tabIndex={current === i ? 0 : -1}
              onClick={() => setCurrent(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setCurrent((current + 1) % n)
                if (e.key === 'ArrowLeft') setCurrent((current + n - 1) % n)
              }}
            >
              {pkg.name}
            </button>
          ))}
        </div>
        {packages.map((pkg, i) => (
          <div key={pkg.id} id={`cmp-panel-${pkg.id}`} role="tabpanel" aria-labelledby={`cmp-tab-${pkg.id}`} className="panel" hidden={current !== i}>
            {comparison.map((group) => (
              <div key={group.group} className="m-group">
                <p className="meta m-title">{group.group}</p>
                <dl>
                  {group.rows.map((row) => (
                    <div key={row.label} className={`m-row ${row.values[i] === false ? 'off' : ''}`}>
                      <dt>{row.label}</dt>
                      <dd>
                        {row.values[i] === true ? (
                          <LineIcon name="check" size={16} label="Included" />
                        ) : row.values[i] === false ? (
                          <span aria-label="Not included">—</span>
                        ) : (
                          <span>{row.values[i]}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

const Packages = () => {
  const root = useRef(null)

  useMotion(root, (el) => {
    revealWithin(el)
    el.querySelectorAll('.rule').forEach((line) => {
      gsap.from(line, { scaleX: 0, transformOrigin: 'left', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: line, start: 'top 90%', once: true } })
    })
    gsap.from(el.querySelectorAll('.pkg-cell'), {
      y: 60,
      autoAlpha: 0,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.12,
      scrollTrigger: { trigger: el.querySelector('.pkgs'), start: 'top 80%', once: true },
    })
    el.querySelectorAll('.fan').forEach((fan) => {
      gsap.from(fan, { y: 50, autoAlpha: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: fan, start: 'top 90%', once: true } })
    })
  })

  return (
    <section id="packages" ref={root} className="w-package-overview section packages" aria-labelledby="packages-title">
      <div className="wrap">
        <div className="head">
          <p className="kicker meta" data-reveal="">
            <span className="num">03</span> Packages
          </p>
          <h2 id="packages-title" data-reveal="">
            Three ways to say <em>you’re invited.</em>
          </h2>
          <p className="lead" data-reveal="" data-delay="0.1">
            Start with one of our designs, make it more your own, or begin from a blank page. Every package is personalized, and every one is ready to share.
          </p>
        </div>
        <div className="rule hairline" />

        <div className="pkgs">
          {packages.map((pkg, i) => (
            <div key={pkg.id} className="pkg-cell">
              <article className={`pkg pkg-${pkg.id} ${pkg.featured ? 'featured' : ''}`} aria-labelledby={`pkg-${pkg.id}`}>
                <header className="pkg-head">
                  <span className="num pkg-no">0{i + 1}</span>
                  <p className="formula meta">
                    {pkg.formula[0]}{' '}
                    <span className="plus" aria-hidden="true">
                      +
                    </span>{' '}
                    {pkg.formula[1]}
                  </p>
                </header>

                <h3 id={`pkg-${pkg.id}`} className="pkg-name">
                  {pkg.name}
                </h3>
                <p className="tagline">{pkg.tagline}</p>

                <div className={`fan fan-${pkg.examples.length}`} aria-hidden="true">
                  {pkg.examples.map((design, k) => (
                    <span key={design} className="fan-item">
                      <MockInvite design={design} view={k === 1 ? 'open' : 'cover'} />
                    </span>
                  ))}
                </div>

                <p className="desc">{pkg.description}</p>

                <ul className="features">
                  {pkg.features.map((f) => (
                    <li key={f}>
                      <LineIcon name="check" size={16} className="tick" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <footer className="pkg-foot">
                  <p className="eta">
                    <LineIcon name="clock" size={18} />
                    <span>{pkg.deliveryEstimate}</span>
                  </p>
                  <a {...ctaProps(pkg)} className={`btn ${pkg.id === 'exclusive' ? 'light' : ''}`} onClick={() => select({ package: pkg.name })}>
                    {pkg.cta.label}
                    <LineIcon name={pkg.cta.whatsapp ? 'arrow-up' : 'arrow'} size={15} className="arrow" />
                  </a>
                </footer>
              </article>
            </div>
          ))}
        </div>

        <p className="hand aside-note" data-reveal="">
          not sure which? we’ll help you choose
        </p>
      </div>

      <Comparison />
    </section>
  )
}

export default Packages
