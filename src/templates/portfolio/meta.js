export const portfolioMeta = {
  id: 'portfolio',
  label: 'Portfolio (English)',
  lang: 'en',
  inWord: 'in',
  themeColor: '#f3f2f0',
  fonts:
    'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;700;800;900&family=Mrs+Saint+Delafield&display=swap',
  defaults: {
    business: 'Your Name',
    service: 'Creative Portfolio',
    cta: 'Get in touch',
  },
  tagline: () => 'Placeholder tagline for the portfolio.',
  intro: () => 'Short placeholder introduction. Replace it with a few lines about the person or studio.',
  fields: [],
  examples: [
    '?template=portfolio',
    '?template=portfolio&business=Alex%20Example&service=Art%20Director&email=hello%40example.com',
  ],
}
