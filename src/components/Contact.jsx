import { useRef, useState } from 'react'
import { Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Contact = () => {
  const [submitState, setSubmitState] = useState('idle')
  const [senderName, setSenderName] = useState('')
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const messageRef = useRef(null)

  const clearFieldError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev))
  }

  const validate = ({ name, email, message }) => {
    const next = { name: '', email: '', message: '' }

    if (!name) {
      next.name = 'Please enter your name.'
    }
    if (!email) {
      next.email = 'Please enter your email address.'
    } else if (!EMAIL_PATTERN.test(email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (!message) {
      next.message = 'Please enter a message.'
    } else if (message.length < 10) {
      next.message = 'Please enter at least 10 characters so I know how I can help.'
    }

    return next
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    const honey = String(data.get('_honey') || '').trim()

    if (honey) {
      setSenderName(name)
      setSubmitState('success')
      setErrors({ name: '', email: '', message: '' })
      form.reset()
      return
    }

    const validationErrors = validate({ name, email, message })
    if (validationErrors.name || validationErrors.email || validationErrors.message) {
      setErrors(validationErrors)
      if (validationErrors.name) {
        nameRef.current?.focus()
      } else if (validationErrors.email) {
        emailRef.current?.focus()
      } else if (validationErrors.message) {
        messageRef.current?.focus()
      }
      return
    }

    setErrors({ name: '', email: '', message: '' })
    setSubmitState('submitting')
    setSenderName(name)

    try {
      const response = await fetch('https://formsubmit.co/ajax/meignanaganesans@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio enquiry from ${name}`,
          _template: 'table',
          _honey: honey,
        }),
      })

      const result = await response.json().catch(() => ({}))
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error('Form submission failed')
      }

      setSubmitState('success')
      form.reset()
    } catch {
      setSubmitState('error')
    }
  }

  const details = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: profile.phone,
      href: profile.phoneHref,
      icon: Phone,
    },
    {
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: profile.whatsappHref,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedin,
      icon: Linkedin,
      external: true,
    },
  ]

  const isSubmitting = submitState === 'submitting'

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Ways to reach me."
      description="Email, phone, and WhatsApp go straight through. The form sends your message directly from this page."
    >
      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        <div
          data-animate
          data-hover="lift"
          className="h-full min-w-0 rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-7"
        >
          <h3 className="font-display text-2xl font-medium text-ink">Details</h3>
          <address className="mt-6 space-y-3 not-italic">
            {details.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex min-h-[44px] min-w-[44px] items-center gap-3 rounded-xl p-1.5 -mx-1.5 transition hover:bg-paper-deep/60"
                  {...(item.external
                    ? { target: '_blank', rel: 'me noopener noreferrer' }
                    : {})}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block max-w-full font-medium text-ink underline decoration-line underline-offset-4 [overflow-wrap:anywhere] group-hover:text-spruce group-hover:decoration-spruce">
                      {item.value}
                      {item.external ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </span>
                  </span>
                </a>
              )
            })}
            <div className="flex min-h-[44px] items-center gap-3 p-1.5 -mx-1.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Location
                </p>
                <p className="mt-0.5 font-medium text-ink">{profile.location}</p>
              </div>
            </div>
          </address>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={profile.resume}
              download="Meignanaganesan_S_Resume.pdf"
              className="btn-primary"
            >
              Download Resume
              <span className="sr-only"> PDF</span>
            </a>
            <a
              href={profile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-spruce hover:text-spruce"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <form
          data-animate
          noValidate
          onSubmit={handleSubmit}
          className="relative h-full min-w-0 rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-7"
        >
          <h3 className="font-display text-2xl font-medium text-ink">Send a message</h3>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                Name
              </label>
              <input
                ref={nameRef}
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                onChange={() => clearFieldError('name')}
                className={`min-h-[44px] w-full rounded-lg border bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted disabled:opacity-70 ${
                  errors.name ? 'border-error' : 'border-line'
                }`}
              />
              {errors.name ? (
                <p id="name-error" role="alert" aria-live="polite" className="mt-1.5 text-sm font-medium text-error">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@email.com"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                onChange={() => clearFieldError('email')}
                className={`min-h-[44px] w-full rounded-lg border bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted disabled:opacity-70 ${
                  errors.email ? 'border-error' : 'border-line'
                }`}
              />
              {errors.email ? (
                <p id="email-error" role="alert" aria-live="polite" className="mt-1.5 text-sm font-medium text-error">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                ref={messageRef}
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me a little about what you need."
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                onChange={() => clearFieldError('message')}
                className={`w-full resize-y rounded-lg border bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted disabled:opacity-70 ${
                  errors.message ? 'border-error' : 'border-line'
                }`}
              />
              {errors.message ? (
                <p id="message-error" role="alert" aria-live="polite" className="mt-1.5 text-sm font-medium text-error">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="company-website">Company website</label>
              <input
                id="company-website"
                name="_honey"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending…' : 'Send message'}
            </button>
            {submitState === 'success' ? (
              <p role="status" aria-live="polite" className="text-sm font-medium leading-relaxed text-spruce">
                Thanks{senderName ? `, ${senderName}` : ''}. Your message was sent. I will get back to you soon.
              </p>
            ) : null}
            {submitState === 'error' ? (
              <p role="alert" aria-live="polite" className="text-sm leading-relaxed text-ink">
                The message could not be sent from this page. Please email{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center font-medium text-spruce underline decoration-spruce/40 underline-offset-4 hover:decoration-spruce"
                >
                  {profile.email}
                </a>
                .
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  )
}

export default Contact
