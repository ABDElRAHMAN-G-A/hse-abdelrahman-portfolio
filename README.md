# HSE ABD EL RAHMAN — Portfolio

> **Understand the Hazard. Prevent the Accident. Protect Life.**

The bilingual (English / Arabic) portfolio website of **Abdel Rahman Gamal**, HSE Supervisor.
It has a dark industrial design with safety-orange accents, a lightweight 3D hero, and a full right-to-left Arabic layout.

## Features

- **Seven sections**: Hero, About, Professional Skills, Certifications, Experience, Projects and Contact.
- **English and Arabic** with a working language switcher and a correct RTL layout.
  - The site follows the visitor's browser language.
  - The visitor's choice is remembered.
  - A link can force a language: `?lang=ar` or `?lang=en`.
- **3D hero**: a Three.js safety-helmet scene.
  - It loads in its own chunk after the page has painted.
  - It pauses when off-screen and shows a still frame when the visitor prefers reduced motion.
- **Animation**: cinematic hero entrance, scroll reveals, parallax, cursor-following glow cards, 3D-tilt project cards, a scroll-progress bar and a safety-tape marquee.
- **Honest counters**: the numbers are calculated from the site's own content (skills, projects, certifications). No invented statistics.
- **Project details**: each project opens an accessible dialog with focus trapping, Escape to close and focus restore.
- **Contact**: email (with a copy button), WhatsApp, CV download, and a contact form that opens the visitor's email app. No backend is needed.
- **SEO**:
  - Meta description and keywords.
  - Open Graph and Twitter cards with a 1200×630 preview image.
  - JSON-LD `Person` data.
  - Web manifest, icons and `robots.txt`.
- **Accessibility**: skip link, landmarks, visible focus rings, keyboard-operable menu and dialog, `prefers-reduced-motion` support. Checked with axe-core with no violations in English, Arabic and on mobile.

## Tech stack

React 19 · Vite 8 · Tailwind CSS 4 · Framer Motion · Three.js · Lucide icons · self-hosted variable fonts (Space Grotesk, Inter, Cairo).

## Getting started

Requires **Node.js 20.19+** (or 22.12+).

```bash
npm install       # install dependencies
npm run dev       # start the dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build → http://localhost:4173
npm run lint      # ESLint
npm run format    # Prettier
```

## Editing your content

All personal content lives in **`src/data/`**, one file per topic. Text written as `{ en: '…', ar: '…' }` is shown in the matching language.

| File                         | What it controls                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------- |
| `src/data/profile.js`        | Name, role, slogan, photo, CV file, email, WhatsApp                               |
| `src/data/skills.js`         | The 10 professional skills (icon, title, description)                             |
| `src/data/certifications.js` | Certifications. Issuer, date, ID and verification link appear only once filled in |
| `src/data/experience.js`     | Experience cards and the "My HSE approach" steps                                  |
| `src/data/projects.js`       | Project cards, images and the key topics shown in each project's dialog           |
| `src/data/stats.js`          | Animated counters. Add only real numbers you can back up                          |
| `src/i18n/translations.js`   | Interface text (menus, headings, buttons, form labels) in both languages          |

### Before publishing: replace the placeholders

These are marked `PLACEHOLDER` in the code.

- [ ] **Photo**: add your photo to `public/images/` and update `photo` in `profile.js`. Then set `photoIsPlaceholder: false`.
- [ ] **CV**: replace `public/cv/Abdel-Rahman-Gamal-CV.pdf` with your real CV. Keep the same file name, or update `cv.file`.
- [ ] **Email**: set `contact.email` in `profile.js`.
- [ ] **WhatsApp**: set `contact.whatsapp` (digits only, with country code, e.g. `2010XXXXXXXX`) and `contact.whatsappLabel` in `profile.js`.
- [ ] **Experience**: fill in the company, location and period in `experience.js`, and adjust the responsibilities to match your real work.
- [ ] **OSHA certificate** (optional): add the issuer, date, credential ID and verification link in `certifications.js`.
- [ ] **Project images** (optional): replace the SVG illustrations in `public/images/projects/` with real photos and update the `image` paths.
- [ ] **Site URL**: on GitHub Pages this is set automatically by the deploy workflow. On another host, set `VITE_SITE_URL` (e.g. `https://www.your-domain.com`) in `.env` or in the host's environment variables. This makes the canonical link, Open Graph and structured-data URLs absolute.

## Project structure

```
public/                 static files (icons, OG image, CV, images)
src/
  data/                 ← your editable content
  i18n/                 translations + language provider (RTL handling)
  components/
    sections/           Hero, About, Skills, Certifications, Experience, Projects, Contact
    layout/             Navbar (with mobile menu), Footer, ScrollProgress, BackToTop
    three/              Three.js hero scene (lazy-loaded)
    ui/                 reusable building blocks (cards, counter, dialog, buttons…)
  lib/                  small helpers and hooks
  index.css             Tailwind theme (colours, fonts) and custom utilities
```

## Deployment

`npm run build` produces a static site in `dist/` that uses relative paths. You can host it on any static host:

- **Netlify / Vercel / Cloudflare Pages**: build command `npm run build`, output directory `dist`.
- **GitHub Pages** (set up): `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**. The live site is at `https://abdelrahman-g-a.github.io/hse-abdelrahman-portfolio/`, and each run is listed under the **Actions** tab.
