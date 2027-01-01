import { motion as Motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import Section from './Section'
import { experience } from '../data'

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Proven track record across client & product teams"
      subtitle="Delivering international e-commerce, business websites, and MERN web applications."
    >
      <div className="relative space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-gradient-to-b before:from-brand-indigo before:via-brand-violet/60 before:to-transparent md:before:block">
        {experience.map((job, index) => (
          <Motion.article
            key={job.company}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
            className="relative md:pl-14"
          >
            <div
              className={`absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-2 md:flex ${
                job.current
                  ? 'border-brand-indigoLight bg-brand-indigoStrong shadow-glow'
                  : 'border-brand-violet bg-navy-elevated'
              }`}
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>

            <div className="glass-card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-ink-primary sm:text-xl">
                      {job.role}
                    </h3>
                    {job.current && (
                      <span className="rounded-full border border-brand-indigo/40 bg-brand-indigo/15 px-2.5 py-0.5 text-xs font-semibold text-indigo-200">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-brand-violet">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    {job.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-navy/70 px-3 py-1.5">
                    <Calendar className="h-3.5 w-3.5 text-brand-indigoLight" aria-hidden="true" />
                    {job.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-navy/70 px-3 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-brand-violet" aria-hidden="true" />
                    {job.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-t border-slate-400/10 pt-4 text-sm leading-relaxed text-ink-secondary">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigoLight"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Motion.article>
        ))}
      </div>
    </Section>
  )
}
