import { motion } from 'framer-motion';
import { Award, BadgeCheck, BookOpen, Calendar, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education, Certifications & Recognition"
          title="Academic Foundation &"
          highlight="Continuous Upskilling"
          subtitle="Formal engineering education, specialized Generative AI training, and workplace recognition for rapid execution and ownership."
        />

        {/* Achievement Spotlight + Education */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Achievements Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-5"
          >
            {ACHIEVEMENTS.map((achievement, idx) => (
              <div
                key={achievement.title}
                className={`glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  idx === 0
                    ? 'border-amber-400/30 bg-gradient-to-br from-amber-950/25 via-[#0B122C]/90 to-violet-950/35'
                    : ''
                }`}
              >
                {idx === 0 && (
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/15 blur-2xl" />
                )}

                <div className="relative flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                      idx === 0
                        ? 'border-amber-400/40 bg-amber-500/15 text-amber-300 shadow-[0_0_24px_-6px_rgba(251,191,36,0.5)]'
                        : 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300'
                    }`}
                  >
                    {idx === 0 ? <Trophy className="h-6 w-6" /> : <Award className="h-6 w-6" />}
                  </div>

                  <div>
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        idx === 0 ? 'text-amber-300' : 'text-cyan-300'
                      }`}
                    >
                      {idx === 0 ? 'Award & Recognition' : 'Community & Volunteering'}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {achievement.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-300">{achievement.organization}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {achievement.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {achievement.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3 border-b border-slate-800/80 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">Education</h3>
                <p className="text-xs text-slate-400">Academic Background</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="relative rounded-2xl border border-slate-800/90 bg-slate-950/55 p-5 transition-colors hover:border-blue-400/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                        {idx === 0 ? 'Undergraduate Degree' : 'Pre-University'}
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-white">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-violet-300">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-slate-200">
                        <Calendar className="h-3 w-3 text-cyan-400" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-slate-500" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{edu.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Certifications & Workshops Grid */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 glass-card rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Certifications &amp; Technical Workshops
                </h3>
                <p className="text-xs text-slate-400">
                  Verified courses, internships, and IIT / NIT technical workshops
                </p>
              </div>
            </div>
            <span className="rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-300">
              {CERTIFICATIONS.length} Credentials
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className={`group rounded-2xl border p-4 transition-all hover:-translate-y-0.5 ${
                  cert.highlight
                    ? 'border-cyan-400/30 bg-gradient-to-br from-blue-950/40 to-cyan-950/20 hover:border-cyan-300/50'
                    : 'border-slate-800/90 bg-slate-950/55 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-md border border-slate-700/75 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-300">
                    {cert.category}
                  </span>
                  <BadgeCheck
                    className={`h-4 w-4 shrink-0 ${
                      cert.highlight ? 'text-cyan-400' : 'text-violet-400'
                    }`}
                  />
                </div>
                <h4 className="mt-3 font-display text-base font-semibold text-white">
                  {cert.title}
                </h4>
                <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

