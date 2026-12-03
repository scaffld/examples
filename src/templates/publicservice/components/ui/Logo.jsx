import { useState } from 'react'
import { siteConfig } from '../../config/content.js'
import { cn } from '../../lib/cn.js'

/**
 * Brand mark. Uses the ?logo= image when one is given (and loads); otherwise a
 * square monogram of the business's initial plus a stacked wordmark.
 */
export const Logo = ({ tone = 'dark', className }) => {
  const { name, logo } = siteConfig.company
  const [logoFailed, setLogoFailed] = useState(false)
  const [first, ...rest] = name.toUpperCase().split(' ')
  const light = tone === 'light'

  if (logo && !logoFailed) {
    return (
      <span className={cn('inline-flex items-center', className)}>
        <img src={logo} alt={name} className="h-10 w-auto max-w-[12rem] object-contain" onError={() => setLogoFailed(true)} />
      </span>
    )
  }

  return (
    <span className={cn('inline-flex min-w-0 items-center gap-3', className)}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="40" height="40" className={light ? 'fill-white/10' : 'fill-forest'} />
        <path d="M40 0v40H0z" className="fill-moss/35" />
        <text
          x="20"
          y="27"
          textAnchor="middle"
          className="fill-white font-display text-[19px] font-extrabold"
        >
          {first.charAt(0)}
        </text>
      </svg>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            'truncate font-display text-[1.02rem] font-extrabold tracking-[0.2em]',
            light ? 'text-white' : 'text-forest',
          )}
        >
          {first}
        </span>
        {rest.length > 0 && (
          <span
            className={cn(
              'mt-1 max-w-[13rem] truncate font-sans text-[0.6rem] font-semibold tracking-[0.42em]',
              light ? 'text-white/70' : 'text-moss',
            )}
          >
            {rest.join(' ')}
          </span>
        )}
      </span>
    </span>
  )
}
