import { useRef, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const contactCards = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'WhatsApp',
    value: 'Message on WhatsApp',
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
  {
    label: 'GitHub',
    value: profile.githubLabel,
    href: profile.github,
    icon: Github,
    external: true,
  },
]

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
    if (!name) next.name = 'Please enter your name.'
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
      if (validationErrors.name) nameRef.current?.focus()
      else if (validationErrors.email) emailRef.current?.focus()
      else if (validationErrors.message) messageRef.current?.focus()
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

  const isSubmitting = submitState === 'submitting'

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build your next project."
      description="Share your goals, timeline, or codebase challenge. Reach out via email, WhatsApp, LinkedIn, GitHub, or the form below."
    >
      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="glass-card flex h-full min-w-0 flex-col justify-between p-6 sm:p-8"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-ink-primary">Direct Channels</h3>
            <p className="mt-2 text-sm text-ink-secondary">
              Available for remote freelance work with international clients.
            </p>

            <div className="mt-6 space-y-3">
              {contactCards.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex min-h-[56px] min-w-[44px] items-center justify-between gap-3 rounded-xl border border-slate-400/15 bg-navy-elevated/70 px-4 py-3 transition hover:border-brand-cyan/50 hover:bg-navy-elevated"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-indigo/30 bg-brand-indigo/15 text-brand-cyan">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium text-ink-primary group-hover:text-brand-cyan">
                          {item.value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-ink-muted transition group-hover:text-brand-cyan"
                      aria-hidden="true"
                    />
                    {item.external ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                )
              })}

              <div className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-slate-400/15 bg-navy-elevated/40 px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-violet/30 bg-brand-violet/15 text-brand-violet">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink-primary">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-400/15 pt-6 sm:flex-row">
            <a
              href={profile.resume}
              download="Meignanaganesan_S_Resume.pdf"
              className="btn-secondary flex-1"
            >
              <Download size={17} className="text-brand-violet" aria-hidden="true" />
              Download Resume
              <span className="sr-only"> PDF</span>
            </a>
            <a
              href={profile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp Chat
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Motion.div>

        <Motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          noValidate
          onSubmit={handleSubmit}
          className="glass-card relative h-full min-w-0 p-6 sm:p-8"
        >
          <h3 className="font-display text-2xl font-bold text-ink-primary">Send a Message</h3>
          <p className="mt-2 text-sm text-ink-secondary">
            Tell me about your project scope, stack, or timeline.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-primary">
                Name
              </label>
              <input
                ref={nameRef}
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                onChange={() => clearFieldError('name')}
                className={`min-h-[44px] w-full rounded-xl border bg-navy-elevated px-3.5 py-3 text-base text-ink-primary outline-none transition placeholder:text-ink-muted focus:border-brand-cyan disabled:opacity-70 ${
                  errors.name ? 'border-red-400' : 'border-slate-400/20'
                }`}
              />
              {errors.name ? (
                <p
                  id="name-error"
                  role="alert"
                  aria-live="polite"
                  className="mt-1.5 text-sm font-medium text-red-300"
                >
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-primary">
                Email
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                onChange={() => clearFieldError('email')}
                className={`min-h-[44px] w-full rounded-xl border bg-navy-elevated px-3.5 py-3 text-base text-ink-primary outline-none transition placeholder:text-ink-muted focus:border-brand-cyan disabled:opacity-70 ${
                  errors.email ? 'border-red-400' : 'border-slate-400/20'
                }`}
              />
              {errors.email ? (
                <p
                  id="email-error"
                  role="alert"
                  aria-live="polite"
                  className="mt-1.5 text-sm font-medium text-red-300"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-primary">
                Project Details
              </label>
              <textarea
                ref={messageRef}
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me what you are building, your timeline, and how I can help."
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                onChange={() => clearFieldError('message')}
                className={`w-full resize-y rounded-xl border bg-navy-elevated px-3.5 py-3 text-base text-ink-primary outline-none transition placeholder:text-ink-muted focus:border-brand-cyan disabled:opacity-70 ${
                  errors.message ? 'border-red-400' : 'border-slate-400/20'
                }`}
              />
              {errors.message ? (
                <p
                  id="message-error"
                  role="alert"
                  aria-live="polite"
                  className="mt-1.5 text-sm font-medium text-red-300"
                >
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
              disabled={isSubmitting}
              className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send size={16} aria-hidden="true" />
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </button>

            {submitState === 'success' ? (
              <p
                role="status"
                aria-live="polite"
                className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-medium text-emerald-300"
              >
                Thanks{senderName ? `, ${senderName}` : ''}. Your message was sent—I&apos;ll get
                back to you soon.
              </p>
            ) : null}

            {submitState === 'error' ? (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
              >
                The message could not be sent right now. Please email{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center font-semibold text-brand-cyan underline underline-offset-4"
                >
                  {profile.email}
                </a>
                .
              </p>
            ) : null}
          </div>
        </Motion.form>
      </div>
    </Section>
  )
}

export default Contact
