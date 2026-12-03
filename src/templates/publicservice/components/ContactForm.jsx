import { AlertCircle, CheckCircle2, Clock, Info, Loader2, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { siteConfig } from '../config/content.js'
import { cn } from '../lib/cn.js'
import { SERVICE_SELECT_EVENT } from '../lib/events.js'
import { Button } from './ui/Button.jsx'
import { RevealWords } from './ui/RevealWords.jsx'

const FIELD_ORDER = ['firstName', 'lastName', 'email', 'company', 'industry', 'service', 'country', 'message']
const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  company: '',
  industry: '',
  service: '',
  country: '',
  message: '',
}
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MESSAGE_MIN = 20
const MESSAGE_MAX = 2000

const validateField = (name, raw) => {
  const value = raw.trim()
  switch (name) {
    case 'firstName':
      return value ? undefined : 'Please enter your first name.'
    case 'lastName':
      return value ? undefined : 'Please enter your last name.'
    case 'email':
      if (!value) return 'Please enter your business email.'
      return EMAIL_PATTERN.test(value) ? undefined : 'Please enter a valid email address, e.g. name@company.com.'
    case 'company':
      return value ? undefined : 'Please enter your company name.'
    case 'industry':
      return value ? undefined : 'Please select your industry.'
    case 'service':
      return value ? undefined : 'Please select a service of interest.'
    case 'country':
      return value ? undefined : 'Please select your country.'
    case 'message':
      if (!value) return 'Please tell us a little about your project.'
      if (value.length < MESSAGE_MIN) return `Please add a bit more detail (at least ${MESSAGE_MIN} characters).`
      return value.length > MESSAGE_MAX ? `Please keep your message under ${MESSAGE_MAX} characters.` : undefined
  }
}

const validateAll = (values) =>
  FIELD_ORDER.reduce((errors, name) => {
    const error = validateField(name, values[name])
    return error ? { ...errors, [name]: error } : errors
  }, {})

