export const hotelMeta = {
  id: 'hotel',
  label: 'Hotel / villa (multi-page, ID/EN)',
  lang: 'id',
  inWord: 'di',
  themeColor: '#f3f4ef',
  fonts:
    'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..700;1,400&display=swap',
  defaults: {
    business: 'Nama Villa Anda',
    service: 'Sewa Vila Liburan',
    cta: 'Pesan vila',
  },
  tagline: () => 'Vila liburan dengan kolam renang pribadi untuk keluarga dan rombongan.',
  intro: ({ business, location }) =>
    `${business} adalah kawasan vila liburan${location ? ` di ${location}` : ''}.`,
  fields: ['address', 'map'],
  examples: [
    '?template=hotel&business=Villa%20Contoh&location=Batu&phone=081200000000',
    '?template=hotel&business=Teras%20Hijau%20Villas&location=Ubud%2C%20Bali&accent=%238a6f4e',
  ],
}
