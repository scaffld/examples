const DEFAULT_TAGLINE = 'Rasa Tradisi, Hangatnya Kebersamaan.'

export const restoMeta = {
  id: 'resto',
  label: 'Restoran (showcase, editorial)',
  lang: 'id',
  inWord: 'di',
  themeColor: '#f5f0e7',
  fonts:
    'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..700,0..100,0..1;1,9..144,300..700,0..100,0..1&family=Geist:wght@300..700&display=swap',
  defaults: {
    business: 'Nama Resto Anda',
    service: 'Masakan Nusantara',
    cta: 'Reservasi Sekarang',
  },
  tagline: () => DEFAULT_TAGLINE,
  intro: ({ business, service, location }) =>
    `${service} dari ${business}${location ? ` di ${location}` : ''}. Hidangan rumahan untuk disantap bersama.`,
  fields: ['hours', 'address', 'map'],
  examples: [
    '?template=resto&business=Dapur%20Contoh&service=Masakan%20Jawa&location=Batu&phone=081200000000&hours=Setiap%20hari%2C%2009.00%E2%80%9321.00',
    '?template=resto&business=Warung%20Sambal%20Contoh&service=Masakan%20Nusantara&location=Malang',
  ],
}
