import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/cn.js'

const variants = {
  primary: { base: 'bg-moss text-white', fill: 'bg-forest' },
  light: { base: 'bg-white text-forest', fill: 'bg-lime' },
  'outline-light': { base: 'border border-white/50 text-white hover:text-forest', fill: 'bg-white' },
  'outline-dark': { base: 'border border-forest/30 text-forest hover:text-white', fill: 'bg-forest' },
}

const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-500 isolate'

const Inner = ({ children, variant, arrow }) => (
  <>
    {/* Fill wipes up from the bottom on hover/focus. */}
    <span
      aria-hidden="true"
      className={cn(
        'absolute inset-0 -z-10 translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0 group-focus-visible:translate-y-0',
        variants[variant].fill,
      )}
    />
    <span>{children}</span>
    {arrow && (
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
      />
    )}
  </>
)

export const ButtonLink = ({ variant = 'primary', arrow = true, className, children, ...rest }) => (
  <a className={cn(base, variants[variant].base, className)} {...rest}>
    <Inner variant={variant} arrow={arrow}>
      {children}
    </Inner>
  </a>
)

export const Button = ({ variant = 'primary', arrow = true, className, children, ...rest }) => (
  <button
    className={cn(base, variants[variant].base, 'disabled:cursor-not-allowed disabled:opacity-60', className)}
    {...rest}
  >
    <Inner variant={variant} arrow={arrow}>
      {children}
    </Inner>
  </button>
)
