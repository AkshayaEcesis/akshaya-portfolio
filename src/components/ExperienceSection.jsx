import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin, Sparkles, Zap } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Production Engineering &"
          highlight="Automation Impact"
          subtitle="Hands-on software development, REST API integration, automation engineering, and production system ownership."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-2.5 top-2 w-[2px] bg-gradient-to-b from-cyan-400 via-violet-500 to-blue-600/20 sm:left-4"
          />

          {EXPERIENCE.map((exp) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55 }}
              className="relative"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#040714] shadow-[0_0_16px_rgba(34,211,238,0.85)] sm:-left-[32px]"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10">
                {/* Role & Company Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      Active Engineering Role
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-cyan-300 sm:text-lg">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 text-xs text-slate-300 sm:text-sm md:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-900/70 px-3.5 py-1.5 font-mono text-xs text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-violet-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {exp.summary}
                </p>

                {/* Prominent Smart Entry Achievement Spotlight */}
                <div className="relative mt-7 overflow-hidden rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-blue-950/70 via-[#0C1538]/90 to-violet-950/70 p-5 shadow-[0_0_40px_-14px_rgba(34,211,238,0.35)] sm:p-6">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl" />

                  <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
                        <Zap className="h-3.5 w-3.5 text-cyan-300" />
                        Featured Engineering Achievement
                      </div>
                      <h4 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.spotlight.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                        {exp.spotlight.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.spotlight.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-cyan-400/25 bg-[#050A1F]/80 px-2.5 py-1 font-mono text-xs text-cyan-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid shrink-0 grid-cols-2 gap-3 sm:gap-4">
                      {exp.spotlight.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl border border-cyan-400/30 bg-[#050A1F]/90 px-4 py-4 text-center"
                        >
                          <div className="font-display text-2xl font-bold text-gradient-ai sm:text-3xl">
                            {metric.value}
                          </div>
                          <div className="mt-1 text-[11px] font-medium leading-tight text-slate-300">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Full Contributions Grid */}
                <div className="mt-7">
                  <h4 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                    Key Engineering Contributions
                  </h4>
                  <div className="grid gap-3.5 md:grid-cols-2">
                    {exp.contributions.map((item, index) => (
                      <motion.div
                        key={item.category}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.35, delay: index * 0.04 }}
                        className={`flex items-start gap-3 rounded-2xl border p-4 transition-colors ${
                          item.featured
                            ? 'border-cyan-400/30 bg-cyan-950/20'
                            : 'border-slate-800/80 bg-slate-950/50 hover:border-slate-700'
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <div>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-violet-300">
                            {item.category}
                          </span>
                          <p className="mt-1 text-sm leading-relaxed text-slate-300">
                            {item.text}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

