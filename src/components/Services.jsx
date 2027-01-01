import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  Globe,
  Layers,
  LayoutDashboard,
  Server,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import Section from './Section'
import { services } from '../data'

const iconMap = {
  layers: Layers,
  globe: Globe,
  'shopping-bag': ShoppingBag,
  'layout-dashboard': LayoutDashboard,
  server: Server,
  sparkles: Sparkles,
}

export default function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="Business problems solved with clean engineering"
      subtitle="Every engagement is scoped around business outcomes—faster launches, clearer conversion flows, and less manual busywork."
    >
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon] || Layers
          const isAiLink = service.ctaHref === '#ai-automation'

          return (
            <Motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
              className="glass-card group flex flex-col p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand-indigo/45 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-indigo/30 bg-brand-indigo/15 text-brand-indigoLight transition group-hover:border-brand-violet/50 group-hover:text-brand-violet">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-ink-primary sm:text-lg">
                  {service.title}
                </h3>
              </div>

              <p className="mt-4 rounded-xl border border-slate-400/10 bg-navy/60 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-indigo-200 sm:text-sm">
                {service.problem}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                {service.solution}
              </p>

              <a
                href={service.ctaHref}
                className={`mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold transition ${
                  isAiLink
                    ? 'text-brand-violet hover:text-indigo-200'
                    : 'text-brand-indigoLight hover:text-white'
                }`}
              >
                {service.ctaLabel}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Motion.article>
          )
        })}
      </div>
    </Section>
  )
}
