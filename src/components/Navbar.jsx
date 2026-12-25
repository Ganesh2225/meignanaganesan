import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data'
import { useTheme } from '../hooks/useTheme'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const desktopLinks = navLinks.filter((link) => link.href !== '#contact')

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: [0, 0.15, 0.4] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="shell flex items-center justify-between gap-3 py-2.5">
        <a
          href="#home"
          className="flex min-h-[44px] min-w-[44px] items-center gap-3 rounded-lg py-0.5 pr-1"
          onClick={close}
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#161a17] font-display text-sm text-[#f3f0e8] dark:bg-[#0f5c40] dark:ring-1 dark:ring-[#4ec295]/30"
          >
            MS
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm leading-tight tracking-tight text-ink sm:text-base">
              {profile.name}
            </span>
            <span className="mt-0.5 hidden text-xs text-muted sm:block">
              Full Stack Developer
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {desktopLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? 'location' : undefined}
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-2.5 text-sm font-medium transition hover:bg-paper-deep/60 hover:text-ink ${
                  active === link.href ? 'text-spruce' : 'text-muted'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              aria-current={active === '#contact' ? 'location' : undefined}
              className="btn-primary ml-2 px-4"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-paper-card text-ink transition hover:border-spruce hover:text-spruce"
          >
            {isDark ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-paper-card text-ink transition hover:border-spruce hover:text-spruce lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="site-menu" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <nav className="shell flex flex-col gap-1 py-3" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium transition hover:bg-paper-deep ${
                active === link.href ? 'text-spruce' : 'text-ink'
              }`}
              onClick={close}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download="Meignanaganesan_S_Resume.pdf"
            className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-spruce transition hover:bg-paper-deep"
            onClick={close}
          >
            Download Resume
            <span className="sr-only"> PDF</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
