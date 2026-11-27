import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Database,
  FileCode2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const PROJECT_ICONS = {
  'agentic-ai-document-assistant': Bot,
  'smart-entry-automation': Zap,
  'e-healthcare-blockchain': ShieldCheck,
  'exam-hall-management': FileCode2,
  'student-management-system': Database,
};

const CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

export default function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Intelligent Systems &"
          highlight="Engineering Solutions"
          subtitle="Click any project card to explore the problem statement, architecture, technology stack, and my direct engineering contribution."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,0.65)]'
                    : 'border border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = PROJECT_ICONS[project.id] || Sparkles;
              // Top two flagship projects get wider 3-column spans on desktop when viewing All
              const spanClass =
                activeFilter === 'All' && project.featured
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={`${spanClass} group relative flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`glass-card glass-card-hover relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-6 text-left sm:p-7 ${
                      project.featured
                        ? 'border-cyan-400/25 bg-gradient-to-br from-[#0D1638]/85 via-[#091029]/80 to-[#111538]/85'
                        : ''
                    }`}
                  >
                    {/* Subtle ambient top glow on featured cards */}
                    {project.featured && (
                      <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl transition-opacity group-hover:opacity-90" />
                    )}

                    <div className="relative w-full">
                      {/* Card Top Bar */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-cyan-500/20 text-cyan-300 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]">
                          <Icon className="h-6 w-6" />
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-200">
                          {project.badge}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-violet-300/90">
                        {project.subtitle}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.overview}
                      </p>

                      {/* Key Highlights */}
                      <ul className="mt-5 space-y-2">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer: Tech Chips & Open Modal Hint */}
                    <div className="relative mt-6 w-full border-t border-slate-800/80 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-700/75 bg-[#050A1F]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between text-xs font-semibold text-cyan-300">
                        <span>View Overview, Problem &amp; Solution</span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-cyan-500/20">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

