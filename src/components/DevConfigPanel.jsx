import { useMemo, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'
import { DEFAULT_TEMPLATE, TEMPLATES } from '../templates/meta.js'
import { bundlesFor } from '../bundles/index.js'
import './devPanel.css'

/**
 * Developer-only template switcher and URL builder. Loaded via a dynamic import
 * guarded by import.meta.env.DEV, so it is never included in production builds.
 */
const COMMON_FIELDS = ['business', 'service', 'tagline', 'location', 'intro', 'phone', 'email', 'logo', 'accent', 'cta', 'year', 'services']

const HINTS = {
  services: 'Layanan A | Layanan B',
  hours: 'Setiap hari, 09.00–21.00',
  map: 'Nama usaha + alamat di Google Maps',
  phone: '0812… or +62812…',
}

/** Every query key the config understands, across all templates. */
const KNOWN_KEYS = new Set([
  ...COMMON_FIELDS,
  'bundle',
  ...Object.values(TEMPLATES).flatMap((t) => t.fields),
])

const JSON_PLACEHOLDER = `{
  "template": "resto",
  "business": "Warung Senja",
  "service": "Balinese Kitchen",
  "location": "Ubud",
  "bundle": "seafood",
  "phone": "081234567890",
  "services": ["Dine in", "Catering"]
}`

/**
 * Parse pasted JSON into { template, values }. Arrays become "A | B" lists;
 * numbers and booleans become strings. Unknown keys are reported, not applied.
 */
const parseConfigJson = (text) => {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Expected a JSON object, e.g. { "business": "…" }')
  }
  const values = {}
  const ignored = []
  let template = null
  Object.entries(data).forEach(([key, raw]) => {
    if (key === 'template') {
      if (!TEMPLATES[raw]) throw new Error(`Unknown template "${raw}". Use: ${Object.keys(TEMPLATES).join(', ')}`)
      template = raw
      return
    }
    if (!KNOWN_KEYS.has(key)) {
      ignored.push(key)
      return
    }
    if (raw == null) return
    values[key] = Array.isArray(raw) ? raw.map(String).join(' | ') : String(raw)
  })
  return { template, values, ignored }
}

const DevConfigPanel = () => {
  const [open, setOpen] = useState(false)
  const [template, setTemplate] = useState(siteConfig.templateId)
  const [values, setValues] = useState(() => Object.fromEntries(new URLSearchParams(window.location.search)))
  const [json, setJson] = useState('')
  const [jsonStatus, setJsonStatus] = useState(null)

  const applyJson = () => {
    try {
      const parsed = parseConfigJson(json)
      const nextTemplate = parsed.template ?? template
      const { bundle } = parsed.values
      if (bundle && !bundlesFor(nextTemplate).some((b) => b.id === bundle)) {
        throw new Error(`Template "${nextTemplate}" has no bundle "${bundle}"`)
      }
      setTemplate(nextTemplate)
      setValues(parsed.values)
      const count = Object.keys(parsed.values).length
      const note = parsed.ignored.length ? `; ignored: ${parsed.ignored.join(', ')}` : ''
      setJsonStatus({ ok: true, text: `Applied ${count} field${count === 1 ? '' : 's'}${note}` })
    } catch (error) {
      setJsonStatus({ ok: false, text: error.message })
    }
  }

  const copyAsJson = () => {
    const data = { template }
    ;['bundle', ...COMMON_FIELDS, ...TEMPLATES[template].fields].forEach((key) => {
      const value = values[key]?.trim()
      if (value) data[key] = value
    })
    const text = JSON.stringify(data, null, 2)
    setJson(text)
    navigator.clipboard?.writeText(text)
  }

  const meta = TEMPLATES[template]
  const bundles = bundlesFor(template)

  /** Switching template drops a bundle the new template doesn't have. */
  const changeTemplate = (next) => {
    setTemplate(next)
    if (values.bundle && !bundlesFor(next).some((b) => b.id === values.bundle)) {
      setValues((prev) => Object.fromEntries(Object.entries(prev).filter(([key]) => key !== 'bundle')))
    }
  }
  const fields = [...COMMON_FIELDS, ...meta.fields]
  const base = `${window.location.origin}${window.location.pathname}`

  const url = useMemo(() => {
    const params = new URLSearchParams()
    if (template !== DEFAULT_TEMPLATE) params.set('template', template)
    ;['bundle', ...COMMON_FIELDS, ...TEMPLATES[template].fields].forEach((key) => {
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
          <label className="dev-panel__json">
            <span>Paste JSON config</span>
            <textarea
              rows={6}
              spellCheck={false}
              value={json}
              placeholder={JSON_PLACEHOLDER}
              onChange={(e) => {
                setJson(e.target.value)
                setJsonStatus(null)
              }}
            />
          </label>
          <div className="dev-panel__actions">
            <button type="button" onClick={applyJson} disabled={!json.trim()}>
              Apply JSON
            </button>
            <button type="button" onClick={copyAsJson}>
              Copy as JSON
            </button>
          </div>
          {jsonStatus && (
            <p className={`dev-panel__status${jsonStatus.ok ? '' : ' is-error'}`} role="status">
              {jsonStatus.text}
            </p>
          )}
          <label className="dev-panel__row">
            <span>template</span>
            <select value={template} onChange={(e) => changeTemplate(e.target.value)}>
              {Object.values(TEMPLATES).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="dev-panel__row">
            <span>bundle</span>
            {bundles.length ? (
              <select value={values.bundle ?? ''} onChange={(e) => setValues({ ...values, bundle: e.target.value })}>
                <option value="">Default photos</option>
                {bundles.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.label}
                  </option>
                ))}
              </select>
            ) : (
              <em>No photo slots in this template</em>
            )}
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
