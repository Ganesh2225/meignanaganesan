import { useState } from 'react'
import { Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

const Contact = () => {
  const [submitState, setSubmitState] = useState('idle')
  const [senderName, setSenderName] = useState('')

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
      form.reset()
      return
    }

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
            <address className="mt-6 space-y-5 not-italic">
              {details.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                        {item.label}
                      </p>
                      <a
                        href={item.href}
                        className="mt-1 block max-w-full font-medium text-ink underline decoration-line underline-offset-4 [overflow-wrap:anywhere] hover:text-spruce hover:decoration-spruce"
                        {...(item.external
                          ? { target: '_blank', rel: 'me noopener noreferrer' }
                          : {})}
                      >
                        {item.value}
                        {item.external ? (
                          <span className="sr-only"> (opens in a new tab)</span>
                        ) : null}
                      </a>
                    </div>
                  </div>
                )
              })}
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-ink">{profile.location}</p>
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
                <span className="sr-only">PDF</span>
              </a>
              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-spruce hover:text-spruce"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chat on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

        <form
          data-animate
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
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  disabled={isSubmitting}
                  className="w-full rounded-lg border border-line bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted/70 disabled:opacity-70"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@email.com"
                  disabled={isSubmitting}
                  className="w-full rounded-lg border border-line bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted/70 disabled:opacity-70"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me a little about what you need."
                  disabled={isSubmitting}
                  className="w-full resize-y rounded-lg border border-line bg-paper px-3 py-3 text-base text-ink outline-none placeholder:text-muted/70 disabled:opacity-70"
                />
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
                <p role="status" className="text-sm leading-relaxed text-spruce">
                  Thanks{senderName ? `, ${senderName}` : ''}. Your message was sent. I will get back to you soon.
                </p>
              ) : null}
              {submitState === 'error' ? (
                <p role="alert" className="text-sm leading-relaxed text-ink">
                  The message could not be sent from this page. Please email{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-spruce underline decoration-spruce/40 underline-offset-4 hover:decoration-spruce"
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
