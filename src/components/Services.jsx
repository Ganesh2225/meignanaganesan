import { motion as Motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Globe,
  Layers,
  LayoutDashboard,
  Server,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import Section from './Section'
import { services } from '../data'

const icons = {
  layers: Layers,
  globe: Globe,
  'shopping-bag': ShoppingBag,
  'layout-dashboard': LayoutDashboard,
  server: Server,
  sparkles: Sparkles,
}

const Services = () => {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="How I help businesses launch, scale, and automate."
      description="Clear business outcomes across full-stack engineering, e-commerce, internal tools, and AI integrations."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => {
          const Icon = icons[service.icon] || Layers
          return (
            <Motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-card flex h-full flex-col p-6 transition-colors hover:border-brand-indigo/45"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-indigo/35 bg-brand-indigo/15 text-brand-cyan">
                <Icon size={20} aria-hidden="true" />
              </span>

              <h3 className="mt-5 font-display text-xl font-bold text-ink-primary">
                {service.title}
              </h3>

              <p className="mt-2 text-sm font-semibold text-brand-violet">{service.outcome}</p>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {service.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-400/15 pt-4 text-xs text-ink-secondary">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={14} className="shrink-0 text-brand-cyan" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-6 inline-flex min-h-[44px] min-w-[44px] items-center gap-2 self-start rounded-xl px-1 text-sm font-semibold text-brand-cyan transition hover:text-ink-primary"
              >
                Discuss this service
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Motion.article>
          )
        })}
      </div>
    </Section>
  )
}

export default Services
