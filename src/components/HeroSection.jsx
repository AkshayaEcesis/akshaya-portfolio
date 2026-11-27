import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Download,
  Globe,
  Layers,
  Mail,
  MapPin,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const ARCHITECTURE_MODES = {
  agentic: {
    id: 'agentic',
    label: 'Agentic RAG API',
    endpoint: 'POST /api/v1/agent/query',
    stack: ['Python', 'LangChain', 'FastAPI', 'FAISS / Chroma', 'Groq / OpenAI'],
    steps: [
      {
        icon: Terminal,
        title: 'FastAPI Gateway',
        detail: 'Validates query payload & initializes conversation memory',
        color: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
      },
      {
        icon: Database,
        title: 'Vector Retrieval (RAG)',
        detail: 'Queries FAISS / Chroma embeddings for grounded context',
        color: 'text-blue-300 border-blue-400/30 bg-blue-500/10',
      },
      {
        icon: Workflow,
        title: 'Multi-Step Tool Calling',
        detail: 'Invokes SQL Query & Web Search tools autonomously',
        color: 'text-violet-300 border-violet-400/30 bg-violet-500/10',
      },
      {
        icon: Bot,
        title: 'Structured LLM Response',
        detail: 'Synthesizes verified output via Groq / OpenAI APIs',
        color: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
      },
    ],
  },
  automation: {
    id: 'automation',
    label: 'Smart Entry Engine',
    endpoint: 'POST /api/v1/smart-entry/dispatch',
    stack: ['Python', 'Selenium', 'FastAPI', 'Concurrent Workers'],
    steps: [
      {
        icon: Layers,
        title: 'FastAPI Orchestrator',
        detail: 'Accepts structured batch payloads over REST endpoints',
        color: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
      },
      {
        icon: Cpu,
        title: 'Parallel Worker Pool',
        detail: 'Coordinates 10–16 concurrent Selenium browser sessions',
        color: 'text-blue-300 border-blue-400/30 bg-blue-500/10',
      },
      {
        icon: Globe,
        title: 'Automated Form Execution',
        detail: 'Validates DOM states, submits forms & logs status',
        color: 'text-violet-300 border-violet-400/30 bg-violet-500/10',
      },
      {
        icon: Zap,
        title: 'Operational Impact',
        detail: 'Reduces manual entry effort by over 50% in production',
        color: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
      },
    ],
  },
};

export default function HeroSection() {
  const [activeMode, setActiveMode] = useState('agentic');
  const [downloaded, setDownloaded] = useState(false);

  const currentArch = ARCHITECTURE_MODES[activeMode];

  const handleResumeClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Primary Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status & Location Pill */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Software Engineer @ Ecesis Care
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/70 bg-slate-900/60 px-3.5 py-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                Thiruvananthapuram, India
              </span>
            </div>

            {/* Greeting & Role */}
            <p className="font-mono text-sm font-medium tracking-wide text-cyan-300 sm:text-base">
              {PERSONAL_INFO.greeting}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              <span className="text-gradient-ai">{PERSONAL_INFO.role}</span>
            </h1>

            {/* Core Positioning Headline */}
            <h2 className="mt-4 max-w-2xl font-display text-xl font-medium leading-snug text-slate-100 sm:text-2xl">
              {PERSONAL_INFO.heroHeadline}
            </h2>

            {/* Concise Technical Intro */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Core Stack Quick Badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {['Python', 'FastAPI', 'Django', 'LangChain', 'Agentic AI', 'React.js', 'Selenium'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_32px_-8px_rgba(59,130,246,0.7)] transition-all hover:-translate-y-0.5 hover:brightness-110"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={PERSONAL_INFO.resumePdfUrl}
                download={PERSONAL_INFO.resumeDownloadName}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3.5 text-sm font-semibold text-cyan-200 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-300/70 hover:bg-cyan-500/20"
              >
                {downloaded ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Resume Downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Download My Resume
                  </>
                )}
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800/80 hover:text-white"
              >
                <Mail className="h-4 w-4 text-violet-400" />
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive AI & Systems Architecture Panel */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
              {/* Top glowing border highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

              {/* Console Header + Interactive Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">system_architecture.py</span>
                </div>

                <div
                  role="tablist"
                  aria-label="Architecture workflow preview"
                  className="inline-flex rounded-xl border border-slate-700/70 bg-slate-950/70 p-1"
                >
                  {Object.values(ARCHITECTURE_MODES).map((mode) => {
                    const selected = activeMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveMode(mode.id)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                          selected
                            ? 'bg-gradient-to-r from-blue-600/80 to-violet-600/80 text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Endpoint Banner */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-[#040714]/80 px-3.5 py-2.5 font-mono text-xs">
                <span className="text-cyan-300">{currentArch.endpoint}</span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  ACTIVE
                </span>
              </div>

              {/* Pipeline Steps */}
              <div className="mt-4 space-y-3">
                {currentArch.steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={`${currentArch.id}-${step.title}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: index * 0.06 }}
                      className="group relative flex items-start gap-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/55 p-3.5 transition-colors hover:border-cyan-400/30"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${step.color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-sm font-semibold text-white">
                            {step.title}
                          </h3>
                          <span className="font-mono text-[10px] text-slate-500">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                          {step.detail}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Stack Footer */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-800/80 pt-3.5">
                {currentArch.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

