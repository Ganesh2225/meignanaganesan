import { motion as Motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Code2, Download, FolderKanban, Globe, Sparkles } from 'lucide-react'
import { profile, stats } from '../data'

const coreStack = ['React', 'Next.js', 'Node.js', 'PHP', 'WordPress', 'Shopify', 'AI Automation']

const Hero = () => {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden border-b border-slate-400/10 py-16 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0 opacity-50" />
        <Motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-indigo/20 blur-3xl"
        />
        <Motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl"
        />
      </div>

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(20rem,0.75fr)] lg:gap-14">
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 sm:text-sm">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
              {profile.availability}
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-4 font-display text-lg font-semibold text-brand-violet sm:text-xl lg:text-2xl">
              {profile.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.headline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#contact" className="btn-primary px-6">
                Hire Me
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#projects" className="btn-secondary px-6">
                <FolderKanban size={18} className="text-brand-cyan" aria-hidden="true" />
                View Projects
              </a>
              <a
                href={profile.resume}
                download="Meignanaganesan_S_Resume.pdf"
                className="btn-secondary px-5"
              >
                <Download size={18} className="text-brand-violet" aria-hidden="true" />
                Download Resume
                <span className="sr-only"> PDF</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card px-4 py-4">
                  <p className="font-display text-2xl font-bold text-ink-primary">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </Motion.div>

          <Motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="glass-card relative overflow-hidden p-6 sm:p-7"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-indigo via-brand-violet to-brand-cyan"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyan">
                <Sparkles size={15} aria-hidden="true" />
                Current Role
              </span>
              <span className="rounded-full border border-slate-400/20 bg-navy-elevated px-3 py-1 text-xs font-medium text-ink-secondary">
                {profile.period}
              </span>
            </div>

            <p className="mt-5 font-display text-2xl font-bold text-ink-primary">{profile.role}</p>
            <p className="mt-1 text-base font-medium text-brand-violet">{profile.company}</p>

            <ul className="mt-5 space-y-3 border-t border-slate-400/15 pt-5 text-sm text-ink-secondary">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>Delivered production web &amp; e-commerce sites for clients in Europe &amp; Australia.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe size={17} className="mt-0.5 shrink-0 text-brand-violet" aria-hidden="true" />
                <span>Remote collaboration across international time zones (based in India, IST).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Code2 size={17} className="mt-0.5 shrink-0 text-brand-indigoLight" aria-hidden="true" />
                <span>Clean React, Next.js, Node.js, PHP, WordPress &amp; AI workflow delivery.</span>
              </li>
            </ul>

            <div className="mt-6 border-t border-slate-400/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Core Stack
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {coreStack.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-slate-400/20 bg-navy-elevated px-2.5 py-1 text-xs font-medium text-ink-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Motion.aside>
        </div>
      </div>
    </section>
  )
}

export default Hero
