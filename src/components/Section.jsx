import { motion as Motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, subtitle, children, className = '' }) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 border-t border-slate-400/10 py-12 sm:py-20 ${className}`}
    >
      <div className="shell">
        {(eyebrow || title || subtitle) && (
          <Motion.header
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="mb-8 max-w-2xl sm:mb-12"
          >
            {eyebrow && (
              <p className="mb-2.5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-indigoLight">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-violet" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:mt-3 sm:text-base">
                {subtitle}
              </p>
            )}
          </Motion.header>
        )}
        {children}
      </div>
    </section>
  )
}
