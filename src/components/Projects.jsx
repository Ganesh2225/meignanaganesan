import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardList,
  Fish,
  Globe,
  HeartPulse,
  PawPrint,
  QrCode,
  ShoppingBag,
  Store,
} from 'lucide-react'
import Section from './Section'
import { projects } from '../data'

const icons = {
  fish: Fish,
  store: Store,
  health: HeartPulse,
  bag: ShoppingBag,
  paw: PawPrint,
  calendar: CalendarCheck,
  qr: QrCode,
  tasks: ClipboardList,
}

const categories = ['All', 'E-commerce & Web', 'MERN Business Apps']

const Projects = () => {
  const [selected, setSelected] = useState('All')

  const visibleProjects =
    selected === 'All'
      ? projects
      : projects.filter((project) => project.category === selected)

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Real client websites and production business applications."
      description="All 8 projects delivered across e-commerce storefronts, healthcare platforms, marketplaces, and internal MERN operations."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {categories.map((cat) => {
          const active = selected === cat
          const count =
            cat === 'All'
              ? projects.length
              : projects.filter((p) => p.category === cat).length
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(cat)}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-brand-indigo bg-brand-indigoStrong text-white shadow-glow'
                  : 'border-slate-400/20 bg-navy-surface text-ink-secondary hover:border-brand-cyan/50 hover:text-ink-primary'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-xs ${
                  active ? 'bg-navy/50 text-white' : 'bg-navy-elevated text-ink-muted'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => {
          const Icon = icons[project.icon] || Globe
          return (
            <Motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card group flex h-full flex-col overflow-hidden transition-colors hover:border-brand-indigo/40"
            >
              {project.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-400/15 bg-navy-elevated">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200/20 bg-navy/85 px-3 py-1 text-xs font-semibold text-brand-cyan backdrop-blur-md">
                    <Icon size={13} aria-hidden="true" />
                    {project.kind}
                  </span>
                </div>
              ) : (
                <div
                  className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-slate-400/15 bg-gradient-to-br ${project.accent || 'from-brand-indigo/25 via-brand-violet/15 to-navy-elevated'} p-6`}
                >
                  <div aria-hidden="true" className="grid-pattern absolute inset-0 opacity-60" />
                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/20 bg-navy/80 px-3 py-1 text-xs font-semibold text-brand-cyan">
                      <Icon size={13} aria-hidden="true" />
                      {project.kind}
                    </span>
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-ink-secondary">
                      {project.domain}
                    </span>
                  </div>
                  <div className="relative flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                        {project.title}
                      </p>
                      <p className="mt-1 text-xs font-medium text-ink-secondary">
                        {project.category}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300/20 bg-navy/75 text-brand-violet">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
                    {project.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {project.description}
                </p>

                {project.features?.length ? (
                  <ul className="mt-4 space-y-2 text-xs text-ink-secondary sm:text-sm">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-brand-cyan"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-brand-indigo/30 bg-brand-indigo/15 px-2.5 py-1 text-xs font-medium text-ink-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-auto px-4"
                    >
                      Visit Live Site
                      <span className="sr-only"> {project.title} (opens in a new tab)</span>
                      <ArrowUpRight size={16} className="text-brand-cyan" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-400/20 bg-navy-elevated/70 px-3.5 text-xs font-medium text-ink-muted">
                      Private client business application
                    </span>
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

export default Projects
