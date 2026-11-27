import { ArrowUp, Download, Mail, Phone } from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#030611]/90 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-400 p-[1px]">
                <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#040714] font-display text-sm font-bold text-white">
                  AG
                </span>
              </span>
              <div>
                <span className="block font-display text-base font-bold text-white">
                  {PERSONAL_INFO.name}
                </span>
                <span className="block font-mono text-xs text-cyan-300/85">
                  {PERSONAL_INFO.role}
                </span>
              </div>
            </a>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              {PERSONAL_INFO.location} · Building production Python APIs, automation systems, and
              Agentic AI workflows.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-4 md:justify-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social & Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 md:col-span-3 md:justify-end">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.phoneHref}
              aria-label="Call Phone"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download={PERSONAL_INFO.resumeDownloadName}
              aria-label="Download Resume"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Download className="h-4 w-4" />
            </a>
            <a
              href="#hero"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 transition-colors hover:bg-cyan-500/20"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            React · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
