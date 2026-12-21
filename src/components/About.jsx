import Section from './Section'
import { profile } from '../data'

const facts = [
  { label: 'Now', value: `${profile.role} at ${profile.company}` },
  { label: 'Based in', value: profile.location },
  { label: 'Languages', value: 'English, Tamil' },
]

const About = () => {
  return (
    <Section id="about" tight>
      <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] lg:gap-12">
        <div data-animate>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
            About
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
            Full stack, from the interface to the database.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Responsive web applications and e-commerce websites, built with the stack I use every day.
          </p>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink sm:text-lg">
            <p>
              I&apos;m a full stack developer with 3+ years of experience building
              responsive web applications and e-commerce websites. I work with
              React.js, Next.js, Node.js, Express.js, PHP, and WordPress, taking
              work from the interface through REST APIs to MySQL and MongoDB.
            </p>
            <p>
              I pay attention to performance, SEO, and version control with Git.
              I&apos;ve delivered client projects for businesses, and I currently
              work as a Full Stack Developer at ZeroSoft Technologies.
            </p>
          </div>
        </div>

        <div
          data-animate
          data-hover="lift"
          className="h-full rounded-2xl border border-line bg-paper-card p-5 shadow-card sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-spruce">
            Focus
          </p>
          <p className="mt-3 font-display text-xl font-medium leading-snug text-ink">
            Interfaces, commerce, APIs, and the databases behind them.
          </p>
          <dl className="mt-5 space-y-3 border-t border-line pt-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-base font-medium text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}

export default About
