import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Lightbulb,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';

export default function ProjectModal({ project, onClose, onInquire }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020510]/80 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-cyan-400/25 p-6 shadow-[0_25px_80px_-15px_rgba(37,99,235,0.4)] sm:p-8"
          >
            {/* Top gradient accent */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                    <Sparkles className="h-3 w-3" />
                    {project.badge}
                  </span>
                  <span className="rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-[11px] text-slate-300">
                    {project.category}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-cyan-200/85 sm:text-base">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              {/* Overview */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Layers className="h-4 w-4" />
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.overview}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                    <AlertCircle className="h-4 w-4" />
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
                </div>

                <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-4">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    <Lightbulb className="h-4 w-4" />
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.solution}</p>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
                  <Cpu className="h-4 w-4" />
                  Technologies
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-slate-700/80 bg-[#050A1F] px-3 py-1.5 font-mono text-xs font-medium text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features & Architecture */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Core Capabilities
                </h4>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 rounded-xl border border-slate-800/80 bg-slate-950/50 px-3 py-2.5 text-xs text-slate-200 sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* My Contribution */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <UserCheck className="h-4 w-4" />
                  My Contribution
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.contribution.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onInquire(project.title)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,0.65)] transition-all hover:brightness-110"
              >
                Discuss This Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

