import { LayoutDashboard, Server, Zap } from 'lucide-react'
import Section from './Section'
import { services } from '../data'

const icons = {
  apps: LayoutDashboard,
  backend: Server,
  sprints: Zap,
}

const Services = () => {
  return (
    <Section id="services" eyebrow="Services" title="What I Can Build for You">
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.id]
          return (
            <article
              key={service.title}
              data-animate
              data-hover="lift"
              className="rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-spruce-soft text-spruce">
                <Icon size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-medium leading-snug text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {service.description}
              </p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export default Services
