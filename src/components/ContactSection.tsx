import { motion } from 'framer-motion';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function ContactSection() {
  const { contact } = portfolioConfig;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard is unavailable
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Sent from varad-patil portfolio'}`
    );
    window.location.href = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#0D1425]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
              06 // Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">{contact.description}</p>

            <div className="mt-8 space-y-3">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080D1B]/85 px-4 py-3.5 transition-colors hover:border-[#6366F1]/50"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-[#F8FAFC]">
                  <GitHubIcon className="h-4 w-4 text-[#6366F1]" />
                  GitHub — @V-dev0369
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">Open Profile</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080D1B]/85 px-4 py-3.5 transition-colors hover:border-[#6366F1]/50"
              >
                <span className="flex items-center gap-3 text-sm font-medium text-[#F8FAFC]">
                  <LinkedInIcon className="h-4 w-4 text-[#6366F1]" />
                  LinkedIn — Varad Patil
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">Connect</span>
              </a>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#080D1B]/85 px-4 py-3.5">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#F8FAFC] hover:text-[#A5B4FC]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A855F7]" />
                  <span className="truncate">{contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D1425] px-2.5 py-1.5 text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {contact.isEmailPlaceholder && (
                <p className="font-mono text-[11px] text-amber-300/80">
                  Note: Update placeholder email in{' '}
                  <code className="rounded bg-white/10 px-1 py-0.5">src/config/portfolio.ts</code>{' '}
                  before public deployment.
                </p>
              )}
            </div>
          </motion.div>

          {/* Right: Honest Mailto Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleComposeMailto}
              className="rounded-2xl border border-white/10 bg-[#080D1B]/90 p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-[#F8FAFC]">Compose an Email</h3>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Opens your default email client with a pre-filled message to{' '}
                <span className="text-[#F8FAFC]">{contact.email}</span>.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#94A3B8]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    required
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0D1425] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#94A3B8]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project collaboration"
                    required
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0D1425] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#94A3B8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your idea, project, or question..."
                  required
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#0D1425] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:border-[#6366F1] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex items-center justify-end">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#6366F1] px-6 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#5558E6]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Open in Email App</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
