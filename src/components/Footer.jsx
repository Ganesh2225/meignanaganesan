import { profile } from '../data'

const Footer = () => {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell flex flex-col gap-6 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg font-medium text-ink">{profile.name}</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
            Full Stack Developer at {profile.company}. {profile.location}.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
          <a
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2.5 text-ink underline decoration-line underline-offset-4 transition hover:text-spruce hover:decoration-spruce"
            href="#projects"
          >
            Projects
          </a>
          <a
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2.5 text-ink underline decoration-line underline-offset-4 transition hover:text-spruce hover:decoration-spruce"
            href="#contact"
          >
            Contact
          </a>
          <a
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2.5 text-ink underline decoration-line underline-offset-4 transition hover:text-spruce hover:decoration-spruce"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2.5 text-ink underline decoration-line underline-offset-4 transition hover:text-spruce hover:decoration-spruce"
            href={profile.resume}
            download="Meignanaganesan_S_Resume.pdf"
          >
            Resume
            <span className="sr-only"> PDF</span>
          </a>
        </nav>
      </div>
      <div className="shell border-t border-line py-4 text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
