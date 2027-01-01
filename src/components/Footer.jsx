import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-slate-400/10 bg-navy-surface/60 py-10">
      <div className="shell flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold text-ink-primary">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {profile.title} · © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-secondary" aria-label="Footer links">
          <a
            href="#services"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 transition hover:text-brand-indigoLight"
          >
            Services
          </a>
          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 transition hover:text-brand-indigoLight"
          >
            Projects
          </a>
          <a
            href="#ai-automation"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 transition hover:text-brand-indigoLight"
          >
            AI Automation
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-lg px-2.5 transition hover:text-brand-indigoLight"
          >
            Resume
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/15 bg-navy/70 text-ink-secondary transition hover:border-brand-indigo/50 hover:text-brand-indigoLight"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/15 bg-navy/70 text-ink-secondary transition hover:border-brand-indigo/50 hover:text-brand-indigoLight"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/15 bg-navy/70 text-ink-secondary transition hover:border-brand-violet/50 hover:text-brand-violet"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  )
}
