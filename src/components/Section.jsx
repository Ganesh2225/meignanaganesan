import { motion as Motion } from 'framer-motion'

const Section = ({ id, eyebrow, title, description, children, className = '' }) => {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-24 ${className}`}>
      <div className="shell">
        {title ? (
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mb-10 max-w-2xl sm:mb-14"
          >
            {eyebrow ? (
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-cyan">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {description}
              </p>
            ) : null}
          </Motion.div>
        ) : null}
        {children}
      </div>
    </section>
  )
}

export default Section
