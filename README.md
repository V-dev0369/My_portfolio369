# Varad Patil — Developer Portfolio

> *"Exploring Intelligence. Engineering Possibilities. Building the Future."*

Personal developer portfolio for **Varad Patil** — First-Year Computer Science Engineering (FY CSE) student at **TKIET (Tatyasaheb Kore Institute of Engineering and Technology)**, focused on Python development, artificial intelligence, automation, and intelligent systems.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (`prefers-reduced-motion` aware)
- **Icons:** Lucide React & custom SVG icons
- **Visuals:** Interactive 3D-projected HTML5 Canvas neural network (`NeuralSphere`)
- **Deployment:** Vercel (`vercel.json` security headers)

## Features & Sections

- **Hero Section:** Introduction, focus tags, interactive 3D-projected neural node sphere, social links, and resume download handler.
- **About Me:** Engineering journey, technical interests, and learning-by-building philosophy.
- **Technical Skills:** Categorized capabilities across Programming, Artificial Intelligence, Software Development, and Hardware & Embedded Systems (without misleading percentage bars).
- **Featured Projects:** 6 projects (`FindIt-AI`, `ARIS`, `Spend Guard`, `Smart Hospitality System`, `RemoteOK Python Job Notifier`, and `NovaAI`) with interactive architecture & scope modals, real screenshots where available, and strict private-repository protection.
- **Innovation Lab:** Ongoing research interests and prototypes (AI Orchestration, AGI Concepts, Personal AI Assistants, Arduino & Embedded Systems, AI Automation).
- **Education & Contact:** TKIET FY CSE timeline, copyable email (`vsure4554@gmail.com`), and `mailto:` email composer.

## Folder Structure

```text
├── public/
│   ├── favicon.svg
│   └── projects/              # Project screenshots (FindIt-AI & Smart Hospitality)
├── docs/
│   └── GITHUB_PROFILE_README.md
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── InnovationLabSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── NeuralSphere.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── SkillsSection.tsx
│   │   └── SocialIcons.tsx
│   ├── config/
│   │   └── portfolio.ts       # Centralized portfolio data & placeholders
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build
```

On Windows PowerShell (if `npm.ps1` is restricted by execution policy), use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

Or double-click `run-portfolio.bat` in the project root.

## Configuration

All personal links, project details, and optional resume/achievement fields are managed in `src/config/portfolio.ts`:

- **Resume PDF:** Place your resume at `public/resume.pdf`, set `profile.resumeUrl: '/resume.pdf'`, and set `profile.isResumePlaceholder: false`.
- **Achievements:** Add verified entries to `portfolioConfig.achievements` (hidden automatically while empty).

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Vite** preset (`Build Command`: `npm run build`, `Output Directory`: `dist`) and deploy.

## Connect

- **GitHub:** [github.com/V-dev0369](https://github.com/V-dev0369)
- **LinkedIn:** [linkedin.com/in/varad-patil369](https://www.linkedin.com/in/varad-patil369/)
- **Email:** [vsure4554@gmail.com](mailto:vsure4554@gmail.com)
