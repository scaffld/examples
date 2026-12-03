import { ArrowRight, X } from 'lucide-react'
import { siteConfig } from '../config/content.js'

export const AnnouncementBar = ({ onDismiss }) => {
  const { badge, text, link } = siteConfig.announcement

  return (
    <div className="relative z-10 h-10 bg-forest-900 text-white">
      <div className="container-site flex h-full items-center justify-center gap-3 pr-12 text-[0.8rem] sm:justify-start">
        <span className="hidden bg-moss px-2 py-0.5 text-[0.65rem] font-bold tracking-[0.16em] uppercase sm:inline-block">
          {badge}
        </span>
        <p className="truncate text-white/80">
          <span className="hidden md:inline">{text} </span>
          <a href={link.href} className="group inline-flex items-center gap-1.5 font-semibold text-white">
            <span className="underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-lime">
              {link.label}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-white/60 transition-colors hover:text-white sm:right-6"
        aria-label="Dismiss announcement"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
