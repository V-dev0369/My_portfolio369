import { Mail } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const { profile, contact } = portfolioConfig;

  return (
    <footer className="border-t border-white/10 bg-[#080D1B] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#F8FAFC] uppercase">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">{profile.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1425] text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1425] text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1425] text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
