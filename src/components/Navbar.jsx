import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Code2,
  FolderKanban,
  Layers,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react'
import { profile } from '../data'

const navLinks = [
  { label: 'About', href: '#about', icon: User },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Projects', href: '#projects', icon: FolderKanban },
  { label: 'Skills', href: '#skills', icon: Code2 },
  { label: 'Services', href: '#services', icon: Layers },
  { label: 'Contact', href: '#contact', icon: Mail },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const menuBtnRef = useRef(null)
  const drawerRef = useRef(null)

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) {
          setActive(`#${visible.target.id}`)
        }
      },
      { rootMargin: '-88px 0px -65% 0px', threshold: [0, 0.15, 0.35] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const drawer = drawerRef.current
    const focusables = drawer?.querySelectorAll('a, button')
    focusables?.[0]?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuBtnRef.current?.focus()
        return
      }
      if (event.key === 'Tab' && focusables?.length) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-400/15 bg-navy/85 backdrop-blur-xl">
      <div className="shell flex items-center justify-between gap-3 py-3">
        <a
          href="#home"
          onClick={close}
          className="flex min-h-[44px] min-w-[44px] items-center gap-3 rounded-xl pr-1"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-indigo via-brand-violet to-brand-cyan font-display text-sm font-extrabold text-white shadow-glow"
          >
            MS
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-bold tracking-tight text-ink-primary sm:text-base">
              {profile.name}
            </span>
            <span className="hidden text-xs text-ink-muted sm:block">
              Full-Stack &amp; AI Developer
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-indigo/15 text-ink-primary'
                    : 'text-ink-secondary hover:bg-white/5 hover:text-ink-primary'
                }`}
              >
                {link.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-gradient-to-r from-brand-indigo to-brand-cyan"
                  />
                ) : null}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" onClick={close} className="btn-primary shrink-0 whitespace-nowrap px-3.5 sm:px-4">
            Hire Me
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-400/20 bg-navy-surface text-ink-primary transition hover:border-brand-cyan/60 lg:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <Motion.div
            ref={drawerRef}
            id="site-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-400/15 bg-navy/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="shell flex flex-col gap-1 py-4" aria-label="Mobile">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = active === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={close}
                    className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-base font-medium transition ${
                      isActive
                        ? 'bg-brand-indigo/20 text-ink-primary'
                        : 'text-ink-secondary hover:bg-white/5 hover:text-ink-primary'
                    }`}
                  >
                    <Icon size={18} className="text-brand-cyan" aria-hidden="true" />
                    {link.label}
                  </a>
                )
              })}
              <a
                href={profile.resume}
                download="Meignanaganesan_S_Resume.pdf"
                onClick={close}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl border border-brand-violet/35 bg-brand-violet/10 px-4 py-2.5 text-sm font-semibold text-brand-violet transition hover:bg-brand-violet/20"
              >
                Download Resume
                <span className="sr-only"> PDF</span>
              </a>
            </nav>
          </Motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
