# Le Quoc Huy — Backend Developer Portfolio

Personal developer portfolio showcasing backend-focused projects, technical stack, education, downloadable CVs, and a contact form.

## Tech Stack

- **UI & Styling:** React `19.2`, Tailwind CSS `3.4`, PostCSS, Autoprefixer
- **Build & Tooling:** Vite `8`, `@vitejs/plugin-react` `6`, ESLint `9`
- **3D & Motion:** Three.js `0.183`, React Three Fiber `9.5`, Drei `10.7`, `react-globe.gl` `2.37`, GSAP `3.14`
- **Contact:** `@emailjs/browser` `4.4`
- **CI:** GitHub Actions (`npm ci`, `npm run lint`, `npm run build` on Node `22`)

## Features

- **Hero:** Backend-focused positioning, quick stack overview card, and a 2-track **Download CV** dropdown (`Backend / Full-Stack` and `Web Developer`).
- **About:** Optimized WebP portrait, backend stack overview, clipboard email copy, and a responsive, viewport-lazy 3D Globe.
- **Projects:**
  - *QR Ordering System* — Java, Spring Boot, WebSockets, PostgreSQL, React (`Live Demo` + `Source Code`, 3D monitor preview).
  - *Onix - Shoes Shop* — Kotlin, Android SDK, Firebase (`Source Code`).
  - *Hotel Management System* — PHP, MySQL, JavaScript (`Source Code`).
- **Experience:** Interactive cards paired with a viewport-lazy 3D developer avatar.
- **Contact:** EmailJS form with client-side `trim`, `maxLength`, email validation, accessible dismissible auto-closing toasts, and direct `mailto:` fallback.
- **Performance & Resilience:** `IntersectionObserver` lazy mounting for all 3D scenes/Globe, separate lazy chunks keeping Three.js off the initial load, non-blocking Fontshare webfont loading (`font-display: swap`), and `ThreeErrorBoundary` with cache-clearing retry / reload fallback.

## Getting Started

```bash
git clone https://github.com/lequochuy05/portfolio.git
cd portfolio
npm ci
cp .env.example .env
npm run dev
```

Fill in the `.env` file using credentials from your EmailJS dashboard before testing real form submissions.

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
│   ├── assets/                        # Icons, logos, optimized WebP avatar
│   ├── cv/                            # Downloadable PDF CVs (FS & Web)
│   ├── models/                        # 3D models & FBX animations
│   ├── textures/project/              # Project demo video(s)
│   ├── og-image.png                   # 1200x630 Open Graph preview image
│   └── robots.txt
└── src/
    ├── components/                    # Alert, Button, CvDownloadMenu, 3D scenes & ErrorBoundary
    ├── constants/index.js             # Profile, nav links, CV options, stack, projects, experience
    ├── hooks/                         # useAlert, useInView
    ├── sections/                      # Navbar, Hero, About, Projects, Experience, Contact, Footer
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Notes Before Production Deploy

Once your production domain is finalized, add:
- `<link rel="canonical" href="https://<your-domain>/" />` and `og:url` in `index.html`
- Absolute URLs (`https://<your-domain>/og-image.png`) for `og:image` and `twitter:image`
- `public/sitemap.xml` and the `Sitemap: https://<your-domain>/sitemap.xml` directive in `public/robots.txt`
