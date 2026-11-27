import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, Cpu, GraduationCap, Server } from 'lucide-react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const PILLAR_ICONS = [Server, Cpu, Code2];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Software Engineering Meets"
          highlight="Generative & Agentic AI"
          subtitle={ABOUT_CONTENT.headline}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative & Engineering Profile */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Factual Career Snapshot */}
            <div className="mt-8 grid gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  Current Role
                </div>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  Ecesis Care Pvt. Ltd.
                </p>
                <p className="mt-0.5 text-xs text-slate-400">Jan 2025 – Present</p>
              </div>

              <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Degree
                </div>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  B.Tech in IT
                </p>
                <p className="mt-0.5 text-xs text-slate-400">KTU · 2020 – 2024</p>
              </div>

              <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                  <Award className="h-3.5 w-3.5" />
                  Recognition
                </div>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  Newbie of the Quarter
                </p>
                <p className="mt-0.5 text-xs text-slate-400">Ecesis Care</p>
              </div>
            </div>
          </motion.div>

          {/* Core Engineering Pillars */}
          <div className="space-y-4 lg:col-span-5">
            {ABOUT_CONTENT.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/20 via-violet-500/15 to-cyan-500/20 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                      <span className="mt-3 inline-block rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                        {pillar.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="rounded-2xl border border-blue-500/25 bg-gradient-to-r from-blue-950/60 via-violet-950/40 to-cyan-950/40 px-5 py-4 text-xs text-slate-300"
            >
              <span className="font-mono font-semibold text-cyan-300">Target Roles: </span>
              {PERSONAL_INFO.availability}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

