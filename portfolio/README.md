# Yash Pratap Singh — Frontend Developer Portfolio

A responsive portfolio presenting verified frontend experience, education, and project contributions. Built with React, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion, React Hook Form, Zod, Lucide, and Sonner.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite. Production checks:

```bash
npm run lint
npm run build
npm run preview
```

## Content

Structured portfolio content lives in `src/data/portfolio.ts`, with supporting page copy in the relevant section components. The current project entries describe professional and project contributions without publishing confidential details or implying sole ownership.

The contact form validates the entered details and opens the visitor's email application with a prepared message. It does not claim to send data through a backend.

## Deploy

- **Vercel:** Import the repository, framework preset **Vite**, build command `npm run build`, output directory `dist`.
- **Netlify:** Import the repository, build command `npm run build`, publish directory `dist`.
- **Cloudflare Pages:** Connect the repository, framework preset **Vite**, build command `npm run build`, output directory `dist`.

Netlify SPA routing and cache headers are defined in `public/_redirects` and `public/_headers`.

## Design system

The interface uses a warm off-white foundation, crisp near-black typography, fine gray borders, and a restrained electric-blue accent. Space Grotesk carries expressive editorial headings, Inter keeps body text readable, and DM Mono supports technical labels. The recurring numbered labels, fine grid lines, technical signal panels, and framed browser views form the visual identity. Motion simplifies on mobile and respects reduced-motion preferences.

## Structure

```text
src/
  components/layout    Header and footer
  components/sections  Homepage sections
  components/ui        Shared reveal, heading, and pill primitives
  data                  Centralized portfolio content
  pages                 Home and data-driven project route
  types                 Shared TypeScript models
```

Routes are code-split at the project-detail level. Semantic landmarks, a skip link, visible focus treatment, labeled inputs, live form errors, and reduced-motion fallbacks are included. Responsive layouts recompose at tablet and mobile breakpoints rather than relying on a single stacked desktop layout.
