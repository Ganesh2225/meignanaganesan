import { motion as Motion } from 'framer-motion'
import { Bot, Cloud, Database, Monitor, Server } from 'lucide-react'
import Section from './Section'
import { skillGroups } from '../data'

const iconMap = {
  monitor: Monitor,
  server: Server,
  database: Database,
  cloud: Cloud,
  bot: Bot,
}

const accentStyles = {
  indigo: 'border-brand-indigo/30 bg-brand-indigo/10 text-brand-indigoLight',
  violet: 'border-brand-violet/30 bg-brand-violet/10 text-brand-violet',
  cyan: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
}

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Stack"
      title="Technologies I build with every day"
      subtitle="Focused on reliable, well-supported frameworks, databases, CMS platforms, and workflow automation tools."
    >
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = iconMap[group.icon] || Monitor
          const badgeClass = accentStyles[group.accent] || accentStyles.indigo

          return (
            <Motion.article
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
              className="glass-card p-5 transition duration-200 hover:border-brand-indigo/40 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${badgeClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-ink-primary">
                  {group.title}
                </h3>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-slate-400/15 bg-navy/75 px-3 py-1.5 text-xs font-medium text-ink-secondary transition hover:border-brand-indigo/45 hover:text-ink-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Motion.article>
          )
        })}
      </div>
    </Section>
  )
}