const Field = ({ name, label, error, className, hint, children }) => {
  const baseId = useId()
  const id = `${baseId}-${name}`
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex items-baseline gap-1 text-[0.78rem] font-semibold tracking-[0.06em] text-forest uppercase"
      >
        {label}
        <span aria-hidden="true" className="text-moss">
          *
        </span>
      </label>
      <div className="mt-2">
        {children({
          id,
          name,
          'aria-invalid': Boolean(error),
          'aria-describedby': describedBy,
          required: true,
          'aria-required': true,
        })}
      </div>
      {hint && !error && (
        <p id={hintId} className="mt-2 text-xs text-stone">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-[0.8rem] text-red-700">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = (invalid) =>
  cn(
    'block w-full border bg-white px-4 text-[0.95rem] text-charcoal transition-colors duration-300 placeholder:text-stone/60 focus:outline-none focus-visible:outline-none',
    invalid ? 'border-red-600 focus:border-red-700' : 'border-forest/15 hover:border-forest/35 focus:border-moss',
    'focus:ring-2 focus:ring-moss/20',
  )

const selectClass = (invalid) =>
  cn(
    inputClass(invalid),
    'h-13 appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23163A2E%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E")] bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10',
  )

export const ContactForm = () => {
  const { contactSection, contact, services } = siteConfig
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)
  const resultRef = useRef(null)

  const serviceOptions = [...services.map((service) => service.title), 'Not sure yet']

  // Service rows elsewhere on the page preselect their service here.
  useEffect(() => {
    const onSelect = (event) => {
      const title = event.detail
      setValues((current) => ({ ...current, service: title }))
      setErrors((current) => ({ ...current, service: undefined }))
    }
    window.addEventListener(SERVICE_SELECT_EVENT, onSelect)
    return () => window.removeEventListener(SERVICE_SELECT_EVENT, onSelect)
  }, [])

  useEffect(() => {
    if (status === 'success' || status === 'demo') resultRef.current?.focus()
  }, [status])

  const onChange = (event) => {
    const name = event.target.name
    const value = event.target.value
    setValues((current) => ({ ...current, [name]: value }))
    // Once a field has been visited, re-validate as the visitor types.
    if (touched[name]) setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  const onBlur = (event) => {
    const name = event.target.name
    setTouched((current) => ({ ...current, [name]: true }))
    setErrors((current) => ({ ...current, [name]: validateField(name, event.target.value) }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const nextErrors = validateAll(values)
    setErrors(nextErrors)
    setTouched(Object.fromEntries(FIELD_ORDER.map((name) => [name, true])))

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name])
    if (firstInvalid) {
      form.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    // Honeypot: real visitors never fill this hidden field.
    if (form.elements.namedItem('website')?.value) return

    setStatus('submitting')
    setSubmitError('')

    if (!contact.formEndpoint) {
      await new Promise((resolve) => setTimeout(resolve, 600))
      setStatus('demo')
      return
    }

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(FIELD_ORDER.map((name) => [name, values[name].trim()]))),
      })
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      setStatus('success')
    } catch {
      setSubmitError(`We couldn’t send your message. Please try again, or email us at ${contact.email}.`)
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setTouched({})
    setStatus('idle')
    requestAnimationFrame(() => formRef.current?.querySelector('[name="firstName"]')?.focus())
  }

  const errorCount = Object.values(errors).filter(Boolean).length
  const showSummary = errorCount > 1 && FIELD_ORDER.every((name) => touched[name])

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-paper py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="eyebrow text-moss" data-reveal>
            {contactSection.label}
          </p>
          <RevealWords id="contact-title" text={contactSection.title} className="display-md mt-6 text-forest" />
          <p className="mt-6 leading-relaxed text-stone" data-reveal>
            {contactSection.body}
          </p>

          <ul className="mt-10 space-y-4 border-t border-forest/15 pt-8 text-[0.95rem]" data-reveal-stagger>
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" className="h-4 w-4 text-moss" />
              <a
                href={`mailto:${contact.email}`}
                className="font-medium text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-moss"
              >
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-ink">
              <MapPin aria-hidden="true" className="h-4 w-4 text-moss" />
              {contact.location}
            </li>
            {contact.phone && (
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="h-4 w-4 text-moss" />
                <a
                  href={contact.telUrl}
                  className="font-medium text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-moss"
                >
                  {contact.phone}
                </a>
              </li>
            )}
            <li className="flex items-center gap-3 text-ink">
              <Clock aria-hidden="true" className="h-4 w-4 text-moss" />
              {contact.responseTime}
            </li>
          </ul>

          <div className="mt-10 hidden lg:block" data-reveal>
            <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-forest uppercase">What happens next</p>
            <ol className="mt-5 space-y-4">
              {contactSection.nextSteps.map((step, index) => (
                <li key={step} className="flex gap-4 text-sm text-stone">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-moss/40 font-display text-xs font-semibold text-moss">
                    {index + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6" data-reveal>
          <div className="bg-white p-6 shadow-[0_40px_80px_-50px_rgba(15,42,33,0.35)] sm:p-10 lg:p-12">
            {status === 'success' || status === 'demo' ? (
              <div ref={resultRef} tabIndex={-1} role="status" className="py-10 focus:outline-none sm:py-16">
                {status === 'success' ? (
                  <>
                    <CheckCircle2 aria-hidden="true" className="h-12 w-12 text-moss" strokeWidth={1.5} />
                    <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-forest">
                      Thank you, {values.firstName}.
                    </h3>
                    <p className="mt-4 max-w-md leading-relaxed text-stone">
                      Your enquiry has been received. {contact.responseTime}
                    </p>
                  </>
                ) : (
                  <>
                    <Info aria-hidden="true" className="h-12 w-12 text-moss" strokeWidth={1.5} />
                    <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-forest">
                      Demo mode — nothing was sent.
                    </h3>
                    <p className="mt-4 max-w-md leading-relaxed text-stone">
                      Your details passed validation, but this demo site has no submission endpoint configured, so your
                      message was not delivered anywhere. To get in touch, email{' '}
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-medium text-forest underline underline-offset-4"
                      >
                        {contact.email}
                      </a>
                      .
                    </p>
                    <p className="mt-4 max-w-md text-xs text-stone">
                      Site owners: set <code className="bg-paper px-1">VITE_CONTACT_ENDPOINT</code> or{' '}
                      <code className="bg-paper px-1">contact.formEndpoint</code> in the site config to enable delivery.
                    </p>
                  </>
                )}
                <Button type="button" variant="outline-dark" className="mt-10" onClick={reset} arrow={false}>
                  Start a new enquiry
                </Button>
              </div>
            ) : (
              <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-required-note">
                <p id="form-required-note" className="mb-8 text-xs text-stone">
                  Fields marked <span className="text-moss">*</span> are required.
                </p>

                {showSummary && (
                  <div
                    role="alert"
                    className="mb-8 flex gap-3 border-l-2 border-red-600 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                    Please correct the {errorCount} highlighted fields before sending.
                  </div>
                )}

                <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
                  <Field name="firstName" label="First name" error={errors.firstName}>
                    {(props) => (
                      <input
                        {...props}
                        type="text"
                        autoComplete="given-name"
                        value={values.firstName}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={cn(inputClass(Boolean(errors.firstName)), 'h-13')}
                      />
                    )}
                  </Field>
                  <Field name="lastName" label="Last name" error={errors.lastName}>
                    {(props) => (
                      <input
                        {...props}
                        type="text"
                        autoComplete="family-name"
                        value={values.lastName}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={cn(inputClass(Boolean(errors.lastName)), 'h-13')}
                      />
                    )}
                  </Field>
                  <Field name="email" label="Business email" error={errors.email}>
                    {(props) => (
                      <input
                        {...props}
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        value={values.email}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={cn(inputClass(Boolean(errors.email)), 'h-13')}
                      />
                    )}
                  </Field>
                  <Field name="company" label="Company" error={errors.company}>
                    {(props) => (
                      <input
                        {...props}
                        type="text"
                        autoComplete="organization"
                        value={values.company}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={cn(inputClass(Boolean(errors.company)), 'h-13')}
                      />
                    )}
                  </Field>
                  <Field name="industry" label="Industry" error={errors.industry}>
                    {(props) => (
                      <select
                        {...props}
                        value={values.industry}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={selectClass(Boolean(errors.industry))}
                      >
                        <option value="" disabled>
                          Select industry
                        </option>
                        {contactSection.industries.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    )}
                  </Field>
                  <Field name="service" label="Service of interest" error={errors.service}>
                    {(props) => (
                      <select
                        {...props}
                        value={values.service}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={selectClass(Boolean(errors.service))}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {serviceOptions.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    )}
                  </Field>
                  <Field name="country" label="Country" error={errors.country} className="sm:col-span-2">
                    {(props) => (
                      <select
                        {...props}
                        autoComplete="country-name"
                        value={values.country}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={selectClass(Boolean(errors.country))}
                      >
                        <option value="" disabled>
                          Select country
                        </option>
                        {contactSection.countries.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    )}
                  </Field>
                  <Field
                    name="message"
                    label="Message"
                    error={errors.message}
                    className="sm:col-span-2"
                    hint={`Tell us about your goals, timeline and any constraints (${MESSAGE_MIN}–${MESSAGE_MAX} characters).`}
                  >
                    {(props) => (
                      <textarea
                        {...props}
                        rows={5}
                        maxLength={MESSAGE_MAX}
                        value={values.message}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={cn(inputClass(Boolean(errors.message)), 'resize-y py-3.5')}
                      />
                    )}
                  </Field>
                </div>

                {/* Honeypot field, hidden from people and assistive tech. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="mt-8 flex gap-3 border-l-2 border-red-600 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                    {submitError}
                  </div>
                )}

                <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 border-t border-mist pt-8 sm:flex-row sm:items-center">
                  <p className="max-w-xs text-xs leading-relaxed text-stone">
                    We use your details only to respond to this enquiry.
                  </p>
                  <Button type="submit" disabled={status === 'submitting'} arrow={status !== 'submitting'}>
                    {status === 'submitting' ? (
                      <span className="flex items-center gap-2">
                        <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                        Sending…
                      </span>
                    ) : (
                      'Send enquiry'
                    )}
                  </Button>
                </div>
                <p className="sr-only" aria-live="polite">
                  {status === 'submitting' ? 'Sending your enquiry.' : ''}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
