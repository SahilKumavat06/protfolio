# Sahil Kumavat — Portfolio

A production-ready personal portfolio built with React.js, React Router, Framer Motion and EmailJS.

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

## Build for production

```bash
npm run build
npm run preview
```

The optimized site is output to `dist/`.

## Before you deploy

1. **Resume** — add your resume file at `public/resume.pdf` (the Hero section's "Download Resume" button links to `/resume.pdf`).
2. **Social links** — update `github` and `linkedin` URLs in `src/constants/data.js`.
3. **EmailJS** — the contact form is wired to your EmailJS service, template and public key in `src/constants/data.js`. Confirm your EmailJS template includes `from_name`, `from_email`, `subject` and `message` variables so submissions arrive with the right fields.
4. **Project links** — replace the placeholder `#` GitHub/demo links in `src/constants/data.js` with your real repository and live demo URLs.
5. **Project images** — the project cards use a generated initials placeholder; drop real screenshots into `src/assets/` and reference them in `PROJECTS` if you'd like actual images.

## Project structure

```
src/
  components/   Reusable UI components (Navbar, Hero, Skills, Projects, ...)
  pages/        Route-level pages (Home, NotFound)
  assets/       Images, including your profile photo
  styles/       Global design tokens and base styles
  hooks/        Custom hooks (active section, dark mode, counters, typing effect)
  utils/        Small helper functions
  constants/    Centralized content and configuration
```

## Tech stack

- React 18 + Vite
- React Router
- Framer Motion (subtle scroll/hover animations)
- React Icons
- EmailJS (`@emailjs/browser`) for the contact form
- Plain CSS with a CSS custom-property design system (light + dark theme)
