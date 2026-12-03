/**
 * Template catalogue: the plain data each template needs before it renders.
 * No React and no CSS here, so siteConfig and the dev panel can import it freely.
 *
 * To add a template:
 *   1. Add an entry here.
 *   2. Create templates/<id>/index.jsx with a default-exported component.
 *   3. Register its loader in templates/registry.js.
 */
import { portfolioMeta } from './portfolio/meta.js'
import { hotelMeta } from './hotel/meta.js'
import { restoMeta } from './resto/meta.js'
import { weddingMeta } from './wedding/meta.js'
import { publicServiceMeta } from './publicservice/meta.js'

/** Pick a premium headline that suits the property service when no tagline is given. */
const propertyTagline = (service) => {
  const s = service.toLowerCase()
  if (/villa|resort|hospitality|holiday/.test(s)) return 'Villas shaped by light, landscape and time.'
  if (/interior|architect|design/.test(s)) return 'Spaces designed around the way you live.'
  if (/manag|rental|leasing|letting/.test(s)) return 'Property, cared for as though it were our own.'
  if (/invest|fund|capital|advis/.test(s)) return 'Building places of lasting value.'
  if (/construct|build|contract/.test(s)) return 'Built with intent. Made to endure.'
  if (/sale|agen|brok|estate/.test(s)) return 'Homes of character, found with care.'
  return 'Building places of lasting value.'
}

const propertyMeta = {
  id: 'property',
  label: 'Property (English)',
  lang: 'en',
  inWord: 'in',
  themeColor: '#141412',
  fonts:
    'https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,400;0,500;1,400&family=Manrope:wght@400;500&display=swap',
  defaults: {
    business: 'Northstar Properties',
    service: 'Property Development & Advisory',
    cta: 'Discuss a Project',
  },
  tagline: propertyTagline,
  intro: ({ business, service, location }) =>
    `${business} is a ${service.toLowerCase()} practice${location ? ` based in ${location}` : ''}. ` +
    'We work with a small number of clients at a time, bringing the rigour of a developer and the eye of a designer to every decision, from the first site visit to the day the keys change hands.',
  fields: [],
  examples: [
    '?business=Northstar%20Properties&service=Luxury%20Property%20Development',
    '?business=Aruna%20Estates&service=Villa%20Sales%20%26%20Property%20Management&location=Bali&accent=%238a6f4e',
    '?business=Forma%20Living&service=Architecture%20%26%20Interior%20Design&tagline=Spaces%20Made%20For%20Living',
  ],
}

export const DEFAULT_TEMPLATE = 'property'

export const TEMPLATES = Object.freeze({
  property: propertyMeta,
  portfolio: portfolioMeta,
  hotel: hotelMeta,
  resto: restoMeta,
  wedding: weddingMeta,
  service: publicServiceMeta,
})

export const resolveTemplateId = (value) =>
  Object.hasOwn(TEMPLATES, value) ? value : DEFAULT_TEMPLATE
