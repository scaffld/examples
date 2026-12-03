/** Template meta for the public-service / corporate single-page site (src/templates/publicservice). */
const DEFAULT_TAGLINE = 'Engineering a More Sustainable Tomorrow.'

export const publicServiceMeta = {
  id: 'service',
  label: 'Public service / corporate (English)',
  lang: 'en',
  inWord: 'in',
  themeColor: '#163a2e',
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Manrope:wght@400..800&display=swap',
  defaults: {
    business: 'Verdant Systems',
    service: 'Industrial Technology & Sustainable Infrastructure',
    cta: 'Contact Our Team',
  },
  tagline: () => DEFAULT_TAGLINE,
  intro: ({ business, location }) =>
    `${business} helps organizations${location ? ` in ${location}` : ''} modernize infrastructure, optimize resources and build more sustainable operations through innovative technology.`,
  // Address, map and hours aren't shown by this layout; it has a contact form instead.
  fields: [],
  examples: [
    '?template=service&business=Verdant%20Systems&service=Industrial%20Technology%20%26%20Sustainable%20Infrastructure&location=Singapore',
    '?template=service&business=Nusa%20Infra%20Engineering&service=Water%20%26%20Energy%20Infrastructure&location=Surabaya&email=halo%40example.com&phone=081200000000&accent=%232f6f8f',
    '?template=service&business=Kalimaya%20Public%20Works&service=Public%20Infrastructure%20Services&tagline=Building%20Cities%20That%20Last.&location=Bandung',
  ],
}
