import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  Fish,
  HeartPulse,
  PawPrint,
  QrCode,
  ShoppingBag,
  Store,
} from 'lucide-react'
import Section from './Section'
import { projects } from '../data'

const filters = [
  { id: 'All', label: 'All Projects' },
  { id: 'E-commerce & Web', label: 'E-commerce & Web' },
  { id: 'MERN Business Apps', label: 'MERN Business Apps' },
]

const projectIcons = {
  fish: Fish,
  store: Store,
  health: HeartPulse,
  bag: ShoppingBag,
  paw: PawPrint,
  calendar: CalendarCheck,
  qr: QrCode,
  tasks: ClipboardList,
}

export default function Projects() {
  const [selected, setSelected] = useState('All')

  const filtered =
    selected === 'All'
      ? projects
      : projects.filter((project) => project.category === selected)

  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title="Production client websites & business applications"
      subtitle="Real e-commerce storefronts, healthcare platforms, marketplaces, and custom MERN business apps delivered for clients in Europe, Australia, and India."
    >
      <div
        className="mb-6 flex flex-wrap gap-2 sm:mb-8"
        role="group"
        aria-label="Filter projects by category"
      >
        {filters.map((filter) => {
          const isActive = selected === filter.id
          const count =
            filter.id === 'All'
              ? projects.length
              : projects.filter((p) => p.category === filter.id).length

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(filter.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                isActive
                  ? 'border-brand-indigo bg-brand-indigoStrong text-white shadow-glow'
                  : 'border-slate-400/20 bg-navy-surface/80 text-ink-secondary hover:border-brand-violet/50 hover:text-ink-primary'
              }`}
            >
              {filter.label}
              <span
                className={`rounded-md px-1.5 py-0.5 text-xs ${
                  isActive ? 'bg-white/20 text-white' : 'bg-navy-elevated text-ink-muted'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => {
          const Icon = projectIcons[project.icon] || Store

          return (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.03, ease: 'easeOut' }}
              className="glass-card group flex flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-brand-indigo/45"
            >
              {project.image ? (
                <div className="relative overflow-hidden border-b border-slate-400/15 bg-navy-elevated">
                  <div
                    className="flex items-center gap-1.5 border-b border-slate-400/10 bg-navy/80 px-3 py-1.5"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-slate-500/60" />
                    <span className="h-2 w-2 rounded-full bg-slate-500/60" />
                    <span className="h-2 w-2 rounded-full bg-slate-500/60" />
                    <span className="ml-1.5 truncate text-[11px] font-medium text-ink-muted">
                      {project.url?.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div
                  className={`relative flex h-32 items-center gap-3.5 overflow-hidden border-b border-slate-400/15 bg-gradient-to-br ${project.accent} p-4 sm:h-36 sm:p-5`}
                >
                  <div className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-navy/75 text-brand-indigoLight shadow-glass backdrop-blur-md">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="relative min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-indigo-200">
                      {project.category}
                    </p>
                    <p className="mt-0.5 truncate font-display text-sm font-bold text-ink-primary sm:text-base">
                      {project.domain}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-indigo/30 bg-brand-indigo/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                    {project.kind}
                  </span>
                  {project.url && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-cyan">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
                      Live
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 font-display text-lg font-bold text-ink-primary">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.description}
                </p>

                <ul className="mt-3.5 space-y-1.5 border-t border-slate-400/10 pt-3.5 text-xs text-ink-secondary">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-violet"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  className="mt-4 flex flex-wrap gap-1.5"
                  aria-label={`${project.title} technologies`}
                >
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-slate-400/15 bg-navy/70 px-2.5 py-1 text-xs font-medium text-ink-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-brand-indigo/35 bg-brand-indigo/10 px-4 py-2 text-sm font-semibold text-indigo-200 transition hover:border-brand-indigo hover:bg-brand-indigoStrong hover:text-white"
                    >
                      Visit Live Site
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href="#contact-form"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-400/20 bg-navy-elevated/80 px-4 py-2 text-sm font-semibold text-ink-secondary transition hover:border-brand-violet/50 hover:text-ink-primary"
                    >
                      Build a Similar App
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Motion.article>
          )
        })}
      </div>
    </Section>
  )
}
