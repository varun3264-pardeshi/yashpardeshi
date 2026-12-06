# Yash Pardeshi — Interactive 3D Universe Portfolio

**Live Demo:** https://varun3264-pardeshi.github.io/yashpardeshi/  
**Location:** Indore, MP, India

An interactive Three.js + React Three Fiber 3D portfolio showcasing full-stack engineering, applied AI/ML, computer vision, aerospace simulation, and verified credentials.

## Highlights

- **Opening Smoke Reveal & 3D Particle Morph:** Volumetric WebGL mist curtain and animated `PORTFOLIO → YASH PARDESHI` particle convergence framing the studio portrait.
- **About Me Dossier (`#about`):** Background, Medicaps University B.Tech CSE highlights (`80.2%`), BSERC Top-Cohort Letter of Recommendation, ISRO BAH & SIH Top 100 achievements, and engineering pillars.
- **Featured Projects (`#work`):** 6 interactive showcase rows with live previews (`Everyday Toolkit`, `Delta-Wing Simulator`, `Antariksh Sankalp`, `Tactical Threat AI`, `3D Web Engine`, `HealthCare 360 Suite`).
- **BSERC Experience (`#experience`):** Dedicated section highlighting AI Tech Intern (Generative AI), Def-Space Autumn Intern (Aerospace & UAV Simulation, LoR), Def-Space Summer Intern (AI & Military Intelligence), and AI/ML Peer Mentor roles.
- **17 Interactive 3D Flip Credentials (`#credentials`):** Searchable, filterable credential cards that flip 180° in 3D to reveal citations and open a full-screen reader modal.
- **Direct Recruiter Contact (`#contact`):** One-click `mailto:`, Gmail web compose, and Outlook web compose fallbacks, plus one-click email copy and resume download.
- **Responsive Mobile 3D Framing:** Adaptive camera FOV and two-line stacked `YASH / PARDESHI` particle layout for clean presentation on narrow phone screens.

## Tech Stack

- **Frontend & 3D:** React 19, TypeScript, Three.js, React Three Fiber, Motion
- **Tooling & Testing:** Vite 6, Vitest

## Local Development

```bash
npm install
npm run dev      # Start dev server on http://127.0.0.1:5175
npm run test     # Run Vitest unit tests
npm run build    # Typecheck (tsc --noEmit) and build production dist/
```

## Deployment

Configured for GitHub Pages (`vite.config.ts` uses `base: './'`) via [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on push to `main`.
