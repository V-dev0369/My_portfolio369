import { motion } from 'framer-motion';
import { Compass, Cpu, GraduationCap, Terminal } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

const HIGHLIGHT_ICONS = [GraduationCap, Terminal, Compass, Cpu];

export function AboutSection() {
  const { about } = portfolioConfig;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
            01 // About Me
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {about.heading}
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <div className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="text-base leading-relaxed text-[#94A3B8] sm:text-[1.0625rem]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Structured Highlights */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  whileHover={{ y: -2 }}
                  className="group rounded-2xl border border-white/10 bg-[#0D1425]/80 p-5 transition-colors hover:border-[#6366F1]/40"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B] text-[#6366F1] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#6366F1]/40">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#94A3B8] uppercase">
                        {item.label}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
