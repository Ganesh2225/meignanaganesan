import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Download,
  ExternalLink,
  Mail,
  MapPin,
} from 'lucide-react'
import { profile, projects, stats } from '../data'

const showcasePreviews = [
  {
    title: 'Reef Haven',
    tag: 'Shopify · 1,500+ Products',
    image: '/projects/reef-haven.webp',
    alt: 'Reef Haven Australian aquarium Shopify store preview',
    url: 'https://reefhaven.com.au/',
  },
  {
    title: 'bagobag.com',
    tag: 'B2B E-commerce · Europe',
    image: '/projects/bagobag.webp',
    alt: 'bagobag.com B2B custom printed bags storefront preview',
    url: 'https://bagobag.com/',
  },
  {
    title: 'co.health',
    tag: 'Healthcare Platform',
    image: '/projects/co-health.webp',
    alt: 'co.health digital healthcare directory preview',
    url: 'https://co.health/',
  },
  {
    title: 'freshisbest.com',
    tag: 'WordPress · WooCommerce',
    image: '/projects/fresh-is-best.webp',
    alt: 'freshisbest.com pet food WooCommerce storefront preview',
    url: 'https://freshisbest.com/',
  },
]

export default function Hero() {
  const [featured, ...secondary] = showcasePreviews

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-12 pt-8 sm:pb-20 sm:pt-16"
    >
      <div
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-indigo/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-brand-violet/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-indigo/35 bg-brand-indigo/10 px-3.5 py-1.5 text-xs font-medium text-indigo-200">
              <span className="h-2 w-2 rounded-full bg-brand-cyan" aria-hidden="true" />
              {profile.availability}
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-ink-secondary sm:mt-5 sm:text-base">
              <span className="text-ink-primary">{profile.name}</span>
              <span className="text-brand-violet" aria-hidden="true">·</span>
              <span className="bg-gradient-to-r from-brand-indigoLight to-brand-violet bg-clip-text text-transparent">
                {profile.title}
              </span>
            </p>

            <h1 className="mt-2.5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink-primary sm:text-5xl lg:text-[3.1rem]">
              {profile.heroHeading}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:mt-5 sm:text-lg">
              {profile.headline}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a href="#contact-form" className="btn-primary w-full sm:w-auto">
                Hire Me
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#projects" className="btn-secondary w-full sm:w-auto">
                View Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary w-full sm:w-auto">
                <Mail className="h-4 w-4 text-brand-indigoLight" aria-hidden="true" />
                Contact
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-400/15 bg-navy-surface/70 px-4 py-2.5 text-sm font-medium text-ink-secondary transition hover:border-brand-violet/40 hover:text-ink-primary sm:w-auto"
              >
                <Download className="h-4 w-4 text-brand-violet" aria-hidden="true" />
                Resume
              </a>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:mt-8 sm:max-w-lg sm:gap-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-400/15 bg-navy-surface/80 px-3 py-2.5 sm:px-3.5 sm:py-3"
                >
                  <p className="font-display text-base font-bold text-ink-primary sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-muted sm:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden p-4 sm:p-5">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-brand-indigo/25 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between gap-2 pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-brand-indigoLight">
                  <Briefcase className="h-3.5 w-3.5 text-brand-violet" aria-hidden="true" />
                  Selected Client Work
                </span>
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-ink-secondary transition hover:text-brand-indigoLight"
                >
                  All {projects.length} projects
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <a
                href={featured.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-xl border border-slate-400/20 bg-navy-elevated"
              >
                <div className="flex items-center justify-between border-b border-slate-400/15 bg-navy/85 px-3 py-1.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                    <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                    <span className="h-2 w-2 rounded-full bg-slate-500/70" />
                  </div>
                  <span className="text-[11px] font-medium text-ink-muted">
                    {featured.title} · {featured.tag}
                  </span>
                  <ExternalLink className="h-3 w-3 text-brand-indigoLight transition group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <img
                  src={featured.image}
                  alt={featured.alt}
                  width={800}
                  height={500}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </a>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {secondary.map((item) => (
                  <a
                    key={item.title}
                    href="#projects"
                    className="group overflow-hidden rounded-lg border border-slate-400/15 bg-navy-elevated/80 transition hover:border-brand-indigo/50"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={800}
                      height={500}
                      loading="eager"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                    <p className="truncate px-2 py-1.5 text-[11px] font-semibold text-ink-secondary group-hover:text-ink-primary">
                      {item.title}
                    </p>
                  </a>
                ))}
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/10 pt-3 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-violet" aria-hidden="true" />
                  Remote · IST (EU, UK, AU &amp; US friendly)
                </span>
                <span className="font-medium text-ink-secondary">
                  {profile.company}
                </span>
              </div>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  )
}
