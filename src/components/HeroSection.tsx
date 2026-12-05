import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, X } from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';
import { DeveloperTerminal } from './DeveloperTerminal';
import { NeuralBackground } from './NeuralBackground';
import { NeuralSphere } from './NeuralSphere';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function HeroSection() {
  const { profile, contact } = portfolioConfig;
  const [showResumeNotice, setShowResumeNotice] = useState(false);

  const handleExploreProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResumeClick = () => {
    if (profile.isResumePlaceholder || !profile.resumeUrl) {
      setShowResumeNotice(true);
      return;
    }
    const link = document.createElement('a');
    link.href = profile.resumeUrl;
    link.download = 'Varad_Patil_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Subtle ambient background & AI neural network */}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50" />
      <NeuralBackground />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#6366F1]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-[#A855F7]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D1425]/90 px-3.5 py-1.5"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#6366F1]" />
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#94A3B8]">
              {profile.heroLabel}
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]"
            >
              {profile.heroHeading}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
            className="mt-3 text-sm font-medium tracking-wide text-[#6366F1]"
          >
            {profile.tagline}
          </motion.p>

          {/* Professional Labels */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Focus Areas"
          >
            {profile.heroTags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/10 bg-[#0D1425]/80 px-3 py-1.5 text-xs font-medium text-[#F8FAFC]/90 transition-colors hover:border-[#6366F1]/40"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34, ease: 'easeOut' }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleExploreProjects}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#6366F1] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#5558E6]"
            >
              <span>Explore My Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleResumeClick}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D1425]/90 px-6 py-3 text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase transition-colors hover:border-[#A855F7]/50 hover:bg-[#0D1425]"
            >
              <Download className="h-4 w-4 text-[#A855F7]" />
              <span>Download Resume</span>
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="mr-1 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
              Connect
            </span>
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Varad Patil on GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1425]/80 text-[#94A3B8] transition-colors hover:border-[#6366F1]/50 hover:text-[#F8FAFC]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Varad Patil on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1425]/80 text-[#94A3B8] transition-colors hover:border-[#6366F1]/50 hover:text-[#F8FAFC]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email Varad Patil"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1425]/80 text-[#94A3B8] transition-colors hover:border-[#A855F7]/50 hover:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Neural Sphere + Developer Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <NeuralSphere />
          <DeveloperTerminal />
        </motion.div>
      </div>

      {/* Honest Resume Placeholder Notice Modal */}
      <AnimatePresence>
        {showResumeNotice && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-notice-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0D1425] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs tracking-wider text-[#A855F7] uppercase">
                    Resume Configuration
                  </p>
                  <h2 id="resume-notice-title" className="mt-1 text-lg font-semibold text-[#F8FAFC]">
                    Resume File Pending Upload
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResumeNotice(false)}
                  aria-label="Close modal"
                  className="rounded-lg border border-white/10 p-1.5 text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                The resume PDF has not been attached yet. To enable direct downloads before
                deployment, add <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#F8FAFC]">public/resume.pdf</code> and
                update <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#F8FAFC]">isResumePlaceholder: false</code> in{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#F8FAFC]">src/config/portfolio.ts</code>.
              </p>
              <div className="mt-5 flex justify-end gap-3">
                <a
                  href="#contact"
                  onClick={() => setShowResumeNotice(false)}
                  className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#F8FAFC] hover:bg-white/5"
                >
                  Contact Instead
                </a>
                <button
                  type="button"
                  onClick={() => setShowResumeNotice(false)}
                  className="rounded-lg bg-[#6366F1] px-4 py-2 text-xs font-medium text-white hover:bg-[#5558E6]"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
