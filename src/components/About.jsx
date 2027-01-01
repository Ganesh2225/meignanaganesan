import { motion as Motion } from 'framer-motion'
import { Briefcase, Clock, Globe, Languages, MapPin } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

const facts = [
  { label: 'Current Role', value: `${profile.role} at ${profile.company}`, icon: Briefcase },
  { label: 'Location', value: profile.location, icon: MapPin },
  { label: 'Collaboration', value: 'Remote · International Clients (US, UK, EU, AU)', icon: Globe },
  { label: 'Languages', value: profile.languages, icon: Languages },
  { label: 'Availability', value: 'Hourly & project-based freelance engagements', icon: Clock },
]

const About = () => {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineering web products built for business growth."
      description="Three years of hands-on full-stack experience delivering responsive web applications, e-commerce storefronts, and operational dashboards."
    >
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(19rem,0.75fr)] lg:gap-8">
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-card flex flex-col justify-between p-6 sm:p-8"
        >
          <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
            <p>
              I&apos;m <strong className="font-semibold text-ink-primary">Meignanaganesan S</strong>, a
              Full-Stack Developer, AI Automation Specialist, and Web Developer with 3+ years of
              experience building production web applications and e-commerce stores using React.js,
              Next.js, Node.js, Express.js, PHP, WordPress, and Shopify.
            </p>
            <p>
              At <strong className="font-semibold text-ink-primary">ZeroSoft Technologies</strong>,
              I have delivered 6 client websites for businesses in Europe and Australia—including a
              Shopify storefront with 1,500+ products across 80+ collections—while integrating REST
              APIs across MySQL and MongoDB and tuning every build for responsive UX, speed, and SEO.
            </p>
            <p>
              Previously at <strong className="font-semibold text-ink-primary">Digisailor</strong>,
              I engineered MERN stack business applications spanning healthcare appointment booking,
              QR-code attendance and invoicing, and electronics task and inventory tracking. Today I
              pair full-stack engineering with practical AI integrations and automation to help
              clients move faster.
            </p>
          </div>
        </Motion.div>

        <Motion.aside
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="glass-card p-6 sm:p-7"
        >
          <h3 className="font-display text-lg font-bold text-ink-primary">Quick Profile</h3>
          <dl className="mt-5 space-y-4">
            {facts.map((fact) => {
              const Icon = fact.icon
              return (
                <div key={fact.label} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-indigo/30 bg-brand-indigo/15 text-brand-cyan">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-ink-primary">{fact.value}</dd>
                  </div>
                </div>
              )
            })}
          </dl>
        </Motion.aside>
      </div>
    </Section>
  )
}

export default About
