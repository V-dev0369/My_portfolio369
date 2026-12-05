import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Compass,
  Cpu,
  FlaskConical,
  Hammer,
  Layers,
  Lightbulb,
  Puzzle,
  RefreshCw,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig } from '../config/portfolio';

const JOURNEY_STEPS = [
  {
    title: 'Python Programming',
    focus: 'Core development language for scripting, backends, and AI tooling.',
  },
  {
    title: 'Automation Development',
    focus: 'Building practical workflows such as API polling and Telegram alerts.',
  },
  {
    title: 'Basic Prompt Engineering',
    focus: 'Structuring clear prompts for reliable AI-assisted workflows.',
  },
  {
    title: 'AI Assistant Development',
    focus: 'Prototyping personal assistant concepts like ARIS and NovaAI.',
  },
  {
    title: 'AI Orchestration Exploration',
    focus: 'Investigating how prompts, tools, and scripts coordinate together.',
  },
  {
    title: 'C++ Learning',
    focus: 'Developing foundational understanding of lower-level programming.',
  },
  {
    title: 'Arduino and Embedded Systems',
    focus: 'Experimenting with microcontrollers, sensors, and hardware prototyping.',
  },
  {
    title: 'AGI Concepts and Research',
    focus: 'Exploring long-term ideas in general reasoning and intelligent systems.',
  },
];

const TECH_DASHBOARD = [
  { name: 'Python', status: 'Development', tone: 'emerald' as const, icon: Terminal },
  { name: 'C++', status: 'Learning', tone: 'indigo' as const, icon: Layers },
  { name: 'Prompt Engineering', status: 'Basic', tone: 'indigo' as const, icon: Sparkles },
  { name: 'AI Orchestration', status: 'Exploring', tone: 'purple' as const, icon: Workflow },
  {
    name: 'Arduino',
    status: 'Learning and Experimentation',
    tone: 'amber' as const,
    icon: Cpu,
  },
  { name: 'AGI', status: 'Research Interest', tone: 'purple' as const, icon: Lightbulb },
];

const TECH_TONE_STYLES = {
  emerald: {
    dot: 'bg-emerald-400',
    badge: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
  },
  indigo: {
    dot: 'bg-[#6366F1]',
    badge: 'border-[#6366F1]/35 bg-[#6366F1]/10 text-[#A5B4FC]',
  },
  purple: {
    dot: 'bg-[#A855F7]',
    badge: 'border-[#A855F7]/35 bg-[#A855F7]/10 text-[#D8B4FE]',
  },
  amber: {
    dot: 'bg-amber-400',
    badge: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
  },
};

const MINDSET_TRAITS = [
  {
    title: 'Curious Explorer',
    description: 'Interested in discovering emerging technologies.',
    icon: Compass,
  },
  {
    title: 'Practical Builder',
    description: 'Enjoys creating real-world applications.',
    icon: Hammer,
  },
  {
    title: 'Experimental Thinker',
    description: 'Experiments with AI and automation.',
    icon: FlaskConical,
  },
  {
    title: 'Problem Solver',
    description: 'Interested in solving practical problems.',
    icon: Puzzle,
  },
  {
    title: 'Continuous Learner',
    description: 'Continuously developing new technical skills.',
    icon: RefreshCw,
  },
];

interface MindMapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  summary: string;
  interests: string[];
  projects: string[];
}

const MIND_MAP_NODES: MindMapNode[] = [
  {
    id: 'ai-systems',
    label: 'AI & Intelligent Systems',
    x: 50,
    y: 14,
    summary:
      'Designing intelligent assistants, semantic file retrieval, and AI-assisted workflows.',
    interests: ['AI-assisted Development', 'Basic Prompt Engineering', 'AI Orchestration'],
    projects: ['FindIt-AI', 'ARIS', 'NovaAI'],
  },
  {
    id: 'software-dev',
    label: 'Software Development',
    x: 74,
    y: 36,
    summary:
      'Building full-stack web, mobile, and desktop software with clean modular architecture.',
    interests: ['Python Development', 'FastAPI & React', 'React Native & Expo'],
    projects: ['Smart Hospitality System', 'Spend Guard', 'FindIt-AI'],
  },
  {
    id: 'automation',
    label: 'Automation',
    x: 72,
    y: 82,
    summary:
      'Eliminating repetitive manual work through API pipelines, real-time sockets, and bots.',
    interests: ['API Integration', 'Workflow Automation', 'Telegram Bot Pipelines'],
    projects: ['RemoteOK Python Job Notifier', 'Smart Hospitality System'],
  },
  {
    id: 'robotics-embedded',
    label: 'Robotics & Embedded Systems',
    x: 28,
    y: 82,
    summary:
      'Bridging software logic with physical computing through microcontrollers and sensors.',
    interests: ['Arduino Experimentation', 'Electronics Prototyping', 'C++ Learning'],
    projects: ['Hardware & Arduino Prototypes (Innovation Lab)'],
  },
  {
    id: 'agi-exploration',
    label: 'AGI Exploration',
    x: 26,
    y: 36,
    summary:
      'Studying foundational concepts around general reasoning, memory, and autonomous systems.',
    interests: ['AGI Concepts', 'Agentic Architectures', 'Multi-step Reasoning Loops'],
    projects: ['ARIS (Experimental)', 'Innovation Lab Research'],
  },
];

