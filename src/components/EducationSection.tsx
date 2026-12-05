import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
            05 // Academic Foundation
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Education.
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8">
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-[#6366F1] via-[#A855F7]/60 to-white/10"
          />
          {portfolioConfig.education.map((edu) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              whileHover={{ y: -2 }}
              className="relative rounded-2xl border border-white/10 bg-[#0D1425]/85 p-6 transition-colors hover:border-[#6366F1]/40 sm:p-8"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[32px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#6366F1] bg-[#080D1B] sm:-left-[40px]"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#6366F1]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080D1B] text-[#6366F1]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F8FAFC]">{edu.institution}</h3>
                    <p className="mt-1 text-sm font-medium text-[#A5B4FC]">{edu.degree}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{edu.focus}</p>
                  </div>
                </div>

                <span className="rounded-full border border-[#6366F1]/35 bg-[#6366F1]/10 px-3 py-1 font-mono text-xs text-[#A5B4FC]">
                  {edu.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
