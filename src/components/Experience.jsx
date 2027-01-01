import { motion as Motion } from 'framer-motion'
import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react'
import Section from './Section'
import { education, experience } from '../data'

const Experience = () => {
  return (
    <Section
      id="experience"
      eyebrow="Experience & Education"
      title="Proven delivery across agencies, e-commerce, and MERN apps."
      description="Real production roles and academic foundations—no inflated metrics."
    >
      <ol className="relative space-y-6 border-l border-slate-400/20 pl-6 sm:pl-9">
        {experience.map((job, idx) => (
          <Motion.li
            key={`${job.company}-${job.period}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[1.95rem] top-7 h-3.5 w-3.5 rounded-full border-2 sm:-left-[2.7rem] ${
                job.current
                  ? 'border-brand-cyan bg-brand-cyan shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                  : 'border-brand-violet bg-navy'
              }`}
            />
            <article className="glass-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-indigo/30 bg-brand-indigo/15 text-brand-violet">
                    <Briefcase size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 text-base font-medium text-brand-cyan">{job.company}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-slate-400/20 bg-navy-elevated px-3 py-1 text-xs font-semibold text-ink-secondary">
                    {job.period}
                  </span>
                  {job.current ? (
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                      Current
                    </span>
                  ) : null}
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-1 shrink-0 text-brand-indigoLight"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Motion.li>
        ))}
      </ol>

      <div className="mt-12">
        <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-bold text-ink-primary">
          <GraduationCap size={22} className="text-brand-cyan" aria-hidden="true" />
          Education
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {education.map((item) => (
            <div key={item.credential} className="glass-card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-violet">
                {item.period}
              </p>
              <h4 className="mt-2 font-display text-lg font-bold leading-snug text-ink-primary">
                {item.credential}
              </h4>
              <p className="mt-1.5 text-sm text-ink-secondary">{item.institution}</p>
              <p className="mt-4 inline-flex rounded-lg border border-brand-cyan/30 bg-brand-cyan/10 px-2.5 py-1 text-xs font-semibold text-brand-cyan">
                Score: {item.score}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default Experience
