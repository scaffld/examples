export const weddingMeta = {
  id: 'wedding',
  label: 'Jasa undangan digital / wedding (English)',
  lang: 'en',
  inWord: 'in',
  themeColor: '#f4f6f5',
  fonts:
    'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Jost:wght@300;400;500&family=Caveat:wght@400;500&display=swap',
  defaults: {
    business: 'Your Studio',
    service: 'Digital Wedding Invitations',
    cta: 'Create Your Invitation',
  },
  tagline: () => 'Your Story, Beautifully Invited.',
  intro: () => "An invitation is the first little glimpse of your big day. Let's make it unforgettable.",
  fields: [],
  examples: [
    '?template=wedding&business=Lumi%20Invitations&location=Surabaya&phone=081200000000',
    '?template=wedding&business=Undangan%20Contoh&service=Undangan%20Digital&email=halo%40example.com',
  ],
}
