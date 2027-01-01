import { motion as Motion } from 'framer-motion'
import { ArrowRight, Bot, CheckCircle2, Cpu, Sparkles, Workflow } from 'lucide-react'
import Section from './Section'
import { aiCapabilities } from '../data'

const iconMap = {
  workflow: Workflow,
  cpu: Cpu,
  bot: Bot,
}

export default function AiAutomation() {
  return (
    <Section
      id="ai-automation"
      eyebrow="AI Automation"
      title="Practical workflow automation & AI integrations"
      subtitle="Available as standalone automation builds or integrated directly into your web application—using n8n, AI APIs, and custom web assistants to cut repetitive manual tasks."
    >
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        {aiCapabilities.map((item, index) => {
          const Icon = iconMap[item.icon] || Workflow
          return (
            <Motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
              className="glass-card flex flex-col border-brand-indigo/20 p-5 transition hover:border-brand-violet/50 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-violet/35 bg-brand-violet/15 text-brand-violet">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-ink-primary sm:text-lg">
                  {item.title}
                </h3>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                {item.summary}
              </p>

              <ul className="mt-4 flex-1 space-y-2 border-t border-slate-400/10 pt-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {item.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-indigoLight"
                      aria-hidden="true"
                    />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </Motion.article>
          )
        })}
      </div>

      <Motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-indigo/30 bg-gradient-to-r from-brand-indigo/15 via-navy-surface/90 to-brand-violet/15 p-5 sm:mt-8 sm:flex-row sm:items-center sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-indigoStrong/30 text-brand-indigoLight">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-ink-primary sm:text-lg">
              Have a repetitive workflow you want automated?
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">
              Share the tools you already use and I will outline a clean n8n or AI API integration tailored to your process.
            </p>
          </div>
        </div>
        <a href="#contact-form" className="btn-primary w-full shrink-0 sm:w-auto">
          Discuss Automation
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Motion.div>
    </Section>
  )
}
