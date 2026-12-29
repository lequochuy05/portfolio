# Le Quoc Huy — Backend Developer Portfolio

Personal developer portfolio showcasing backend-focused projects, technical stack, education, downloadable CVs, and a contact form.

## Tech Stack

- **UI & Styling:** React `19.2`, Tailwind CSS `3.4`, PostCSS, Autoprefixer
- **Typography:** Bricolage Grotesque & Be Vietnam Pro (non-blocking Google Fonts with `display=swap`)
- **Build & Tooling:** Vite `8.4`, `@vitejs/plugin-react` `6`, ESLint `9`
- **Visuals & Motion:** Pure Canvas 2D particle engine (`1,500` desktop / `500` mobile particles morphing sphere → torus → 3-tier database → `HELLO`), pure CSS 3D technology carousel, magnetic buttons, custom cursor ring (mouse-only), scroll progress bar — all respecting `prefers-reduced-motion`
- **Contact:** `@emailjs/browser` `4.4`
- **CI:** GitHub Actions (`npm ci`, `npm run lint`, `npm run build` on Node `22`)

## Features

- **Hero:** Letter-by-letter animated name, Canvas 2D interactive particle sphere (mouse repulsion, cyan tether lines, click shockwave), and a 2-track **Get my CV** dropdown (`Backend / Full-Stack` and `Web Developer`).
- **Projects:**
  - *QR Ordering System* — Java, Spring Boot, WebSocket, PostgreSQL, React (`Live Demo` + `Source Code`, lazy-loaded muted walkthrough video with Play/Pause control).
  - *Onix - Shoes Shop* — Kotlin, Android SDK, Firebase (`Source Code`, illustrative phone-fan demo preview).
  - *Hotel Management System* — PHP, MySQL, JavaScript, RBAC (`Source Code`, illustrative 24-room occupancy demo preview).
- **Toolbox:** Pure CSS 3D rotating ring of 8 core technologies plus marquee ribbon (switches to a static grid under `prefers-reduced-motion`).
- **About & Experience:** Optimized WebP portrait, copy-to-clipboard email button, VKU backend background, and numbered journey cards.
- **Contact:** EmailJS form with `trim`, `maxLength`, email format check, focus-on-first-error, `autoComplete`, dismissible auto-closing toasts, and direct `mailto:` fallback.

## Getting Started

```bash
git clone https://github.com/lequochuy05/portfolio.git
cd portfolio
npm ci
cp .env.example .env
npm run dev
```

Fill in `.env` using your EmailJS dashboard credentials before sending real messages.

## Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID used by the contact form |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID for outgoing contact messages |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key (client-side) |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run lint` | Run ESLint across the repository |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
.
├── .agents/skills/pre-deploy-check/   # Pre-deployment checklist skill
├── .github/workflows/ci.yml           # CI workflow (lint + build)
├── public/
│   ├── assets/                        # WebP avatar, logo, UI/social SVG icons
│   ├── cv/                            # Downloadable PDF CVs (FS & Web)
│   ├── textures/project/project1.mp4  # QR Ordering System demo video
│   ├── og-image.png                   # 1200x630 Open Graph preview image
│   └── robots.txt
└── src/
    ├── components/                    # Alert, CvDownloadMenu, CustomCursor, MagneticButton, ParticleBackground, ScrollProgressBar
    ├── constants/index.js             # Profile, nav links, CV options, toolbox, projects, experience
    ├── hooks/                         # useAlert, useInView
    ├── sections/                      # Navbar, Hero, Projects, Toolbox, About, Experience, Contact, Footer
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Notes Before Production Deploy

Once your production domain is finalized, add:
- `<link rel="canonical" href="https://<your-domain>/" />` and `og:url` in `index.html`
- Absolute URLs (`https://<your-domain>/og-image.png`) for `og:image` and `twitter:image`
- `public/sitemap.xml` and `Sitemap: https://<your-domain>/sitemap.xml` in `public/robots.txt`
