import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react'
import Section from './Section'
import { profile, web3FormsAccessKey } from '../data'

const initialForm = { name: '', email: '', message: '', _honey: '', botcheck: false }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) {
    errors.name = 'Please enter your name.'
  }
  const trimmedEmail = form.email.trim()
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.message.trim()) {
    errors.message = 'Please include a short note about your project.'
  }
  return errors
}

const directChannels = [
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: MessageSquare,
    label: 'WhatsApp',
    value: profile.phone,
    href: profile.whatsappHref,
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: profile.githubLabel,
    href: profile.github,
    external: true,
  },
]

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  const handleChange = (event) => {
    const { name, type, checked } = event.target
    const value = type === 'checkbox' ? checked : event.target.value
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (form._honey || form.botcheck) return

    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({ state: 'idle', text: '' })
      const firstInvalid = ['name', 'email', 'message'].find((key) => validationErrors[key])
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus()
      }
      return
    }

    setErrors({})
    setStatus({ state: 'sending', text: 'Sending message…' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: `New portfolio enquiry from ${form.name.trim()}`,
          from_name: 'Meignanaganesan Portfolio',
          replyto: form.email.trim(),
          botcheck: form.botcheck,
        }),
      })

      const result = await response.json()
      if (!response.ok || result?.success !== true) {
        throw new Error('Request failed')
      }

      setForm(initialForm)
      setStatus({
        state: 'sent',
        text: 'Thank you—your message has been sent. I will reply within one business day.',
      })
    } catch {
      setStatus({
        state: 'error',
        text: `Could not send via the form right now. Please email ${profile.email} or message on WhatsApp.`,
      })
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build your next project"
      subtitle="Share your goals, timeline, and links. I work remotely with international clients and respond within one business day."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Motion.form
          id="contact-form"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="glass-card order-1 scroll-mt-24 flex flex-col gap-4 p-5 sm:p-7 lg:order-2 lg:col-span-7"
          onSubmit={handleSubmit}
          noValidate
        >
          <input
            type="text"
            name="_honey"
            value={form._honey}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <input
            type="checkbox"
            name="botcheck"
            checked={form.botcheck}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-ink-secondary"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Morgan"
                className={`min-h-[44px] w-full rounded-xl border bg-navy/85 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-indigoLight focus:outline-none ${
                  errors.name ? 'border-rose-400' : 'border-slate-400/20'
                }`}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-ink-secondary"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                value={form.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className={`min-h-[44px] w-full rounded-xl border bg-navy/85 px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-indigoLight focus:outline-none ${
                  errors.email ? 'border-rose-400' : 'border-slate-400/20'
                }`}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-sm font-medium text-ink-secondary"
            >
              Project Details
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about the web app, e-commerce store, or workflow automation you want to build..."
              className={`w-full rounded-xl border bg-navy/85 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-indigoLight focus:outline-none ${
                errors.message ? 'border-rose-400' : 'border-slate-400/20'
              }`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status.state === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
            <span className="text-xs text-ink-muted">
              Direct delivery to {profile.email}
            </span>
          </div>

          {status.text && (
            <p
              role={status.state === 'error' ? 'alert' : 'status'}
              className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
                status.state === 'sent'
                  ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200'
                  : status.state === 'error'
                    ? 'border-rose-400/35 bg-rose-400/10 text-rose-200'
                    : 'border-brand-indigo/35 bg-brand-indigo/10 text-indigo-200'
              }`}
            >
              {status.state === 'sent' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : status.state === 'error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : null}
              <span>{status.text}</span>
            </p>
          )}
        </Motion.form>

        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.06, ease: 'easeOut' }}
          className="glass-card order-2 flex flex-col justify-between p-5 sm:p-7 lg:order-1 lg:col-span-5"
        >
          <div>
            <h3 className="font-display text-lg font-bold text-ink-primary">
              Direct Channels
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Prefer a quick chat or direct email? Reach out through any of the channels below.
            </p>

            <div className="mt-5 space-y-2.5">
              {directChannels.map((channel) => {
                const Icon = channel.icon
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="group flex min-h-[52px] items-center gap-3.5 rounded-xl border border-slate-400/15 bg-navy/70 px-4 py-3 transition hover:border-brand-indigo/50 hover:bg-navy-elevated/90"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-indigo/25 bg-brand-indigo/10 text-brand-indigoLight transition group-hover:border-brand-violet/50 group-hover:text-brand-violet">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-ink-muted">
                        {channel.label}
                      </span>
                      <span className="block break-words text-sm font-medium text-ink-primary">
                        {channel.value}
                      </span>
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-brand-indigo/25 bg-brand-indigo/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-indigoLight">
              Availability
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Available for freelance &amp; remote contract work worldwide (IST timezone).
            </p>
          </div>
        </Motion.div>
      </div>
    </Section>
  )
}
