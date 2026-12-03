/**
 * Sample villa catalogue: clusters, units and facilities. Every name, count and
 * facility here is example content, not a real property. Confirm with the owner.
 */
import { photos as p } from './photos.js'

// Facilities worth calling out; everything else is listed as standard equipment.
const HIGHLIGHTS = ['Private Pool', 'Jacuzzi', 'Rooftop', 'Sunken Lounge', 'Karaoke', 'Playground']

// Photo sets per room type, lead photo first.
const roomTypes = {
  pool3: { label: 'Private Pool (3 KT)', photos: [p.pool, p.living, p.kitchenIsland, p.interiorDetail, p.detail] },
  pool4: { label: 'Family Suite (4 KT)', photos: [p.living, p.pool, p.kitchenWindow, p.interiorDetail, p.modern] },
  jacuzzi2: { label: 'Jacuzzi (2 KT)', photos: [p.interiorDetail, p.living, p.kitchenCozy, p.detail] },
  garden2: { label: 'Garden (2 KT)', photos: [p.forestHouse2, p.kitchenCozy, p.living, p.hut] },
  cabin1: { label: 'Cabin (1 KT)', photos: [p.hut, p.forestHouse, p.interiorDetail] },
}

const base = ['Smart TV', 'WiFi', 'Living Room', 'Mini Kitchen', 'Carport']

const clusters = [
  {
    name: 'Kenanga',
    image: p.exterior,
    units: [
      { code: 'K1', bedrooms: 3, bathrooms: 3, capacity: '6-8', type: 'pool3', extra: ['Private Pool', 'Rooftop', 'Balcony'] },
      { code: 'K2', bedrooms: 3, bathrooms: 2, capacity: '6-8', type: 'pool3', extra: ['Private Pool', 'Playground'] },
      { code: 'K3', bedrooms: 2, bathrooms: 2, capacity: '4-6', type: 'jacuzzi2', extra: ['Jacuzzi', 'Balcony'] },
      { code: 'K4', bedrooms: 3, bathrooms: 3, capacity: '6-8', type: 'pool3', extra: ['Private Pool', 'Sunken Lounge'] },
    ],
  },
  {
    name: 'Cempaka',
    image: p.modern,
    units: [
      { code: 'C1', bedrooms: 4, bathrooms: 3, capacity: '10-12', type: 'pool4', extra: ['Private Pool', 'Karaoke', 'Dining Room'] },
      { code: 'C2', bedrooms: 2, bathrooms: 2, capacity: '4-6', type: 'jacuzzi2', extra: ['Jacuzzi', 'Rooftop'] },
      { code: 'C3', bedrooms: 2, bathrooms: 1, capacity: '4-6', type: 'jacuzzi2', extra: ['Jacuzzi'] },
    ],
  },
  {
    name: 'Melati',
    image: p.forestHouse,
    units: [
      { code: 'M1', bedrooms: 2, bathrooms: 1, capacity: '4', type: 'garden2', extra: ['Outdoor Space', 'Balcony'] },
      { code: 'M2', bedrooms: 1, bathrooms: 1, capacity: '2', type: 'cabin1', extra: ['Outdoor Space'] },
      { code: 'M3', bedrooms: 2, bathrooms: 2, capacity: '4', type: 'garden2', extra: ['Jacuzzi', 'Outdoor Space'] },
    ],
  },
  {
    name: 'Teratai',
    image: p.residence,
    units: [
      { code: 'T1', bedrooms: 4, bathrooms: 4, capacity: '10-12', type: 'pool4', extra: ['Private Pool', 'Rooftop', 'Karaoke'] },
      { code: 'T2', bedrooms: 3, bathrooms: 2, capacity: '6-8', type: 'pool3', extra: ['Private Pool', 'Mushola'] },
    ],
  },
]

const range = (nums) => {
  const min = Math.min(...nums)
  const max = Math.max(...nums)
  return min === max ? `${min}` : `${min}-${max}`
}

// Rotate the lead photo so units that share a type don't all open on the same picture.
const seen = {}
const rotate = (list, n) => [...list.slice(n % list.length), ...list.slice(0, n % list.length)]

const villas = clusters.map(({ name, image, units }) => {
  const slug = name.toLowerCase()
  const list = units.map((u) => {
    const features = [...base, ...u.extra]
    const type = roomTypes[u.type]
    const photos = rotate(type.photos, (seen[u.type] = (seen[u.type] ?? -1) + 1))
    return {
      code: u.code,
      bedrooms: u.bedrooms,
      bathrooms: u.bathrooms,
      capacity: u.capacity,
      features,
      slug: u.code.toLowerCase(),
      label: `${name} ${u.code}`,
      cluster: name,
      clusterSlug: slug,
      roomTypeLabel: type.label,
      photos,
      cover: photos[0],
      pool: features.includes('Private Pool'),
      jacuzzi: features.includes('Jacuzzi'),
      rooftop: features.includes('Rooftop'),
      highlights: features.filter((f) => HIGHLIGHTS.includes(f)),
      amenities: features.filter((f) => !HIGHLIGHTS.includes(f)),
    }
  })
  return {
    name,
    slug,
    image,
    units: list,
    villas: list.length,
    bedrooms: range(list.map((u) => u.bedrooms)),
    guests: [...new Set(list.map((u) => u.capacity))].join(', '),
    pools: list.filter((u) => u.pool).length,
    jacuzzis: list.filter((u) => u.jacuzzi).length,
    highlights: ['Private Pool', 'Jacuzzi', 'Rooftop', 'Sunken Lounge'].filter((f) =>
      list.some((u) => u.features.includes(f)),
    ),
  }
})

const allUnits = villas.flatMap((v) => v.units)

const catalog = {
  villas,
  allUnits,
  totals: {
    villas: allUnits.length,
    clusters: villas.length,
    bedrooms: range(allUnits.map((u) => u.bedrooms)),
    guests: [...new Set(allUnits.map((u) => u.capacity))].join(', '),
  },
  findVilla: (slug) => villas.find((v) => v.slug === slug),
  findUnit: (villaSlug, unitSlug) =>
    villas.find((v) => v.slug === villaSlug)?.units.find((u) => u.slug === unitSlug),
}

/** Same shape the original site's hook returned, so the pages stay unchanged. */
export const useCatalog = () => catalog

/** Example places nearby; names are generic until the owner supplies real ones. */
export const destinations = [
  { name: { en: 'Town square', id: 'Alun-alun kota' }, km: 1.2, note: { en: 'Street food and an evening market', id: 'Jajanan kaki lima dan pasar malam' } },
  { name: { en: 'Family theme park', id: 'Taman rekreasi keluarga' }, km: 2.0, note: { en: 'Rides and play areas for children', id: 'Wahana dan area bermain anak' } },
  { name: { en: 'Flower garden', id: 'Taman bunga' }, km: 3.5, note: { en: 'Hillside gardens with a view', id: 'Taman di lereng bukit dengan pemandangan' } },
  { name: { en: 'Local museum', id: 'Museum lokal' }, km: 4.1, note: { en: 'An easy rainy-day visit', id: 'Pilihan saat hujan' } },
  { name: { en: 'Waterfall', id: 'Air terjun' }, km: 9.5, note: { en: 'Short forest walk to the falls', id: 'Jalan kaki singkat lewat hutan' } },
  { name: { en: 'Pine forest', id: 'Hutan pinus' }, km: 14.0, note: { en: 'Picnic spots and cool air', id: 'Tempat piknik dengan udara sejuk' } },
]
