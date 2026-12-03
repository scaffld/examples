import { ArrowRight, ArrowUp, CheckCircle2, Info, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { siteConfig } from '../config/content.js'
import { LegalDialog } from './LegalDialog.jsx'
import { Logo } from './ui/Logo.jsx'
import { SocialIcon } from './ui/SocialIcon.jsx'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const Newsletter = () => {
  const { footer, contact } = siteConfig
  const [email, setEmail] = useState('')
  const [state, setState] = useState({ kind: 'idle' })

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setState({ kind: 'error', message: 'Please enter a valid email address.' })
      return
    }
    setState({ kind: 'submitting' })
    if (!contact.newsletterEndpoint) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setState({ kind: 'demo', message: 'Demo mode: no newsletter service is connected, so you were not subscribed.' })
      return
    }
    try {
      const response = await fetch(contact.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (!response.ok) throw new Error(String(response.status))
      setEmail('')
      setState({ kind: 'success', message: 'Thanks — you’re subscribed.' })
    } catch {
      setState({ kind: 'error', message: 'Something went wrong. Please try again later.' })
    }
  }

  const invalid = state.kind === 'error'

  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md">
      <p className="font-display text-xl font-semibold">{footer.newsletter.title}</p>
      <p className="mt-2 text-sm text-white/60">{footer.newsletter.body}</p>
      <div className="mt-6 flex border-b border-white/30 focus-within:border-lime">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your work email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (state.kind !== 'idle') setState({ kind: 'idle' })
          }}
          aria-invalid={invalid}
          aria-describedby="newsletter-status"
          className="h-12 flex-1 bg-transparent text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state.kind === 'submitting'}
          className="group flex h-12 w-12 items-center justify-center text-white disabled:opacity-50"
          aria-label="Subscribe"
        >
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
      <p id="newsletter-status" aria-live="polite" className="mt-3 flex min-h-5 items-center gap-2 text-xs">
        {state.kind === 'error' && <span className="text-red-300">{state.message}</span>}
        {state.kind === 'demo' && (
          <span className="flex items-center gap-2 text-white/70">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {state.message}
          </span>
        )}
        {state.kind === 'success' && (
          <span className="flex items-center gap-2 text-lime">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {state.message}
          </span>
        )}
      </p>
    </form>
  )
}

export const Footer = () => {
  const { company, contact, footer, social, legal } = siteConfig
  const [legalDoc, setLegalDoc] = useState(null)
  const { year } = footer

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-white">
      <div className="container-site pt-20 pb-10 sm:pt-28">
        <div className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" aria-label={`${company.name} — back to top`}>
              <Logo tone="light" />
            </a>
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">{company.description}</p>
            <ul className="mt-8 flex gap-2">
              {social.map((item) => (
                <li key={item.platform}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${company.name} on ${item.label} (opens in a new tab)`}
                    className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/70 transition-colors hover:border-lime hover:bg-lime hover:text-forest"
                  >
                    <SocialIcon platform={item.platform} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Newsletter />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-lime uppercase">{column.title}</p>
              <ul className="mt-6 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-lime uppercase">Contact</p>
            <address className="mt-6 space-y-3 text-sm text-white/70 not-italic">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {contact.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {contact.location}
              </p>
              {contact.phone && (
                <a href={contact.telUrl} className="flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {contact.phone}
                </a>
              )}
              {contact.whatsappUrl && (
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp
                </a>
              )}
            </address>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="pointer-events-none font-display text-[clamp(3.5rem,15vw,15rem)] leading-[0.8] font-extrabold tracking-[-0.05em] text-white/[0.05] select-none"
        >
          {company.shortName.toUpperCase()}
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-8 text-xs text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {company.legalName}. All rights reserved.
            </p>
            {footer.demoNotice && <p>{footer.demoNotice}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legal.map((doc) => (
              <button key={doc.id} type="button" onClick={() => setLegalDoc(doc)} className="hover:text-white">
                {doc.label}
              </button>
            ))}
            <a href="#top" className="flex items-center gap-2 text-white/70 hover:text-white">
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <LegalDialog document={legalDoc} onClose={() => setLegalDoc(null)} />
    </footer>
  )
}
