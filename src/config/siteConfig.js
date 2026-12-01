/**
 * Central site configuration.
 *
 * Every piece of business identity comes from the URL query string so a single
 * deployment can be rebranded per prospect, e.g.
 *   /?business=Aruna%20Estates&service=Villa%20Sales&location=Bali
 *
 * Values are only ever rendered as text (never as HTML). URLs and colours are
 * validated before use; anything invalid silently falls back to a default.
 */

export const DEFAULTS = Object.freeze({
  business: 'Northstar Properties',
  service: 'Property Development & Advisory',
  cta: 'Discuss a Project',
})

const MAX_LENGTH = {
  business: 60,
  service: 80,
  tagline: 110,
  location: 60,
  intro: 600,
  phone: 30,
  email: 120,
  cta: 32,
  logo: 500,
}

const readParam = (params, key) => {
  const raw = params.get(key)
  if (raw == null) return ''
  // Collapse whitespace and strip control characters; URLSearchParams has already decoded.
  // eslint-disable-next-line no-control-regex -- stripping control characters is the point
  const clean = raw.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim()
  return clean.slice(0, MAX_LENGTH[key] ?? 200)
}

export const isHexColor = (value) => /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)

const normalizeHex = (value) => {
  let hex = value.replace('#', '').toLowerCase()
  if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('')
  return `#${hex}`
}

/** Relative luminance → pick a readable text colour on top of the accent. */
const readableOn = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance > 0.4 ? '#141412' : '#f4f1ea'
}

/** Accept https: URLs or same-origin absolute paths ("/logos/x.svg"). */
export const safeLogoUrl = (value, origin) => {
  if (!value) return ''
  if (value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')) {
    return value
  }
  try {
    const url = new URL(value)
    if (url.protocol === 'https:') return url.href
    if (origin && url.origin === origin) return url.href
  } catch {
    /* invalid URL → ignore */
  }
  return ''
}

const isEmail = (value) => /^[^\s@<>()"]+@[^\s@<>()"]+\.[a-z]{2,}$/i.test(value)

/** Keep digits only for wa.me / tel: links; require a plausible length. */
const phoneDigits = (value) => {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? digits : ''
}

/** Short uppercase label for the hero eyebrow, derived from the service. */
const eyebrowFrom = (service) => {
  const first = service.split(/\s*(?:&|,|\/|\+|\band\b)\s*/i)[0] || service
  return (first.length > 32 ? first.slice(0, 32).trim() : first).toUpperCase()
}

/** Pick a premium headline that suits the service when no tagline is given. */
const taglineFrom = (service) => {
  const s = service.toLowerCase()
  if (/villa|resort|hospitality|holiday/.test(s)) return 'Villas shaped by light, landscape and time.'
  if (/interior|architect|design/.test(s)) return 'Spaces designed around the way you live.'
  if (/manag|rental|leasing|letting/.test(s)) return 'Property, cared for as though it were our own.'
  if (/invest|fund|capital|advis/.test(s)) return 'Building places of lasting value.'
  if (/construct|build|contract/.test(s)) return 'Built with intent. Made to endure.'
  if (/sale|agen|brok|estate/.test(s)) return 'Homes of character, found with care.'
  return 'Building places of lasting value.'
}

export const buildSiteConfig = (search = '', origin = '') => {
  const params = new URLSearchParams(search)

  const business = readParam(params, 'business') || DEFAULTS.business
  const service = readParam(params, 'service') || DEFAULTS.service
  const location = readParam(params, 'location')
  const tagline = readParam(params, 'tagline') || taglineFrom(service)
  const intro =
    readParam(params, 'intro') ||
    `${business} is a ${service.toLowerCase()} practice${location ? ` based in ${location}` : ''}. ` +
      'We work with a small number of clients at a time, bringing the rigour of a developer and the eye of a designer to every decision, from the first site visit to the day the keys change hands.'

  const phoneRaw = readParam(params, 'phone')
  const digits = phoneDigits(phoneRaw)
  const emailRaw = readParam(params, 'email')
  const accentRaw = readParam(params, 'accent')
  const accent = isHexColor(accentRaw) ? normalizeHex(accentRaw) : ''
  const yearRaw = readParam(params, 'year')
  const year = /^\d{4}$/.test(yearRaw) ? yearRaw : String(new Date().getFullYear())

  return Object.freeze({
    business,
    service,
    serviceLower: service.toLowerCase(),
    eyebrow: eyebrowFrom(service),
    tagline,
    location,
    hasLocation: Boolean(location),
    intro,
    phone: digits ? phoneRaw : '',
    phoneDigits: digits,
    whatsappUrl: digits ? `https://wa.me/${digits}` : '',
    telUrl: digits ? `tel:+${digits}` : '',
    email: isEmail(emailRaw) ? emailRaw : '',
    logo: safeLogoUrl(readParam(params, 'logo'), origin),
    accent,
    accentContrast: accent ? readableOn(accent) : '',
    cta: readParam(params, 'cta') || DEFAULTS.cta,
    year,
  })
}

/** Read once per page load; query parameters never change without a reload. */
export const siteConfig = buildSiteConfig(
  typeof window === 'undefined' ? '' : window.location.search,
  typeof window === 'undefined' ? '' : window.location.origin,
)

/** Document-level side effects: title, meta description, accent colour. */
export const applyDocumentConfig = (config = siteConfig) => {
  const where = config.hasLocation ? ` in ${config.location}` : ''
  document.title = `${config.business} | ${config.service}${where}`

  const description = `${config.business}: ${config.service}${where}. ${config.tagline}`
  const setMeta = (selector, attr, key, content) => {
    let el = document.head.querySelector(selector)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }
  setMeta('meta[name="description"]', 'name', 'description', description)
  setMeta('meta[property="og:title"]', 'property', 'og:title', document.title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', description)

  if (config.accent) {
    document.documentElement.style.setProperty('--accent', config.accent)
    document.documentElement.style.setProperty('--accent-contrast', config.accentContrast)
  }
}
