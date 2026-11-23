# Sahaya Savari F | AI/ML and Full Stack Portfolio

Personal portfolio and engineering showcase of **Sahaya Savari F**, an M.Sc. Artificial Intelligence student at St. Joseph's College (Autonomous), Tiruchirappalli, and a Digital Marketing Intern at HodoLabs.

**Website:** https://sahayasavari.dev  
**Source code:** https://github.com/sahaya-savari/portfolio  
**Firebase hosting URL:** https://sahaya-savari-portfolio.web.app

## Overview

This portfolio presents AI/ML work, full-stack projects, education, experience, certifications, technical writing, and an interactive AI assistant. The interface combines responsive layouts with motion and 3D elements.

### Features

- React-based responsive portfolio with TanStack Router navigation
- Dedicated AI assistant at `/ai` with chat and developer-oriented interfaces
- Project showcase, resume, experience, certifications, and blog sections
- UI animations using Framer Motion, Magic UI components, and Three.js
- SEO support through canonical metadata, structured data, robots directives, and a sitemap
- Asset loading and navigation prefetch optimizations
- Automated testing and static production builds

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript 5, Vite 8 |
| Routing | TanStack Router, TanStack Start dependencies |
| Styling | Tailwind CSS 4, Radix UI, Lucide Icons |
| Animation | Framer Motion, Three.js, GSAP |
| Data | TanStack React Query, browser storage |
| Quality | Vitest, ESLint, Prettier, TypeScript |
| Deployment | Firebase Hosting, GitHub Pages and GitLab Pages configurations |

## Portfolio Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/about` | Background and education |
| `/skills` | Technical skills |
| `/projects` | Featured engineering projects |
| `/experience` | Professional experience |
| `/certifications` | Courses and credentials |
| `/blog` | Articles and updates |
| `/resume` | Resume |
| `/contact` | Contact details |
| `/ai` | Interactive portfolio assistant |

## Featured Work

- **PrepMind AI:** AI-assisted interview preparation platform.
- **Daily Spark:** Habit and productivity application across web and app platforms.
- **SLI Vault:** Flutter-based Android application.
- **NelSync AI:** Smart paddy procurement optimization project, overall champion at AIxcelerate 2026.
- **NeuraGenZers:** Campus platform and attendance planning project, fifth place at VibeCraft 2026.

## Education and Experience

**M.Sc. Artificial Intelligence**  
St. Joseph's College (Autonomous), Tiruchirappalli

**B.Sc. Data Science**  
Thiagarajar College, Madurai

**Digital Marketing Intern, HodoLabs**  
Work involving SEO research, website performance analysis, technical audits, and digital marketing activities.

## Local Development

### Requirements

- Node.js 20 or later
- npm 10 or later

### Setup

```bash
git clone https://github.com/sahaya-savari/portfolio.git
cd portfolio
npm install
npm run dev
```

Vite typically serves the development site at `http://localhost:5173`. Use the URL printed in your terminal.

### Available Commands

```bash
npm test            # Run Vitest tests
npm run typecheck   # Check TypeScript
npm run lint        # Run ESLint
npm run format      # Format with Prettier
npm run build       # Create production build
npm run preview     # Preview production build
```

## Project Layout

```text
src/
├── components/
│   ├── magicui/
│   └── ui/
├── layouts/
├── pages/
├── routes/
├── sections/
├── lib/
└── test/
```

## Hosting and Backups

The official public address is **https://sahayasavari.dev**. Firebase Hosting is configured to serve the production client build from `dist/client`.

- **Primary source repository:** https://github.com/sahaya-savari/portfolio
- **Firebase hosting:** https://sahaya-savari-portfolio.web.app
- **GitHub Pages:** Deployment configuration in `.github/workflows/deploy-pages.yml`
- **GitLab Pages:** Backup deployment configuration in `.gitlab-ci.yml`

Deployment configurations do not by themselves confirm that a mirror is synchronized or that every hosting endpoint is currently live.

## Quality and Performance

The project includes automated test, lint, typecheck, and build commands. Performance and accessibility should be assessed against current production builds. Historical Lighthouse scores and test counts are not presented as current guarantees.

## Documentation

See [the portfolio changelog](docs/portfolio/CHANGELOG.md) for release history and technical changes.

## Contact

- **Website:** https://sahayasavari.dev
- **GitHub:** https://github.com/sahaya-savari
- **Projects:** https://sahayasavari.dev/projects
- **Resume:** https://sahayasavari.dev/resume

Maintained by **Sahaya Savari F**.
