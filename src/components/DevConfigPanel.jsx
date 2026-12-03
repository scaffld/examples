import { useMemo, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'
import { DEFAULT_TEMPLATE, TEMPLATES } from '../templates/meta.js'
import './devPanel.css'

/**
 * Developer-only template switcher and URL builder. Loaded via a dynamic import
 * guarded by import.meta.env.DEV, so it is never included in production builds.
 */
const COMMON_FIELDS = ['business', 'service', 'tagline', 'location', 'intro', 'phone', 'email', 'logo', 'accent', 'cta', 'year']

const HINTS = {
  services: 'Layanan A | Layanan B',
  hours: 'Setiap hari, 09.00–21.00',
  map: 'Nama usaha + alamat di Google Maps',
  photos: 'folder in public/images/sets/',
  phone: '0812… or +62812…',
}

const DevConfigPanel = () => {
  const [open, setOpen] = useState(false)
  const [template, setTemplate] = useState(siteConfig.templateId)
  const [values, setValues] = useState(() => Object.fromEntries(new URLSearchParams(window.location.search)))

  const meta = TEMPLATES[template]
  const fields = [...COMMON_FIELDS, ...meta.fields]
  const base = `${window.location.origin}${window.location.pathname}`

  const url = useMemo(() => {
    const params = new URLSearchParams()
    if (template !== DEFAULT_TEMPLATE) params.set('template', template)
    ;[...COMMON_FIELDS, ...TEMPLATES[template].fields].forEach((key) => {
      const value = values[key]?.trim()
      if (value) params.set(key, value)
    })
    const query = params.toString()
    return `${base}${query ? `?${query}` : ''}`
  }, [values, template, base])

  return (
    <div className="dev-panel">
      {open && (
        <div className="dev-panel__body" data-lenis-prevent>
          <p className="dev-panel__title">Prospect URL builder: dev only, not shipped</p>
          <label className="dev-panel__row">
            <span>template</span>
            <select value={template} onChange={(e) => setTemplate(e.target.value)}>
              {Object.values(TEMPLATES).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          {fields.map((key) => (
            <label key={key} className="dev-panel__row">
              <span>{key}</span>
              <input
                value={values[key] ?? ''}
                placeholder={HINTS[key]}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              />
            </label>
          ))}
          <output className="dev-panel__url">{url}</output>
          <div className="dev-panel__actions">
            <button type="button" onClick={() => navigator.clipboard?.writeText(url)}>
              Copy
            </button>
            <a href={url}>Load</a>
          </div>
          <p className="dev-panel__title">Examples: {meta.label}</p>
          <ul>
            {meta.examples.map((example) => (
              <li key={example}>
                <a href={`${base}${example}`}>{decodeURIComponent(example).slice(1, 70)}…</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button type="button" className="dev-panel__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Templates (dev)'}
      </button>
    </div>
  )
}

export default DevConfigPanel
