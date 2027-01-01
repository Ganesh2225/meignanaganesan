import { motion as Motion } from 'framer-motion'
import { Bot, Cloud, Database, Monitor, Server, Workflow } from 'lucide-react'
import Section from './Section'
import { skillGroups } from '../data'

const icons = {
  monitor: Monitor,
  server: Server,
  database: Database,
  cloud: Cloud,
  bot: Bot,
}

const accentStyles = {
  indigo: 'border-brand-indigo/30 bg-brand-indigo/15 text-brand-indigoLight',
  violet: 'border-brand-violet/30 bg-brand-violet/15 text-brand-violet',
  cyan: 'border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyan',
}

const Skills = () => {
  return (
    <Section
      id="skills"
      eyebrow="Skills & Stack"
      title="Technologies I ship production work with."
      description="Organized across frontend, backend, databases, cloud/CMS platforms, and AI workflow automation."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, idx) => {
          const Icon = icons[group.icon] || Monitor
          return (
            <Motion.article
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
              className="glass-card flex flex-col p-6 transition-colors hover:border-brand-cyan/40"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accentStyles[group.accent] || accentStyles.indigo}`}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink-primary">{group.title}</h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-slate-400/20 bg-navy-elevated px-3 py-1.5 text-sm font-medium text-ink-secondary transition hover:border-brand-violet/45 hover:text-ink-primary"
                  >
                    {item === 'n8n (workflow automation)' ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Workflow size={15} className="shrink-0 text-brand-cyan" aria-hidden="true" />
                        {item}
                      </span>
                    ) : (
                      item
                    )}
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

export default Skills
