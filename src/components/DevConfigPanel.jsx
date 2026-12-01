import { useMemo, useState } from 'react'

/**
 * Developer-only URL builder. Loaded via a dynamic import guarded by
 * import.meta.env.DEV, so it is never included in production builds.
 */
const FIELDS = ['business', 'service', 'tagline', 'location', 'intro', 'phone', 'email', 'logo', 'accent', 'cta', 'year']

const EXAMPLES = [
  '?business=Northstar%20Properties&service=Luxury%20Property%20Development',
  '?business=Aruna%20Estates&service=Villa%20Sales%20%26%20Property%20Management&location=Bali&accent=%238a6f4e',
  '?business=Forma%20Living&service=Architecture%20%26%20Interior%20Design&tagline=Spaces%20Made%20For%20Living',
]

const DevConfigPanel = () => {
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return Object.fromEntries(FIELDS.map((key) => [key, params.get(key) ?? '']))
  })

  const url = useMemo(() => {
    const params = new URLSearchParams()
    FIELDS.forEach((key) => values[key].trim() && params.set(key, values[key].trim()))
    const query = params.toString()
    return `${window.location.origin}${window.location.pathname}${query ? `?${query}` : ''}`
  }, [values])

  return (
    <div className="dev-panel">
      <button type="button" className="dev-panel__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'URL config (dev)'}
      </button>
      {open && (
        <div className="dev-panel__body">
          <p className="dev-panel__title">Prospect URL builder: dev only, not shipped</p>
          {FIELDS.map((key) => (
            <label key={key} className="dev-panel__row">
              <span>{key}</span>
              <input value={values[key]} onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
            </label>
          ))}
          <output className="dev-panel__url">{url}</output>
          <div className="dev-panel__actions">
            <button type="button" onClick={() => navigator.clipboard?.writeText(url)}>
              Copy
            </button>
            <a href={url}>Load</a>
          </div>
          <p className="dev-panel__title">Examples</p>
          <ul>
            {EXAMPLES.map((example) => (
              <li key={example}>
                <a href={example}>{decodeURIComponent(example).slice(1, 60)}…</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default DevConfigPanel
