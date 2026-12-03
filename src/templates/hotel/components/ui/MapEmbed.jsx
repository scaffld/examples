import { useState } from 'react'
import { contact } from '../../brand.js'
import { useI18n } from '../../i18n'

/** Google Maps embed with a skeleton while it loads. Soft-inverted in dark mode (see index.css). */
const MapEmbed = ({ className = '' }) => {
  const [loaded, setLoaded] = useState(false)
  const { t, lang } = useI18n()

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-surface ${className}`}>
      {!loaded && (
        <div aria-hidden className="absolute inset-0 animate-pulse bg-[linear-gradient(110deg,var(--surface)_30%,var(--bg)_50%,var(--surface)_70%)] bg-[length:200%_100%] motion-reduce:animate-none" />
      )}
      <iframe
        title={t('contact.map')}
        src={`${contact.mapEmbed}&hl=${lang}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        onLoad={() => setLoaded(true)}
        className={`map-embed relative h-full w-full border-0 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

export default MapEmbed
