import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { profile } from '../data'

const footerNav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'GitHub', href: profile.github, icon: Github, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin, external: true },
  { label: 'WhatsApp', href: profile.whatsappHref, icon: MessageCircle, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail, external: false },
]

const Footer = () => {
  return (
    <footer className="border-t border-slate-400/15 bg-navy-surface/70">
      <div className="shell flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-ink-primary">{profile.name}</p>
          <p className="mt-1 max-w-md text-sm text-ink-secondary">
            Full-Stack Developer, AI Automation Specialist &amp; Web Developer · Remote (IST)
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-1">
          {footerNav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium text-ink-secondary transition hover:bg-white/5 hover:text-ink-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-400/20 bg-navy-elevated text-ink-secondary transition hover:border-brand-cyan/60 hover:text-brand-cyan"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-slate-400/15 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a
          href={profile.resume}
          download="Meignanaganesan_S_Resume.pdf"
          className="inline-flex min-h-[44px] items-center text-xs font-medium text-ink-secondary underline decoration-slate-500 underline-offset-4 transition hover:text-brand-cyan"
        >
          Download Resume (PDF)
        </a>
      </div>
    </footer>
  )
}

export default Footer
