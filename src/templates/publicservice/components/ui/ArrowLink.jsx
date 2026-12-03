import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn.js'

/** Text link with an animated underline and arrow, for secondary actions. */
export const ArrowLink = ({ tone = 'dark', className, children, ...rest }) => (
  <a
    className={cn(
      'group inline-flex items-center gap-2 text-sm font-semibold tracking-wide',
      tone === 'dark' ? 'text-forest' : 'text-white',
      className,
    )}
    {...rest}
  >
    <span className="relative">
      {children}
      <span
        aria-hidden="true"
        className={cn(
          'absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 transition-transform duration-500 ease-out-expo group-hover:scale-x-0',
          tone === 'dark' ? 'bg-forest/40' : 'bg-white/50',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 transition-transform delay-100 duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100',
          tone === 'dark' ? 'bg-moss' : 'bg-lime',
        )}
      />
    </span>
    <ArrowUpRight
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  </a>
)
