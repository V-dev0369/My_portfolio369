import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Cpu, FlaskConical, Network, Sparkles, Workflow } from 'lucide-react';
import { useState } from 'react';
import { portfolioConfig, type LabExperiment } from '../config/portfolio';

const LAB_ICONS: Record<LabExperiment['iconName'], typeof Network> = {
  network: Network,
  sparkles: Sparkles,
  bot: Bot,
  cpu: Cpu,
  workflow: Workflow,
};

const TAG_STYLES: Record<LabExperiment['tag'], string> = {
  'Research Interest': 'border-[#A855F7]/35 bg-[#A855F7]/10 text-[#D8B4FE]',
  'Active Experiment': 'border-[#6366F1]/35 bg-[#6366F1]/10 text-[#A5B4FC]',
  'Hardware Exploration': 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
};

interface NetworkNode {
  id: string;
  shortLabel: string;
  x: number;
  y: number;
  linksTo: string[];
}

const NETWORK_NODES: NetworkNode[] = [
  {
    id: 'ai-orchestration',
    shortLabel: 'AI Orchestration',
    x: 50,
    y: 22,
    linksTo: ['agi-concepts', 'personal-ai-assistants', 'ai-automation'],
  },
  {
    id: 'agi-concepts',
    shortLabel: 'AGI Exploration',
    x: 18,
    y: 48,
    linksTo: ['ai-orchestration', 'personal-ai-assistants'],
  },
  {
    id: 'personal-ai-assistants',
    shortLabel: 'ARIS',
    x: 50,
    y: 56,
    linksTo: ['ai-orchestration', 'agi-concepts', 'ai-automation', 'arduino-embedded'],
  },
  {
    id: 'arduino-embedded',
    shortLabel: 'Arduino',
    x: 24,
    y: 82,
    linksTo: ['personal-ai-assistants', 'ai-automation'],
  },
  {
    id: 'ai-automation',
    shortLabel: 'Automation',
    x: 80,
    y: 66,
    linksTo: ['ai-orchestration', 'personal-ai-assistants', 'arduino-embedded'],
  },
];

const NETWORK_EDGES: [NetworkNode, NetworkNode][] = [
  [NETWORK_NODES[0], NETWORK_NODES[1]],
  [NETWORK_NODES[0], NETWORK_NODES[2]],
  [NETWORK_NODES[0], NETWORK_NODES[4]],
  [NETWORK_NODES[1], NETWORK_NODES[2]],
  [NETWORK_NODES[2], NETWORK_NODES[3]],
  [NETWORK_NODES[2], NETWORK_NODES[4]],
  [NETWORK_NODES[3], NETWORK_NODES[4]],
];

export function InnovationLabSection() {
  const [activeNodeId, setActiveNodeId] = useState<string>(NETWORK_NODES[0].id);

  const activeExperiment =
    portfolioConfig.innovationLab.find((item) => item.id === activeNodeId) ??
    portfolioConfig.innovationLab[0];

  const activeNetworkNode =
    NETWORK_NODES.find((node) => node.id === activeNodeId) ?? NETWORK_NODES[0];

  return (
    <section
      id="innovation-lab"
      className="relative overflow-hidden border-t border-white/5 bg-[#0D1425]/40 py-20 sm:py-28"
    >
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A855F7]/30 bg-[#A855F7]/10 px-3 py-1">
            <FlaskConical className="h-3.5 w-3.5 text-[#A855F7]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#D8B4FE] uppercase">
              04 // Innovation Lab
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Exploring Beyond What&apos;s Possible.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
            An experimental space for exploring emerging technologies, intelligent systems, and
            innovative ideas. Hover or select any node in the technology network to inspect how
            these explorations connect.
          </p>
        </motion.div>

        {/* Interactive Connected Technology Network */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-10 grid gap-6 rounded-2xl border border-white/10 bg-[#080D1B]/90 p-5 sm:p-6 lg:grid-cols-12"
        >
          {/* Interactive Graph */}
          <div className="relative min-h-[260px] overflow-hidden rounded-xl border border-white/10 bg-[#0D1425]/60 sm:min-h-[300px] lg:col-span-7">
            <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {NETWORK_EDGES.map(([a, b]) => {
                const isConnected =
                  a.id === activeNodeId || b.id === activeNodeId;
                return (
                  <line
                    key={`${a.id}-${b.id}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={isConnected ? '#A855F7' : 'rgba(99, 102, 241, 0.25)'}
                    strokeWidth={isConnected ? 0.55 : 0.3}
                    strokeDasharray={isConnected ? undefined : '1.2 1.2'}
                  />
                );
              })}
            </svg>

            {NETWORK_NODES.map((node) => {
              const isActive = node.id === activeNodeId;
              const isLinked = activeNetworkNode.linksTo.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setActiveNodeId(node.id)}
                  onFocus={() => setActiveNodeId(node.id)}
                  onClick={() => setActiveNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  aria-pressed={isActive}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'z-20 scale-105 border-[#A855F7] bg-[#6366F1] text-white shadow-[0_0_24px_rgba(99,102,241,0.55)]'
                      : isLinked
                        ? 'z-10 border-[#6366F1]/60 bg-[#0D1425] text-[#F8FAFC]'
                        : 'border-white/15 bg-[#080D1B]/95 text-[#94A3B8] hover:border-[#6366F1]/50 hover:text-[#F8FAFC]'
                  }`}
                >
                  {node.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Active Node Inspector */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0D1425]/80 p-5 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExperiment.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-wider text-[#6366F1] uppercase">
                    Selected Node
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                      TAG_STYLES[activeExperiment.tag]
                    }`}
                  >
                    {activeExperiment.tag}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-[#F8FAFC]">
                  {activeExperiment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {activeExperiment.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeExperiment.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-white/10 bg-[#080D1B] px-2.5 py-1 font-mono text-[11px] text-[#F8FAFC]/85"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 border-t border-white/10 pt-3 font-mono text-[11px] text-[#94A3B8]">
              Connected to:{' '}
              <span className="text-[#A5B4FC]">
                {activeNetworkNode.linksTo
                  .map((id) => NETWORK_NODES.find((n) => n.id === id)?.shortLabel)
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Full Showcase Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.innovationLab.map((item, idx) => {
            const Icon = LAB_ICONS[item.iconName];
            const isHighlighted = item.id === activeNodeId;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onMouseEnter={() => setActiveNodeId(item.id)}
                className={`group relative flex flex-col justify-between rounded-2xl border bg-[#080D1B]/90 p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                  isHighlighted
                    ? 'border-[#A855F7]/50 shadow-[0_12px_32px_-16px_rgba(168,85,247,0.35)]'
                    : 'border-white/10 hover:border-[#A855F7]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1425] text-[#A855F7] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#A855F7]/40">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        TAG_STYLES[item.tag]
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-white/10 bg-[#0D1425] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
