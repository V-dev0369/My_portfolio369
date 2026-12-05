import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, Layers } from 'lucide-react';
import { portfolioConfig, type SkillCategory } from '../config/portfolio';

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  brain: Brain,
  layers: Layers,
  cpu: Cpu,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-white/5 bg-[#0D1425]/35 py-20 sm:py-28">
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
              02 // Technical Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Skills &amp; Exploration Areas.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Honest overview of current development languages, AI experimentation, software tooling,
            and hardware prototyping.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {portfolioConfig.skills.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-2xl border border-white/10 bg-[#0D1425]/85 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6366F1]/40"
              >
                <div className="flex items-center gap-3.5">
                  <motion.div
                    whileHover={{ rotate: 6, scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B] text-[#6366F1] transition-colors group-hover:border-[#6366F1]/40 group-hover:text-[#A855F7]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <div>
                    <h3 className="text-base font-semibold text-[#F8FAFC]">{category.title}</h3>
                    <p className="text-xs text-[#94A3B8]">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {category.items.map((skill, sIdx) => (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 + sIdx * 0.04 }}
                      whileHover={{ x: 3 }}
                      className="rounded-xl border border-white/5 bg-[#080D1B]/70 px-4 py-3 transition-colors hover:border-white/15"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#F8FAFC]">{skill.name}</span>
                        {skill.qualifier && (
                          <span className="rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#A5B4FC]">
                            {skill.qualifier}
                          </span>
                        )}
                      </div>
                      {skill.note && (
                        <p className="mt-1 text-xs text-[#94A3B8]">{skill.note}</p>
                      )}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
