// Fine-line icons, ornaments, step drawings, the brand mark, the drawn
// invitation previews (MockInvite) and soft art panels (ArtPanel).
// Everything here is drawn in code: the template ships no photographs.
import { useState } from 'react'
import { brand, sampleCouple } from '../content.js'

const ICONS = {
  link: ['M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1', 'M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1'],
  heart: ['M12 19.5s-7-4.3-7-9.6A3.9 3.9 0 0 1 12 7.5a3.9 3.9 0 0 1 7 2.4c0 5.3-7 9.6-7 9.6z'],
  device: ['M8.5 3h7A1.5 1.5 0 0 1 17 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19.5v-15A1.5 1.5 0 0 1 8.5 3z', 'M11 18h2'],
  pin: ['M12 21s-6-5.3-6-11a6 6 0 0 1 12 0c0 5.7-6 11-6 11z', 'M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z'],
  rsvp: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8.2 12.4l2.6 2.6 5-5.6'],
  image: ['M4 5h16v14H4z', 'M4 16l4.5-4.5 4 4 2.5-2.5L20 18', 'M15.5 10.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z'],
  name: ['M4 7.5h16v10H4z', 'M4 8l8 5.5L20 8'],
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 7.5V12l3 2'],
  music: ['M9 17.5V6l10-2v11.5', 'M7 19.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M17 17.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  wish: ['M5 5h14v10h-8l-4 3.5V15H5z', 'M9 9.5h6', 'M9 12h3.5'],
  gift: ['M4 10h16v3H4z', 'M5.5 13v7h13v-7', 'M12 10v10', 'M12 10c-1.4-3.4-5-3.6-5-1.6 0 1.2 2.6 1.6 5 1.6zm0 0c1.4-3.4 5-3.6 5-1.6 0 1.2-2.6 1.6-5 1.6z'],
  calendar: ['M4 6h16v14H4z', 'M4 10h16', 'M8 4v4', 'M16 4v4'],
  story: ['M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z', 'M12 6.5v13'],
  globe: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M3 12h18', 'M12 3c2.4 2.6 3.7 5.6 3.7 9s-1.3 6.4-3.7 9c-2.4-2.6-3.7-5.6-3.7-9S9.6 5.6 12 3z'],
  layout: ['M4 4h16v16H4z', 'M4 9h16', 'M10 9v11'],
  live: ['M3.5 7h12v10h-12z', 'M15.5 10.5l5-3v9l-5-3'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  plus: ['M12 6v12', 'M6 12h12'],
  arrow: ['M5 12h14', 'M13 6l6 6-6 6'],
  'arrow-up': ['M7 17L17 7', 'M8.5 7H17v8.5'],
  menu: ['M4 9h16', 'M4 15h16'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  eye: ['M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', 'M12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z'],
  whatsapp: [
    'M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5z',
    'M9.2 8.2c-.4 0-.9.4-.9 1.1 0 2.6 3.4 6 6 6 .7 0 1.1-.5 1.1-.9v-.8l-1.9-.9-.8.9c-1.1-.4-2.1-1.4-2.5-2.5l.9-.8-.9-1.9z',
  ],
  mail: ['M3.5 6h17v12h-17z', 'M3.5 6.5l8.5 6.5 8.5-6.5'],
}

export const LineIcon = ({ name, size = 24, label = '', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    role={label ? 'img' : undefined}
    aria-label={label || undefined}
    aria-hidden={label ? undefined : 'true'}
    focusable="false"
    className={className}
  >
    {(ICONS[name] || []).map((d) => (
      <path key={d} d={d} />
    ))}
  </svg>
)

// Leaves along the sprig's stem: [x, y, side]
const leaves = [
  [60, 182, -1],
  [61, 152, 1],
  [61, 124, -1],
  [58, 95, 1],
  [57, 70, -1],
  [60, 48, 1],
]
const leafPath = ([x, y, s]) =>
  `M${x} ${y}C${x + 10 * s} ${y - 2} ${x + 21 * s} ${y - 12} ${x + 25 * s} ${y - 25}C${x + 13 * s} ${y - 23} ${x + 3 * s} ${y - 13} ${x} ${y}Z`
const ribPath = ([x, y, s]) => `M${x} ${y}Q${x + 12 * s} ${y - 10} ${x + 21 * s} ${y - 21}`
const five = [1, 2, 3, 4, 5]

/** Fine-line ornaments, drawn as strokes so GSAP can "draw" them. Always decorative. */
export const Ornament = ({ name, className = '', ...rest }) => {
  const common = { 'aria-hidden': 'true', focusable: 'false', className, ...rest }
  switch (name) {
    case 'sprig':
      return (
        <svg viewBox="0 0 120 220" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" {...common}>
          <path d="M60 218C58 172 66 132 58 92C52 62 62 38 70 14" />
          {leaves.map((leaf) => (
            <g key={leaf.join()}>
              <path d={leafPath(leaf)} />
              <path d={ribPath(leaf)} strokeWidth="0.6" />
            </g>
          ))}
          {five.map((k) => (
            <ellipse key={k} cx="70" cy="5" rx="2.8" ry="5" transform={`rotate(${k * 72} 70 10)`} />
          ))}
          <circle cx="70" cy="10" r="1.4" />
        </svg>
      )
    case 'blossom':
      return (
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="0.9" {...common}>
          {five.map((k) => (
            <ellipse key={k} cx="20" cy="11" rx="5" ry="8.5" transform={`rotate(${k * 72} 20 20)`} />
          ))}
          <circle cx="20" cy="20" r="2.4" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" {...common}>
          <path d="M12 0C12.7 6.6 17.4 11.3 24 12C17.4 12.7 12.7 17.4 12 24C11.3 17.4 6.6 12.7 0 12C6.6 11.3 11.3 6.6 12 0Z" />
        </svg>
      )
    case 'heart':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" {...common}>
          <path d="M24 40C10 30.5 4.5 22.5 6.2 14.6C7.8 7.4 17 6 24 14.2C31 6 40.2 7.4 41.8 14.6C43.5 22.5 38 30.5 24 40Z" />
        </svg>
      )
    case 'swash':
      return (
        <svg viewBox="0 0 240 40" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" preserveAspectRatio="none" {...common}>
          <path d="M2 22C34 4 62 36 96 22C126 10 140 4 158 14C176 24 196 34 238 12" />
        </svg>
      )
    case 'rings':
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" {...common}>
          <circle cx="18" cy="27" r="11" />
          <circle cx="30" cy="27" r="11" />
          <path d="M36.5 6.2c.3 2.7 1.6 4 4.3 4.3-2.7.3-4 1.6-4.3 4.3-.3-2.7-1.6-4-4.3-4.3 2.7-.3 4-1.6 4.3-4.3z" fill="currentColor" stroke="none" />
        </svg>
      )
    default:
      return null
  }
}

/** Small line illustrations for the four ordering steps. */
export const StepArt = ({ name, className = '' }) => (
  <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={`w-step-art ${className}`}>
    {name === 'choose' && (
      <g>
        <rect x="20" y="20" width="32" height="48" rx="2" transform="rotate(-12 36 44)" />
        <rect x="44" y="18" width="32" height="48" rx="2" transform="rotate(10 60 42)" />
        <rect x="31" y="24" width="34" height="50" rx="2" className="front" />
        <path className="float" d="M48 58c-5-3.4-8-6.4-7.2-9.6.7-2.7 4.3-3.2 7.2-.2 2.9-3 6.5-2.5 7.2.2.8 3.2-2.2 6.2-7.2 9.6z" />
        <path d="M38 34h20M38 39h12" />
      </g>
    )}
    {name === 'personalize' && (
      <g>
        <rect x="18" y="30" width="50" height="38" rx="2" />
        <path d="M18 31l25 19 25-19" />
        <path className="float" d="M62 16l14 14-26 26-9 3 3-9z" />
        <path d="M58 20l14 14" />
      </g>
    )}
    {name === 'preview' && (
      <g>
        <rect x="30" y="12" width="36" height="70" rx="6" />
        <path d="M44 18h8" />
        <path className="float" d="M36 47s5-8 12-8 12 8 12 8-5 8-12 8-12-8-12-8z" />
        <circle cx="48" cy="47" r="3" />
        <path d="M44 75h8" />
      </g>
    )}
    {name === 'share' && (
      <g>
        <path className="float" d="M18 46l60-24-16 52-14-18z" />
        <path d="M48 56l30-34" />
        <path d="M16 70c8 4 16 4 22-2" strokeDasharray="2 4" />
        <path d="M76 66c.3 2.6 1.5 3.8 4.1 4.1-2.6.3-3.8 1.5-4.1 4.1-.3-2.6-1.5-3.8-4.1-4.1 2.6-.3 3.8-1.5 4.1-4.1z" fill="currentColor" stroke="none" />
      </g>
    )}
  </svg>
)

/** The client's logo from ?logo=, otherwise a ring mark beside the business name. */
export const BrandMark = () => {
  const [failed, setFailed] = useState(false)
  if (brand.logo && !failed) {
    return <img src={brand.logo} alt={brand.name} onError={() => setFailed(true)} className="w-brand-logo" />
  }
  return (
    <span className="w-brand-mark mark">
      <Ornament name="rings" className="opal" />
      <span className="word">{brand.name}</span>
    </span>
  )
}

/**
 * A drawn invitation screen in one of the seven designs. `view` is the closed
 * cover (greeting the guest by name) or the opened invitation.
 */
export const MockInvite = ({ design, view = 'cover', guest, className = '' }) => {
  const { a, b, date, day } = sampleCouple
  return (
    <div className={`mock mock-${design} mock-${view} ${className}`} aria-hidden="true">
      <div className="mock-deco" />
      {view === 'cover' ? (
        <div className="mock-body">
          <span className="mock-kicker">The Wedding of</span>
          <span className="mock-names">
            {a}
            <i>&amp;</i>
            {b}
          </span>
          <span className="mock-date">{date}</span>
          {guest && (
            <span className="mock-guest">
              <small>Dear</small>
              {guest}
            </span>
          )}
          <span className="mock-btn">Open invitation</span>
        </div>
      ) : (
        <div className="mock-body">
          <span className="mock-photo" />
          <span className="mock-names small">
            {a} <i>&amp;</i> {b}
          </span>
          <span className="mock-kicker">{day}</span>
          <span className="mock-rows">
            <span>
              <b>Akad</b> 08.00
            </span>
            <span>
              <b>Resepsi</b> 11.00
            </span>
          </span>
          <span className="mock-grid">
            <i />
            <i />
            <i />
          </span>
          <span className="mock-btn">RSVP</span>
        </div>
      )}
    </div>
  )
}

/** Soft gradient panel with an ornament: stands in for photographs. */
export const ArtPanel = ({ tone = 'dusk', ornament = 'blossom', className = '', children }) => (
  <span className={`art-panel art-${tone} ${className}`} aria-hidden="true">
    {ornament && <Ornament name={ornament} className="art-orn" />}
    {children}
  </span>
)