const MIND_MAP_PARTICLES = [
  { cx: 14, cy: 18, r: 1.1 },
  { cx: 88, cy: 16, r: 1.3 },
  { cx: 92, cy: 62, r: 1.0 },
  { cx: 10, cy: 64, r: 1.2 },
  { cx: 52, cy: 90, r: 1.1 },
  { cx: 36, cy: 24, r: 0.9 },
  { cx: 66, cy: 26, r: 0.9 },
];

export function GrowthJourneySection() {
  const [selectedMapNodeId, setSelectedMapNodeId] = useState<string>(MIND_MAP_NODES[0].id);

  const selectedMapNode =
    MIND_MAP_NODES.find((node) => node.id === selectedMapNodeId) ?? MIND_MAP_NODES[0];

  return (
    <section
      id="growth-journey"
      className="relative overflow-hidden border-t border-white/5 bg-[#080D1B] py-20 sm:py-28"
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute top-24 right-0 h-96 w-96 rounded-full bg-[#6366F1]/8 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-24 left-0 h-80 w-80 rounded-full bg-[#A855F7]/8 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
            05 // Growth Dashboard
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            MY GROWTH &amp; DEVELOPER JOURNEY
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            A transparent view of my technical learning progression, current exploration status,
            active software builds, and engineering mindset.
          </p>
        </motion.div>

        {/* 1. DEVELOPMENT JOURNEY */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#A855F7] uppercase">
                05.1 // Progression
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#F8FAFC]">
                Development Journey
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Sequential milestones across programming, AI, and hardware.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8">
            <motion.span
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              style={{ originY: 0 }}
              className="absolute bottom-2 left-0 top-2 w-px bg-gradient-to-b from-[#6366F1] via-[#A855F7]/70 to-[#6366F1]/20"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {JOURNEY_STEPS.map((step, idx) => (
                <motion.article
                  key={step.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group relative rounded-2xl border border-white/10 bg-[#0D1425]/85 p-5 transition-colors hover:border-[#6366F1]/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#6366F1]">
                      STAGE 0{idx + 1}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_10px_#A855F7] transition-transform group-hover:scale-125" />
                  </div>
                  <h4 className="mt-2.5 text-sm font-semibold text-[#F8FAFC]">{step.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{step.focus}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* 2. TECHNOLOGY EXPLORATION DASHBOARD */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#6366F1] uppercase">
                05.2 // Exploration Status
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#F8FAFC]">
                Technology Exploration Dashboard
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Current stage per technology — no arbitrary percentages.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_DASHBOARD.map((tech, idx) => {
              const Icon = tech.icon;
              const style = TECH_TONE_STYLES[tech.tone];
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1425]/85 p-5 transition-colors hover:border-[#6366F1]/45"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B] text-[#6366F1] transition-transform duration-300 group-hover:scale-105 group-hover:text-[#A855F7]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#F8FAFC]">{tech.name}</h4>
                      <span
                        className={`mt-1.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${style.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {tech.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 3. PROJECT DEVELOPMENT TRACKER */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#A855F7] uppercase">
                05.3 // Active Builds
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#F8FAFC]">
                Project Development Tracker
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Actual development status across all 6 portfolio projects.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioConfig.projects.map((project, idx) => {
              const toneStyle = TECH_TONE_STYLES[project.statusTone];
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  whileHover={{ y: -2 }}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1425]/85 p-5 transition-colors hover:border-[#6366F1]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#6366F1]">
                        #{project.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${toneStyle.badge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 animate-pulse rounded-full ${toneStyle.dot}`}
                        />
                        {project.status}
                      </span>
                    </div>
                    <h4 className="mt-3 text-base font-semibold text-[#F8FAFC]">
                      {project.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#94A3B8]">{project.category}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#080D1B] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 4. PERSONALITY SECTION: THE MIND BEHIND THE CODE */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#6366F1] uppercase">
                05.4 // Engineering Mindset
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#F8FAFC]">
                THE MIND BEHIND THE CODE
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Core characteristics reflected in my interests and development approach.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MINDSET_TRAITS.map((trait, idx) => {
              const Icon = trait.icon;
              return (
                <motion.article
                  key={trait.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="group rounded-2xl border border-white/10 bg-[#0D1425]/85 p-5 transition-colors hover:border-[#A855F7]/45"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B] text-[#A855F7] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#A855F7]/40">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-[#F8FAFC]">{trait.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                    {trait.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 5. MY INNOVATION MIND MAP */}
        <div>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#A855F7] uppercase">
                05.5 // Interactive Map
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#F8FAFC]">
                My Innovation Mind Map
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Click any node connected to VARAD PATIL to inspect related interests and projects.
            </p>
          </div>

          <div className="grid gap-6 rounded-2xl border border-white/10 bg-[#0D1425]/80 p-5 sm:p-6 lg:grid-cols-12">
            {/* Interactive Mind Map Canvas */}
            <div className="relative min-h-[320px] overflow-hidden rounded-xl border border-white/10 bg-[#080D1B] sm:min-h-[360px] lg:col-span-7">
              <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Subtle ambient particles */}
                {MIND_MAP_PARTICLES.map((p, idx) => (
                  <circle
                    key={idx}
                    cx={p.cx}
                    cy={p.cy}
                    r={p.r * 0.45}
                    fill={idx % 2 === 0 ? '#6366F1' : '#A855F7'}
                    opacity="0.45"
                  />
                ))}

                {/* Connecting lines from center (50, 52) */}
                {MIND_MAP_NODES.map((node) => {
                  const isActive = node.id === selectedMapNodeId;
                  return (
                    <line
                      key={node.id}
                      x1="50"
                      y1="52"
                      x2={node.x}
                      y2={node.y}
                      stroke={isActive ? '#A855F7' : 'rgba(99, 102, 241, 0.32)'}
                      strokeWidth={isActive ? 0.6 : 0.32}
                      strokeDasharray={isActive ? undefined : '1.3 1.3'}
                    />
                  );
                })}
              </svg>

              {/* Central Node */}
              <div
                style={{ left: '50%', top: '52%' }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#6366F1]/70 bg-[#0D1425] px-4 py-2.5 text-center shadow-[0_0_30px_rgba(99,102,241,0.35)]"
              >
                <div className="flex items-center justify-center gap-1.5">
                  <Bot className="h-3.5 w-3.5 text-[#A855F7]" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#F8FAFC]">
                    VARAD PATIL
                  </span>
                </div>
              </div>

              {/* 5 Interactive Satellite Nodes */}
              {MIND_MAP_NODES.map((node) => {
                const isActive = node.id === selectedMapNodeId;
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedMapNodeId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    aria-pressed={isActive}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 max-w-[145px] truncate rounded-full border px-2.5 py-1.5 font-mono text-[10px] font-medium transition-colors sm:max-w-none sm:px-3 sm:text-[11px] ${
                      isActive
                        ? 'z-20 border-[#A855F7] bg-[#6366F1] text-white shadow-[0_0_24px_rgba(168,85,247,0.5)]'
                        : 'z-10 border-white/15 bg-[#0D1425]/95 text-[#94A3B8] hover:border-[#6366F1]/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {node.label}
                  </motion.button>
                );
              })}
            </div>

            {/* Selected Mind Map Node Inspector */}
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#080D1B]/90 p-5 sm:p-6 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMapNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="font-mono text-[11px] tracking-wider text-[#A855F7] uppercase">
                    Selected Domain
                  </span>
                  <h4 className="mt-2 text-xl font-semibold text-[#F8FAFC]">
                    {selectedMapNode.label}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {selectedMapNode.summary}
                  </p>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] tracking-wider text-[#94A3B8] uppercase">
                      Relevant Interests
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedMapNode.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-md border border-[#6366F1]/30 bg-[#6366F1]/10 px-2.5 py-1 font-mono text-[11px] text-[#A5B4FC]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[11px] tracking-wider text-[#94A3B8] uppercase">
                      Related Projects
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedMapNode.projects.map((proj) => (
                        <span
                          key={proj}
                          className="rounded-md border border-white/10 bg-[#0D1425] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC]"
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
