import { useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'

/** Logo image when a valid `logo` URL is supplied, otherwise a typographic wordmark. */
export const Wordmark = ({ className = '' }) => {
  const [logoFailed, setLogoFailed] = useState(false)
  const { logo, business } = siteConfig

  if (logo && !logoFailed) {
    return (
      <span className={`wordmark wordmark--logo ${className}`}>
        <img src={logo} alt={business} onError={() => setLogoFailed(true)} />
      </span>
    )
  }
  return <span className={`wordmark ${className}`}>{business}</span>
}

export const Eyebrow = ({ children, className = '' }) => (
  <p className={`eyebrow ${className}`} data-reveal>
    {children}
  </p>
)

/**
 * Art-directed image. `reveal` adds a clip-path reveal; `parallax` adds a
 * subtle scroll drift (both disabled under reduced motion).
 */
export const Media = ({
  image,
  className = '',
  ratio,
  priority = false,
  reveal = true,
  parallax = true,
  sizes = '100vw',
}) => (
  <div
    className={`media ${className}`}
    style={ratio ? { aspectRatio: ratio } : undefined}
    data-reveal-media={reveal || undefined}
  >
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: image.position }}
      data-parallax={parallax || undefined}
    />
  </div>
)

export const DemoBadge = ({ children = 'Demo content' }) => (
  <span className="demo-badge">{children}</span>
)
