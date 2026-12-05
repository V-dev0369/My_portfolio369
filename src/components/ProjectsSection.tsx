import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { useState, type PointerEvent } from 'react';
import { portfolioConfig, type ProjectItem } from '../config/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { GitHubIcon } from './SocialIcons';

const STATUS_BADGE_STYLES: Record<ProjectItem['statusTone'], string> = {
  indigo: 'border-[#6366F1]/35 bg-[#6366F1]/10 text-[#A5B4FC]',
  purple: 'border-[#A855F7]/35 bg-[#A855F7]/10 text-[#D8B4FE]',
  emerald: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isSelected: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, index, isSelected, onSelect }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      animate={
        isSelected && !prefersReducedMotion
          ? { scale: 0.96, opacity: 0.55 }
          : { scale: 1, opacity: 1 }
      }
      transition={{ duration: 0.45, delay: index * 0.05 }}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 950 }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1425]/85 p-5 transition-colors duration-300 hover:border-[#6366F1]/50 hover:shadow-[0_14px_40px_-15px_rgba(99,102,241,0.25)]"
    >
      <div>
        {project.screenshots && project.screenshots.length > 0 ? (
          <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-[#080D1B]">
            <img
              src={project.screenshots[0].src}
              alt={project.screenshots[0].alt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1B]/75 via-transparent to-transparent" />
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <ProjectVisual type={project.visualType} compact />
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[#6366F1]">PROJECT {project.number}</span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
              STATUS_BADGE_STYLES[project.statusTone]
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-white">
          {project.title}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-[#94A3B8]">{project.category}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <motion.span
              key={tech}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.15 }}
              className="rounded-md border border-white/10 bg-[#080D1B] px-2 py-1 font-mono text-[11px] text-[#F8FAFC]/85 transition-colors hover:border-[#6366F1]/40 hover:text-white"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(project)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#6366F1]/15 px-3.5 py-2 text-xs font-semibold text-[#A5B4FC] transition-colors hover:bg-[#6366F1] hover:text-white"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </motion.button>

        <div className="flex flex-wrap items-center gap-2">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}

          {project.isPrivateRepo ? (
            <span
              title="Private GitHub repository"
              className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]"
            >
              <Lock className="h-3.5 w-3.5 text-[#A855F7]" />
              <span>Private</span>
            </span>
          ) : (
            project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#6366F1]/50 hover:bg-white/5"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
              03 // Featured Projects
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Things I&apos;ve Built.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Practical software, AI experiments, and automation systems. Click any project to inspect
            its architecture and current scope.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isSelected={selectedProject?.id === project.id}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
