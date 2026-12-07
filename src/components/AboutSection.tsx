import { motion } from 'framer-motion';
import { Compass, Cpu, Download, GraduationCap, Terminal } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const HIGHLIGHT_ICONS = [GraduationCap, Terminal, Compass, Cpu];

export function AboutSection() {
  const { about, profile, contact } = portfolioConfig;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* LEFT: Personal Photograph Portrait (renders above intro on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[340px] md:col-span-5 md:max-w-none"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative"
            >
              {/* Soft purple-blue background glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#6366F1]/25 via-[#A855F7]/20 to-transparent opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* 4:5 Rounded Rectangular Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#6366F1]/35 bg-[#0D1425] shadow-2xl transition-colors duration-300 group-hover:border-[#A855F7]/55">
                <img
                  src={profile.profileImage}
                  alt="Varad Patil — Python Developer and Computer Science Engineering student at TKIET"
                  className="h-full w-full scale-[1.45] object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.5]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1B]/80 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-[#080D1B]/80 px-4 py-2.5 backdrop-blur-md">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#F8FAFC]">
                    VARAD PATIL
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#A5B4FC]">
                    FY CSE • TKIET
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: About Me Content */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
                01 // About Me
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                {about.heading}
              </h2>
            </motion.div>

            <div className="mt-6 space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="text-base leading-relaxed text-[#94A3B8] sm:text-[1.03rem]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Education & Technical Interests Grid */}
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {about.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -2 }}
                    className="group rounded-xl border border-white/10 bg-[#0D1425]/80 p-4 transition-colors hover:border-[#6366F1]/40"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#080D1B] text-[#6366F1] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-wider text-[#94A3B8] uppercase">
                          {item.label}
                        </p>
                        <h3 className="mt-0.5 text-xs font-semibold text-[#F8FAFC]">
                          {item.value}
                        </h3>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#94A3B8]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Action Buttons: GitHub, LinkedIn, Resume */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D1425] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#6366F1]/50 hover:bg-white/5"
              >
                <GitHubIcon className="h-4 w-4 text-[#6366F1]" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#0D1425] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#6366F1]/50 hover:bg-white/5"
              >
                <LinkedInIcon className="h-4 w-4 text-[#6366F1]" />
                <span>LinkedIn</span>
              </a>

              {profile.resumeUrl && !profile.isResumePlaceholder && (
                <a
                  href={profile.resumeUrl}
                  download="Varad_Patil_Resume.pdf"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5558E6]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
