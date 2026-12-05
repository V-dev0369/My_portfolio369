import { motion } from 'framer-motion';
import { Bot, Cpu, FlaskConical, Network, Sparkles, Workflow } from 'lucide-react';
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

export function InnovationLabSection() {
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
          className="mb-12 max-w-2xl"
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
            innovative ideas. Items below represent ongoing research interests and prototypes
            rather than completed production milestones.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.innovationLab.map((item, idx) => {
            const Icon = LAB_ICONS[item.iconName];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#080D1B]/90 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A855F7]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1425] text-[#A855F7] transition-colors group-hover:border-[#A855F7]/40">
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
