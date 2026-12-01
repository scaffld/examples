import { useId, useRef, useState } from 'react'
import { siteConfig } from '../config/siteConfig.js'
import { getEnquiryTypes } from '../data/content.js'
import { Eyebrow } from './ui.jsx'

/**
 * Submission modes, chosen automatically:
 *  - "endpoint": VITE_FORM_ENDPOINT is set at build time → POST JSON to it.
 *  - "mailto":   no endpoint but ?email= is set → open the visitor's email app.
 *  - "demo":     nothing configured → validate only, and say plainly nothing was sent.
 */
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''
const MODE = FORM_ENDPOINT ? 'endpoint' : siteConfig.email ? 'mailto' : 'demo'

const EMPTY = { name: '', email: '', phone: '', type: '', message: '', consent: false }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const validate = (values) => {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address, e.g. name@example.com.'
  if (values.phone.trim() && !/^[+\d][\d\s().-]{5,}$/.test(values.phone.trim()))
    errors.phone = 'Please use digits, spaces and an optional leading +.'
  if (!values.type) errors.type = 'Please choose an enquiry type.'
  if (values.message.trim().length < 10) errors.message = 'Please tell us a little more (at least 10 characters).'
  if (!values.consent) errors.consent = 'Please confirm we may contact you about your enquiry.'
  return errors
}

const buildMailto = (values) => {
  const subject = `${values.type}: enquiry from ${values.name}`
  const body = [
    values.message,
    '',
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : '',
  ]
    .filter((line, i) => line || i < 2)
    .join('\n')
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const Field = ({ id, label, error, optional, children }) => (
  <div className={`field ${error ? 'has-error' : ''}`}>
    <label htmlFor={id}>
      {label}
      {optional ? <span className="field__optional"> (optional)</span> : null}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="field__error">
        {error}
      </p>
    )}
  </div>
)

export const Contact = () => {
  const uid = useId()
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const statusRef = useRef(null)
  const formRef = useRef(null)
  const enquiryTypes = getEnquiryTypes(siteConfig)

  const id = (name) => `${uid}-${name}`
  const describedBy = (name) => (errors[name] ? `${id(name)}-error` : undefined)

  const update = (event) => {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const announce = (state, message) => {
    setStatus({ state, message })
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      setStatus({ state: 'error', message: 'Please check the highlighted fields.' })
      formRef.current.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    if (MODE === 'demo') {
      announce(
        'demo',
        'This is a demo form and is not connected to a mailbox yet, so nothing was sent. Your details were valid.',
      )
      return
    }

    if (MODE === 'mailto') {
      window.location.href = buildMailto(values)
      announce(
        'success',
        `Your email app should now open with your message to ${siteConfig.email}. Nothing is sent until you press send there.`,
      )
      return
    }

    setStatus({ state: 'submitting', message: 'Sending…' })
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, business: siteConfig.business }),
      })
      if (!response.ok) throw new Error(`Status ${response.status}`)
      setValues(EMPTY)
      announce('success', `Thank you. Your enquiry has been sent and ${siteConfig.business} will be in touch shortly.`)
    } catch {
      announce(
        'error',
        siteConfig.email
          ? `Sorry, your message could not be sent. Please try again or email ${siteConfig.email}.`
          : 'Sorry, your message could not be sent. Please try again shortly.',
      )
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container grid-12">
        <div className="contact__intro">
          <Eyebrow>Contact</Eyebrow>
          <h2 id="contact-title" className="display display--lg" data-reveal>
            Tell us what you&rsquo;re planning.
          </h2>
          <p className="lead" data-reveal>
            Whether it&rsquo;s a site, a brief or an early idea, we&rsquo;re happy to talk it through.
            Share a few details and someone from {siteConfig.business} will reply personally.
          </p>

          <ul className="contact__details" data-reveal>
            {siteConfig.email && (
              <li>
                <span className="contact__label">Email</span>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            )}
            {siteConfig.phone && (
              <li>
                <span className="contact__label">Phone</span>
                <a href={siteConfig.telUrl}>{siteConfig.phone}</a>
              </li>
            )}
            {siteConfig.whatsappUrl && (
              <li>
                <span className="contact__label">WhatsApp</span>
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
            {siteConfig.hasLocation && (
              <li>
                <span className="contact__label">Studio</span>
                <span>{siteConfig.location}</span>
              </li>
            )}
          </ul>
        </div>

        <form ref={formRef} className="contact__form" noValidate onSubmit={onSubmit} aria-describedby={MODE === 'demo' ? id('mode') : undefined}>
          {MODE === 'demo' && (
            <p id={id('mode')} className="form-note">
              <span className="demo-badge">Demo form</span>
              Not yet connected to a mailbox. Submissions are validated but not sent.
            </p>
          )}

          <div className="form-row">
            <Field id={id('name')} label="Name" error={errors.name}>
              <input id={id('name')} name="name" type="text" autoComplete="name" required value={values.name} onChange={update} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} />
            </Field>
            <Field id={id('email')} label="Email" error={errors.email}>
              <input id={id('email')} name="email" type="email" autoComplete="email" required value={values.email} onChange={update} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} />
            </Field>
          </div>

          <div className="form-row">
            <Field id={id('phone')} label="Phone" optional error={errors.phone}>
              <input id={id('phone')} name="phone" type="tel" autoComplete="tel" value={values.phone} onChange={update} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('phone')} />
            </Field>
            <Field id={id('type')} label="Enquiry type" error={errors.type}>
              <select id={id('type')} name="type" required value={values.type} onChange={update} aria-invalid={Boolean(errors.type)} aria-describedby={describedBy('type')}>
                <option value="" disabled>
                  Select one
                </option>
                {enquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field id={id('message')} label="Message" error={errors.message}>
            <textarea id={id('message')} name="message" rows={5} required value={values.message} onChange={update} aria-invalid={Boolean(errors.message)} aria-describedby={describedBy('message')} />
          </Field>

          <div className={`field field--check ${errors.consent ? 'has-error' : ''}`}>
            <input id={id('consent')} name="consent" type="checkbox" checked={values.consent} onChange={update} aria-invalid={Boolean(errors.consent)} aria-describedby={describedBy('consent')} />
            <label htmlFor={id('consent')}>
              I agree that {siteConfig.business} may contact me about this enquiry.
            </label>
            {errors.consent && (
              <p id={`${id('consent')}-error`} className="field__error">
                {errors.consent}
              </p>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn--solid" disabled={status.state === 'submitting'}>
              {status.state === 'submitting' ? 'Sending…' : MODE === 'mailto' ? 'Continue in email' : 'Send enquiry'}
            </button>
            <div
              ref={statusRef}
              tabIndex={-1}
              role="status"
              aria-live="polite"
              className={`form-status form-status--${status.state}`}
            >
              {status.message}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
