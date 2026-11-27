import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import LinkedInIcon from './LinkedInIcon';
import { PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const INQUIRY_TYPES = [
  'GenAI / Agentic AI Role',
  'Python / FastAPI Backend Role',
  'Full Stack Developer Role',
  'Project Collaboration',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  inquiryType: INQUIRY_TYPES[0],
  subject: '',
  message: '',
};

export default function ContactSection({ prefilledSubject = '' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', detail: '' });
  const [copiedField, setCopiedField] = useState('');

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        subject: `Regarding ${prefilledSubject}`,
      }));
    }
  }, [prefilledSubject]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = 'Please include a message of at least 12 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  };

  const buildMailtoHref = () => {
    const mailSubject = `[${form.inquiryType}] ${form.subject.trim()}`;
    const mailBody = `Hi Akshaya,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\nRole / Topic: ${form.inquiryType}\n\n${form.message.trim()}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(''), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus({ state: 'submitting', detail: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio · ${form.inquiryType}] ${form.subject.trim()}`,
          inquiryType: form.inquiryType,
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === true || data.success === 'true')) {
        setStatus({
          state: 'sent',
          detail: `Your message has been delivered directly to ${PERSONAL_INFO.email}.`,
        });
        setForm(INITIAL_FORM);
        setTouched({});
        return;
      }
    } catch {
      // Network or endpoint not activated yet: fall back cleanly to mailto draft
    }

    // Honest fallback: open pre-filled email client draft & offer copyable summary
    const mailtoUrl = buildMailtoHref();
    window.location.href = mailtoUrl;
    setStatus({
      state: 'mailto',
      detail: `Your email client has been opened with a pre-filled draft to ${PERSONAL_INFO.email}. You can also copy your formatted message below.`,
      mailtoUrl,
      summary: `To: ${PERSONAL_INFO.email}\nSubject: [${form.inquiryType}] ${form.subject.trim()}\nFrom: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`,
    });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Intelligent"
          highlight="Systems Together"
          subtitle="Open to Python Developer, Generative AI Developer, Agentic AI Developer, and Full Stack Engineering opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Reach out directly for engineering roles, technical interviews, or AI workflow
                collaborations.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4 transition-colors hover:border-cyan-400/35">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-white">
                        {PERSONAL_INFO.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4 transition-colors hover:border-cyan-400/35">
                  <a href={PERSONAL_INFO.phoneHref} className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Phone
                      </span>
                      <span className="block truncate text-sm font-medium text-white">
                        {PERSONAL_INFO.phone}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4 transition-colors hover:border-blue-400/40"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        LinkedIn
                      </span>
                      <span className="block truncate text-sm font-medium text-white">
                        akshaya-gomathy-4bb07b2b0
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>

                {/* Location */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Location
                    </span>
                    <span className="block text-sm font-medium text-white">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1.5 text-sm text-slate-300">
              All fields are validated before submission.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Recruiter or Engineering Lead"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#050A1E]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-cyan-400'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#050A1E]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-cyan-400'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-inquiry"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Role / Inquiry Focus
                  </label>
                  <select
                    id="contact-inquiry"
                    name="inquiryType"
                    value={form.inquiryType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050A1E]/90 px-4 py-3 text-sm text-white transition-colors focus:border-cyan-400 focus:outline-none"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#060B1E] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Interview Opportunity / Project Discussion"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-xl border bg-[#050A1E]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                      errors.subject
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-cyan-400'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Share details about the engineering role, team, or project..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-y rounded-xl border bg-[#050A1E]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-rose-400/70 focus:border-rose-400'
                      : 'border-slate-700/80 focus:border-cyan-400'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submission Status Banner */}
              {status.state === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold">Message Sent Successfully</p>
                    <p className="mt-0.5 text-xs text-emerald-200/90">{status.detail}</p>
                  </div>
                </div>
              )}

              {status.state === 'mailto' && (
                <div
                  role="status"
                  className="space-y-3 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-4 text-sm text-cyan-100"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                    <div>
                      <p className="font-semibold">Email Draft Prepared</p>
                      <p className="mt-0.5 text-xs text-cyan-100/90">{status.detail}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={status.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-500/30"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Re-open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('summary', status.summary)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50"
                    >
                      {copiedField === 'summary' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied Message
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Formatted Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.7)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {status.state === 'submitting' ? 'Sending Message...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
