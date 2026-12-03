/** Building blocks shared by the Indonesian templates. */
import { useState } from 'react'
import { siteConfig as c } from '../../config/siteConfig.js'
import { Art } from './art.jsx'

const SCAFFLD_WHATSAPP = 'https://wa.me/6285123637703'

/** Says plainly that this is a sample, so it is never mistaken for the real site. */
export const DemoRibbon = () => (
  <p className="t-ribbon">
    Contoh desain dari Scaffld untuk {c.business}. Bukan situs resmi, isi masih contoh.{' '}
    <a href={SCAFFLD_WHATSAPP} target="_blank" rel="noopener noreferrer">
      Hubungi Scaffld
    </a>
  </p>
)

/** WhatsApp link with a pre-filled message; points to the contact block when no number is set. */
export const WaButton = ({ message, className, children, ...rest }) =>
  c.whatsappUrl ? (
    <a
      className={className}
      href={`${c.whatsappUrl}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  ) : (
    <a className={className} href="#kontak" title="Nomor WhatsApp belum diisi" {...rest}>
      {children}
    </a>
  )

export const WhatsAppFloat = ({ message }) => (
  <WaButton className="t-float" message={message} aria-label="Chat via WhatsApp">
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        d="M4 5h16v11H9l-5 4ZM8 9h8M8 12.5h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </WaButton>
)

export const SiteLogo = () => {
  const [failed, setFailed] = useState(false)
  if (c.logo && !failed) {
    return <img className="t-logo" src={c.logo} alt={c.business} onError={() => setFailed(true)} />
  }
  return <span className="t-wordmark">{c.business}</span>
}

/**
 * A photo from public/images/sets/<photos>/<slot>.jpg, or a labelled
 * illustration when there is no ?photos= set or the file is missing.
 */
export const PhotoSlot = ({ slot, label, art, className = '', priority = false }) => {
  const [failed, setFailed] = useState(false)
  const showPhoto = c.photos && !failed
  return (
    <figure className={`t-photo ${className}`}>
      {showPhoto ? (
        <img
          src={`${import.meta.env.BASE_URL}images/sets/${c.photos}/${slot}.jpg`}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <Art name={art} />
          <figcaption>Foto: {label}</figcaption>
        </>
      )}
    </figure>
  )
}

/** Google Maps embed. Stays a placeholder until there is something real to search for. */
export const MapFrame = () => {
  const query = c.mapQuery || c.address || (c.hasLocation ? `${c.business}, ${c.location}` : '')
  if (!query) {
    return (
      <div className="t-map t-map--empty">
        <Art name="pin" />
        <p>Peta Google muncul setelah lokasi diisi.</p>
      </div>
    )
  }
  const q = encodeURIComponent(query)
  return (
    <div className="t-map">
      <iframe
        title={`Peta lokasi ${c.business}`}
        src={`https://maps.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
        Buka di Google Maps
      </a>
    </div>
  )
}
