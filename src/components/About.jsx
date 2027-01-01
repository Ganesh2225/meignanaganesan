import { motion as Motion } from 'framer-motion'
import { Briefcase, Clock, Globe, GraduationCap, MapPin } from 'lucide-react'
import Section from './Section'
import { education, profile } from '../data'

const quickFacts = [
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: Clock, label: 'Experience', value: '3+ Years Production Delivery' },
  { icon: Briefcase, label: 'Current Role', value: `${profile.role}, ${profile.company}` },
  { icon: Globe, label: 'Languages', value: profile.languages },
]

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Reliable full-stack delivery from interface to database"
      subtitle="Focused on clean architecture, responsive UI, technical SEO, and practical automation for international teams."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="glass-card p-5 sm:p-7 lg:col-span-7"
        >
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            I am <strong className="font-semibold text-ink-primary">{profile.name}</strong>, a
            Full-Stack Developer and Web Developer with 3+ years of experience building production web
            applications, e-commerce storefronts, and internal business systems.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            At <strong className="font-semibold text-ink-primary">{profile.company}</strong>, I have
            delivered live websites and e-commerce platforms for clients across Europe and Australia,
            including a 1,500+ product Shopify store for Reef Haven alongside B2B, healthcare,
            marketplace, and WordPress sites. Previously at Digisailor, I built custom MERN stack
            applications for healthcare booking, QR-code attendance and invoicing, and task
            management.
          </p>

          <div className="mt-6 border-t border-slate-400/10 pt-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-indigoLight">
              <GraduationCap className="h-4 w-4 text-brand-violet" aria-hidden="true" />
              Education
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {education.map((edu) => (
                <li
                  key={edu.credential}
                  className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-slate-400/10 bg-navy/60 px-4 py-3 text-sm"
                >
                  <div>
                    <span className="font-semibold text-ink-primary">{edu.credential}</span>
                    <span className="text-ink-muted"> · {edu.institution}</span>
                  </div>
                  <span className="text-xs font-medium text-brand-indigoLight">
                    {edu.period} · {edu.score}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
          className="glass-card p-5 sm:p-7 lg:col-span-5"
        >
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-brand-indigoLight">
            Quick Profile
          </h3>
          <dl className="mt-4 divide-y divide-slate-400/10">
            {quickFacts.map((fact) => {
              const Icon = fact.icon
              return (
                <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-ink-muted">
                    <span
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-indigo/25 bg-brand-indigo/10 text-brand-indigoLight"
                      aria-hidden="true"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {fact.label}
                  </dt>
                  <dd className="mt-1 pl-9 text-sm font-medium text-ink-primary">
                    {fact.value}
                  </dd>
                </div>
              )
            })}
          </dl>
        </Motion.div>
      </div>
    </Section>
  )
}
