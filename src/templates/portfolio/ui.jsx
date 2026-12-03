import { useLayoutEffect, useRef, useState } from 'react'

/* Inline replacements for the lucide-react icons the original template uses. */
const Icon = ({ size = 24, strokeWidth = 2, className = '', children }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
)
export const ChevronDown = (p) => <Icon {...p}><path d="m6 9 6 6 6-6" /></Icon>
export const ChevronLeft = (p) => <Icon {...p}><path d="m15 18-6-6 6-6" /></Icon>
export const ChevronRight = (p) => <Icon {...p}><path d="m9 18 6-6-6-6" /></Icon>
export const ArrowUp = (p) => <Icon {...p}><path d="m5 12 7-7 7 7M12 19V5" /></Icon>
export const ArrowUpRight = (p) => <Icon {...p}><path d="M7 7h10v10M7 17 17 7" /></Icon>
export const Plus = (p) => <Icon {...p}><path d="M5 12h14M12 5v14" /></Icon>
export const X = (p) => <Icon {...p}><path d="M18 6 6 18M6 6l12 12" /></Icon>

/** Small uppercase section label with a thin chevron. */
export const Kicker = ({ children, as: Tag = 'h2', className = '' }) => (
  <div data-reveal="fade" className={`flex flex-col items-center gap-1 ${className}`}>
    <Tag className="kicker">{children}</Tag>
    <ChevronDown size={18} strokeWidth={1} />
  </div>
)

/** Continuous horizontal loop. Content renders twice and slides by half its width. */
export const Marquee = ({ children, duration = 40, className = '' }) => (
  <div className={`marquee overflow-hidden ${className}`}>
    <div className="marquee-track flex w-max" style={{ '--marquee-duration': `${duration}s` }}>
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden="true" inert>
        {children}
      </div>
    </div>
  </div>
)

/** Outlined pill CTA whose label rolls to a duplicate while the pill fills in. */
export const PillLink = ({ label, tone = 'light', className = '', ...rest }) => (
  <a
    {...rest}
    className={`roll-host pill text-lead ${
      tone === 'light' ? 'hover:bg-white hover:text-ink' : 'hover:bg-ink hover:text-white'
    } ${className}`}
  >
    <span className="roll">
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  </a>
)

/** Oversized brush-script mark behind section content. */
export const Signature = ({ text, className = '' }) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none absolute select-none whitespace-nowrap font-script leading-none ${className}`}
  >
    {text}
  </span>
)

/** Masked characters (`.split-char` in `.split-mask`) for GSAP reveals. The parent carries the accessible text. */
export const SplitChars = ({ text, className, breakWords = false }) => {
  const words = text.split(' ')
  const wordClass = breakWords ? 'inline md:inline-block md:whitespace-nowrap' : 'inline-block whitespace-nowrap'
  return (
    <span className={className} aria-hidden="true">
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className={wordClass}>
          {[...word].map((char, charIndex) => (
            <span key={charIndex} className="split-mask">
              <span className="split-char">{char}</span>
            </span>
          ))}
          {wordIndex < words.length - 1 && <span className="split-mask">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}

/** Outlined pill whose word slides vertically to the next one, like a slot reel. */
export const SlotPill = ({ words, index, dimmed = false }) => {
  const wordRefs = useRef([])
  const [width, setWidth] = useState()
  const previous = useRef(index)
  const [leaving, setLeaving] = useState(null)

  useLayoutEffect(() => {
    setWidth(wordRefs.current[index]?.offsetWidth)
    if (previous.current !== index) {
      setLeaving(previous.current)
      previous.current = index
    }
  }, [index, words])

  return (
    <span
      className={`pill relative inline-grid px-0 overflow-hidden align-middle transition-[width,opacity] duration-700 ease-[var(--ease-out-expo)] ${
        dimmed ? 'opacity-50' : ''
      }`}
      style={{ width: width ? width + 4 : undefined }}
    >
      {words.map((word, wordIndex) => {
        const state = wordIndex === index ? 'current' : wordIndex === leaving ? 'leaving' : 'waiting'
        return (
          <span
            key={word}
            ref={(element) => {
              wordRefs.current[wordIndex] = element
            }}
            aria-hidden={state !== 'current'}
            className="col-start-1 row-start-1 w-max px-[0.45em] transition-transform duration-700 ease-[var(--ease-out-expo)]"
            style={{
              transform:
                state === 'current' ? 'translateY(0)' : state === 'leaving' ? 'translateY(-120%)' : 'translateY(120%)',
              transitionDuration: state === 'waiting' ? '0s' : undefined,
            }}
          >
            {word}
          </span>
        )
      })}
    </span>
  )
}
