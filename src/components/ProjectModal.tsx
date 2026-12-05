import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Lock,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import type { ProjectItem } from '../config/portfolio';
import { NeuralCoreCanvas, type HudFocusPanel } from './NeuralCoreCanvas';
import { ProjectVisual } from './ProjectVisual';
import { GitHubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

interface HudPanelProps {
  id: Exclude<HudFocusPanel, null>;
  label: string;
  delay: number;
  activePanel: HudFocusPanel;
  onHoverChange: (panel: HudFocusPanel) => void;
  children: ReactNode;
  className?: string;
}

function HudPanel({
  id,
  label,
  delay,
  activePanel,
  onHoverChange,
  children,
  className = '',
}: HudPanelProps) {
  const isActive = activePanel === id;

  return (
    <motion.section
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.96 }}
      transition={{ duration: 0.32, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => onHoverChange(id)}
      onMouseLeave={() => onHoverChange(null)}
      onFocus={() => onHoverChange(id)}
      onBlur={() => onHoverChange(null)}
      className={`rounded-2xl border bg-[#0D1425]/80 p-5 backdrop-blur-md transition-all duration-300 md:hover:-translate-y-0.5 ${
        isActive
          ? 'border-[#A855F7]/55 shadow-[0_0_30px_-10px_rgba(168,85,247,0.45)]'
          : 'border-white/12 hover:border-[#A855F7]/45'
      } ${className}`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[#A5B4FC] uppercase">
          {label}
        </span>
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            isActive ? 'bg-[#A855F7] shadow-[0_0_8px_#A855F7]' : 'bg-[#6366F1]/60'
          }`}
        />
      </div>
      {children}
    </motion.section>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [activeFocusPanel, setActiveFocusPanel] = useState<HudFocusPanel>(null);

  useEffect(() => {
    setActiveScreenshot(0);
    setActiveFocusPanel(null);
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

  const implementedFeatures =
    project?.features.filter((f) => f.state === 'Implemented') ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="neural-core-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#040712]/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="neural-core-title"
          onClick={onClose}
        >
          <div className="mx-auto min-h-screen w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative rounded-3xl border border-white/12 bg-[#080D1B]/85 p-4 shadow-2xl sm:p-6 lg:p-8"
            >
              {/* Top HUD Bar */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/40 bg-[#6366F1]/10 px-3 py-1 font-mono text-[11px] text-[#A5B4FC]">
                    <Sparkles className="h-3 w-3 text-[#A855F7]" />
                    NEURAL CORE // PROJECT {project.number}
                  </span>
                  <span className="hidden font-mono text-xs text-[#94A3B8] sm:inline">
                    {project.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Neural Core"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#0D1425] px-3.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#A855F7]/50 hover:text-[#F8FAFC]"
                >
                  <span>Exit Core</span>
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile Compact Decorative Neural Core Header (< md) */}
              <div className="mb-5 flex flex-col items-center rounded-2xl border border-white/10 bg-[#0D1425]/70 p-4 md:hidden">
                <div className="h-40 w-40">
                  <NeuralCoreCanvas activeFocusPanel={activeFocusPanel} compact />
                </div>
                <p className="mt-1 font-mono text-[10px] tracking-widest text-[#94A3B8] uppercase">
                  Neural Core // {project.title}
                </p>
              </div>

              {/* Main Responsive HUD Grid */}
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:items-start">
                {/* LEFT COLUMN: Overview, Problem, Solution */}
                <div className="space-y-5 lg:col-span-4">
                  <HudPanel
                    id="overview"
                    label="Project Overview"
                    delay={0.08}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    <h2
                      id="neural-core-title"
                      className="text-2xl font-semibold tracking-tight text-[#F8FAFC]"
                    >
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#A5B4FC]">{project.category}</p>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#6366F1]/35 bg-[#6366F1]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#A5B4FC]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#6366F1]" />
                      {project.status}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3.5">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#6366F1] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5558E6]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.isPrivateRepo ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080D1B] px-3 py-2 text-xs text-[#94A3B8]">
                          <Lock className="h-3.5 w-3.5 text-[#A855F7]" />
                          <span>Private Repository</span>
                        </span>
                      ) : (
                        project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#6366F1] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5558E6]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        )
                      )}
                    </div>
                  </HudPanel>

                  <HudPanel
                    id="problem"
                    label="Problem Statement"
                    delay={0.14}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    <p className="text-sm leading-relaxed text-[#94A3B8]">
                      {project.problemStatement}
                    </p>
                  </HudPanel>

                  <HudPanel
                    id="solution"
                    label="Proposed Solution"
                    delay={0.2}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    <p className="text-sm leading-relaxed text-[#94A3B8]">
                      {project.proposedSolution}
                    </p>
                  </HudPanel>
                </div>

                {/* CENTER COLUMN: Neural Core Sphere + Preview */}
                <div className="space-y-5 lg:col-span-4">
                  {/* Desktop & Tablet Neural Core */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.48 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="relative hidden flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0D1425]/70 p-4 md:flex"
                  >
                    <div className="h-56 w-56 lg:h-72 lg:w-72">
                      <NeuralCoreCanvas activeFocusPanel={activeFocusPanel} />
                    </div>
                    <div className="mt-1 flex items-center gap-2 rounded-full border border-white/10 bg-[#080D1B]/90 px-3 py-1 font-mono text-[10px] tracking-wider text-[#94A3B8]">
                      <Cpu className="h-3 w-3 text-[#A855F7]" />
                      <span>
                        {activeFocusPanel
                          ? `FOCUS // ${activeFocusPanel.toUpperCase()}`
                          : 'NEURAL CORE // INTERACTIVE'}
                      </span>
                    </div>
                  </motion.div>

                  {/* Project Preview */}
                  <HudPanel
                    id="preview"
                    label="Project Preview"
                    delay={0.18}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    {project.screenshots && project.screenshots.length > 0 ? (
                      <div className="space-y-3">
                        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080D1B]">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={
                                project.screenshots[activeScreenshot]?.src ??
                                project.screenshots[0].src
                              }
                              initial={{ opacity: 0, scale: 0.99 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              src={
                                project.screenshots[activeScreenshot]?.src ??
                                project.screenshots[0].src
                              }
                              alt={
                                project.screenshots[activeScreenshot]?.alt ??
                                project.screenshots[0].alt
                              }
                              className="max-h-60 w-full bg-[#080D1B] object-contain"
                            />
                          </AnimatePresence>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mono text-[11px] text-[#94A3B8]">
                            {project.screenshots[activeScreenshot]?.caption ?? project.status}
                          </p>
                          {project.screenshots.length > 1 && (
                            <div className="flex items-center gap-1.5">
                              {project.screenshots.map((shot, idx) => (
                                <button
                                  key={shot.src}
                                  type="button"
                                  onClick={() => setActiveScreenshot(idx)}
                                  className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                                    activeScreenshot === idx
                                      ? 'border-[#6366F1] bg-[#6366F1]/25 text-[#F8FAFC]'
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
                        <ProjectVisual type={project.visualType} compact />
                        <p className="mt-2 font-mono text-[11px] text-[#94A3B8]">
                          System architecture schematic — {project.status}
                        </p>
                      </>
                    )}
                  </HudPanel>
                </div>

                {/* RIGHT COLUMN: Tech Stack, Key Features, Contribution */}
                <div className="space-y-5 md:col-span-2 lg:col-span-4">
                  <HudPanel
                    id="stack"
                    label="Technology Stack"
                    delay={0.12}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ y: -2 }}
                          className="rounded-lg border border-white/12 bg-[#080D1B] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]/90 transition-colors hover:border-[#6366F1]/50"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#94A3B8] uppercase">
                        <Layers className="h-3 w-3 text-[#6366F1]" />
                        <span>Architecture Layers</span>
                      </div>
                      {project.architecture.layers.map((layer, idx) => (
                        <div
                          key={layer.label}
                          className="rounded-lg border border-white/8 bg-[#080D1B]/75 px-3 py-2"
                        >
                          <p className="font-mono text-[10px] text-[#6366F1]">
                            0{idx + 1} // {layer.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">{layer.detail}</p>
                        </div>
                      ))}
                    </div>
                  </HudPanel>

                  <HudPanel
                    id="features"
                    label="Key Features"
                    delay={0.22}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    {implementedFeatures.length > 0 ? (
                      <ul className="space-y-2">
                        {implementedFeatures.map((feat) => (
                          <li
                            key={feat.label}
                            className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-[#080D1B]/75 px-3 py-2 text-xs text-[#F8FAFC]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{feat.label}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="rounded-lg border border-white/8 bg-[#080D1B]/75 px-3.5 py-3 text-xs leading-relaxed text-[#94A3B8]">
                        Core capabilities are currently in active development ({project.status}).
                        No unimplemented features are claimed as completed.
                      </p>
                    )}
                  </HudPanel>

                  <HudPanel
                    id="contribution"
                    label="My Contribution"
                    delay={0.26}
                    activePanel={activeFocusPanel}
                    onHoverChange={setActiveFocusPanel}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#080D1B] text-[#A855F7]">
                        <UserCheck className="h-4 w-4" />
                      </div>
                      <p className="text-sm leading-relaxed text-[#94A3B8]">
                        {project.contribution}
                      </p>
                    </div>
                  </HudPanel>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
