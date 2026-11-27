import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Code,
  Cpu,
  Database,
  Layout,
  Server,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const CATEGORY_ICONS = {
  genai: Bot,
  programming: Code,
  backend: Server,
  frontend: Layout,
  databases: Database,
  automation: Workflow,
  aiml: Cpu,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Full-Stack Engineering &"
          highlight="Agentic AI Toolkit"
          subtitle="A practical technology stack spanning Generative AI orchestration, Python backend services, relational SQL tuning, React.js interfaces, and browser automation."
        />

        {/* Interactive Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,0.65)]'
                : 'border border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-cyan-400/40 hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            All Categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code;
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,0.65)]'
                    : 'border border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            selectedCategory === 'all'
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'mx-auto max-w-3xl grid-cols-1'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Code;
              const isGenAi = category.id === 'genai' && selectedCategory === 'all';
              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className={`glass-card glass-card-hover relative overflow-hidden rounded-3xl p-6 ${
                    isGenAi ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-br ${category.accent} opacity-45 blur-2xl`}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-slate-950/80 text-cyan-300 ${category.borderAccent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white">
                            {category.label}
                          </h3>
                          <span className="font-mono text-[11px] text-slate-400">
                            {category.skills.length} capabilities
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {category.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-slate-700/75 bg-[#060B1D]/85 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

