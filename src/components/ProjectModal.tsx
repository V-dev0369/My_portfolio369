import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, ExternalLink, Lock, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../config/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { GitHubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  useEffect(() => {
    setActiveScreenshot(0);
  }, [project?.id]);
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1425] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-[#6366F1]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-white/20">•</span>
                  <span className="text-xs text-[#94A3B8]">{project.category}</span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F8FAFC]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B] text-[#94A3B8] transition-colors hover:border-white/25 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visual or Real Screenshots */}
            <div className="mt-5">
              {project.screenshots && project.screenshots.length > 0 ? (
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080D1B]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={project.screenshots[activeScreenshot]?.src ?? project.screenshots[0].src}
                        initial={{ opacity: 0, scale: 0.99 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        src={project.screenshots[activeScreenshot]?.src ?? project.screenshots[0].src}
                        alt={project.screenshots[activeScreenshot]?.alt ?? project.screenshots[0].alt}
                        className="max-h-80 w-full bg-[#080D1B] object-contain"
                      />
                    </AnimatePresence>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[11px] text-[#94A3B8]">
                      {project.screenshots[activeScreenshot]?.caption ?? project.status}
                    </p>
                    {project.screenshots.length > 1 && (
                      <div className="flex items-center gap-2">
                        {project.screenshots.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActiveScreenshot(idx)}
                            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                              activeScreenshot === idx
                                ? 'border-[#6366F1] bg-[#6366F1]/20 text-[#F8FAFC]'
                                : 'border-white/10 bg-[#080D1B] text-[#94A3B8] hover:text-[#F8FAFC]'
                            }`}
                          >
                            View {idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <ProjectVisual type={project.visualType} />
                  <p className="mt-2 font-mono text-[11px] text-[#94A3B8]">
                    System schematic representation — {project.status}
                  </p>
                </>
              )}
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#080D1B]/80 p-4">
                <h3 className="font-mono text-xs font-medium tracking-wider text-[#A855F7] uppercase">
                  Problem Statement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#080D1B]/80 p-4">
                <h3 className="font-mono text-xs font-medium tracking-wider text-[#6366F1] uppercase">
                  Proposed Solution
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.proposedSolution}
                </p>
              </div>
            </div>

            {/* Architecture */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#080D1B]/80 p-5">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#6366F1]" />
                <h3 className="font-mono text-xs font-medium tracking-wider text-[#F8FAFC] uppercase">
                  Project Architecture
                </h3>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {project.architecture.layers.map((layer, idx) => (
                  <div
                    key={layer.label}
                    className="rounded-lg border border-white/10 bg-[#0D1425] p-3.5"
                  >
                    <span className="font-mono text-[10px] text-[#6366F1]">
                      LAYER 0{idx + 1}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-[#F8FAFC]">{layer.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{layer.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features & Scope */}
            <div className="mt-6">
              <h3 className="font-mono text-xs font-medium tracking-wider text-[#F8FAFC] uppercase">
                Features &amp; Development Scope
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat.label}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#080D1B]/70 px-3.5 py-2.5"
                  >
                    <span className="flex items-center gap-2 text-xs text-[#F8FAFC]">
                      {feat.state === 'Implemented' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#A855F7]" />
                      )}
                      {feat.label}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[#94A3B8]">
                      {feat.state}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contribution & Stack */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-xs font-medium tracking-wider text-[#F8FAFC] uppercase">
                  Developer Contribution
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.contribution}
                </p>
              </div>
              <div>
                <h3 className="font-mono text-xs font-medium tracking-wider text-[#F8FAFC] uppercase">
                  Technologies Used
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#080D1B] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5558E6]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}

                {project.isPrivateRepo ? (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#080D1B] px-3.5 py-2 text-xs text-[#94A3B8]">
                    <Lock className="h-3.5 w-3.5 text-[#A855F7]" />
                    <span>Private Repository — Source code is not publicly hosted</span>
                  </div>
                ) : (
                  project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5558E6]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>View on GitHub</span>
                    </a>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
