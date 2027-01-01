import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#ai-automation', label: 'AI Automation' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggleRef = useRef(null)

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((sec) => observer.observe(sec))
    const onScroll = () => {
      if (window.scrollY < 180) setActive('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-400/10 bg-navy/85 backdrop-blur-xl">
      <div className="shell flex min-h-[4.25rem] items-center justify-between gap-3 py-2">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-2.5 font-display text-sm font-bold tracking-tight text-ink-primary transition hover:text-brand-indigoLight sm:text-base"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-indigoStrong to-brand-violet text-xs font-extrabold text-white shadow-glow"
            aria-hidden="true"
          >
            MS
          </span>
          <span className="leading-tight">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {links.map((link) => {
            const isCurrent = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isCurrent
                    ? 'text-white'
                    : 'text-ink-secondary hover:bg-slate-400/10 hover:text-ink-primary'
                }`}
              >
                {isCurrent && (
                  <Motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-brand-indigo/35 bg-brand-indigo/15"
                    aria-hidden="true"
                  />
                )}
                {link.label}
              </a>
            )
          })}
          <a href="#contact-form" className="btn-primary ml-2.5 px-4 py-2 text-sm">
            Hire Me
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a href="#contact-form" className="btn-primary px-3.5 py-2 text-xs">
            Hire Me
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/20 bg-navy-elevated/90 text-ink-primary transition hover:border-brand-violet/60"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <Motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-t border-slate-400/10 bg-navy-surface shadow-glass backdrop-blur-xl lg:hidden"
          >
            <div className="shell flex flex-col gap-1 py-3">
              {links.map((link) => {
                const isCurrent = active === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition ${
                      isCurrent
                        ? 'bg-brand-indigo/15 text-white'
                        : 'text-ink-secondary hover:bg-slate-400/10 hover:text-ink-primary'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="#contact-form"
                onClick={closeMenu}
                className="btn-primary mt-2 w-full justify-center"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
