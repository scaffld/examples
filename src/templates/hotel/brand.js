/**
 * Business details for the hotel / villa template. Everything comes from the
 * URL (see config/siteConfig.js); the fallbacks are clearly sample values.
 */
import { siteConfig as c } from '../../config/siteConfig.js'

const mapQuery = c.mapQuery || c.address || (c.hasLocation ? `${c.business}, ${c.location}` : c.business)

export const brand = {
  name: c.business,
  location: c.location,
  /** " in Bali" / " di Bali", or nothing when no location was given. */
  where: (lang) => (c.hasLocation ? `${lang === 'en' ? ' in' : ' di'} ${c.location}` : ''),
  logo: c.logo,
}

export const contact = {
  phone: c.phone || '+62 812-0000-0000',
  whatsapp: c.whatsappUrl || '#/contact',
  email: c.email || 'reservasi@example.com',
  address: c.address || (c.hasLocation ? c.location : 'Alamat lengkap belum diisi'),
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`,
  isSample: !c.phone,
}

/** WhatsApp link with a message, or the contact page when no number is set. */
export const waLink = (message) =>
  c.whatsappUrl ? `${c.whatsappUrl}?text=${encodeURIComponent(message)}` : '#/contact'

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Villas', path: '/villas' },
  { name: 'Contact', path: '/contact' },
]

// Translation key for each nav path (see i18n nav.*).
export const NAV_KEYS = { '/': 'home', '/villas': 'villas', '/contact': 'contact' }
