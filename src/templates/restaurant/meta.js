export const restaurantMeta = {
  id: 'restaurant',
  label: 'Restoran / warung (Indonesia)',
  lang: 'id',
  inWord: 'di',
  themeColor: '#173a2a',
  fonts:
    'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Young+Serif&display=swap',
  defaults: {
    business: 'Nama Resto Anda',
    service: 'Masakan Rumahan',
    cta: 'Reservasi via WhatsApp',
  },
  tagline: () => 'Masakan hangat, tempat nyaman untuk makan bersama.',
  intro: ({ business, service, location }) =>
    `${service} dari ${business}${location ? ` di ${location}` : ''}. ` +
    'Cocok untuk makan siang, kumpul keluarga, atau singgah bersama teman.',
  fields: ['hours', 'address', 'map', 'photos'],
  examples: [
    '?template=restaurant&business=Warung%20Contoh&service=Masakan%20Khas%20Jawa&location=Batu&phone=081200000000',
    '?template=restaurant&business=Dapur%20Contoh&service=Seafood%20%26%20Ikan%20Bakar&location=Surabaya&accent=%231f5f8b',
  ],
}
