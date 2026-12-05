import { Award, ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

/**
 * Renders verified achievements supplied in portfolioConfig.achievements.
 * Remains hidden when no verified achievements have been provided.
 */
export function AchievementsSection() {
  if (portfolioConfig.achievements.length === 0) {
    return null;
  }

  return (
    <section id="achievements" className="relative border-t border-white/5 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#6366F1] uppercase">
            Milestones
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Achievements &amp; Credentials.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.achievements.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/10 bg-[#0D1425]/85 p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A855F7]">
                  <Award className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                {item.date && <span className="font-mono text-xs text-[#94A3B8]">{item.date}</span>}
              </div>
              <h3 className="mt-3 text-base font-semibold text-[#F8FAFC]">{item.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#A5B4FC]">{item.issuer}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{item.description}</p>
              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#6366F1] hover:underline"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
