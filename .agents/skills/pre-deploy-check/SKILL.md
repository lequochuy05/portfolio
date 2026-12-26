---
name: pre-deploy-check
description: >-
  Run a complete pre-deployment quality, security, and content checklist for this
  portfolio repository before deploying or pushing to production. Use when the
  user asks to check readiness before deploy, run a pre-deploy audit, or verify
  lint, build, vulnerabilities, links, contact form, project media, and secrets.
---

# Pre-Deploy Check

Run all seven checks below against the repository root. Do **not** modify source files, auto-fix with `--force`, commit, push, or send real emails through EmailJS during the check.

## Checklist

### 1. Lint
- Run `npm run lint`.
- **Pass:** Exit code `0` with no errors.
- **Fail:** Non-zero exit code or module/config error.

### 2. Production Build
- Run `npm run build`.
- Record build duration, `dist/` total size (`du -sh dist`), and any chunk size warnings (`> 500 kB`).
- **Pass:** Exit code `0` and `dist/index.html` is generated.
- **Fail:** Build error or missing output files.

### 3. Dependency Vulnerability Audit
- Run `npm audit` (read-only; never run `npm audit fix --force`).
- If vulnerabilities exist, separate **runtime** (`dependencies`) vs **dev/build** (`devDependencies` / transitive) packages and report severity counts.
- **Pass:** `0` vulnerabilities.
- **Warn / Fail:** High or critical vulnerabilities remain (flag runtime vulns as blocking).

### 4. External & Dead Links
- Extract unique `http://` / `https://` URLs from `src/constants/index.js`, `index.html`, and `README.md`.
- Check each URL with `curl -ILs --max-time 10 -o /dev/null -w "%{http_code}\n" "<url>"` (fall back to `GET` if `HEAD` returns `405`/`404`).
- Also confirm `public/robots.txt`, `public/sitemap.xml` (if configured), `canonical`, and absolute `og:image` URL match the live production domain.
- **Pass:** Every live demo, repository, and asset URL returns `2xx` or valid redirect to `2xx`.
- **Fail:** Any `404` / `DEPLOYMENT_NOT_FOUND` / unreachable URL.

### 5. Contact Form Configuration & Behavior
- Inspect `src/sections/Contact.jsx`, `src/components/Alert.jsx`, and `src/constants/index.js`:
  - Verify `to_email` references `profile.email` (no leftover third-party email).
  - Verify all 3 EmailJS env vars (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`) match `.env.example`.
  - Verify client-side `trim()`, `maxLength`, email format check, double-submit guard, auto-dismissing error toast, and manual close button.
  - Never submit valid data that sends real emails.
- **Pass:** All checks confirmed.
- **Fail:** Mismatched `to_email`, missing env var names, or unguarded/stuck error state.

### 6. Project Media & Static Assets
- Inspect `myProjects`, `cvOptions`, `socialLinks`, `techStack`, and `workExperiences` in `src/constants/index.js`, plus `index.html` and `src/`:
  - Verify every local path (`/assets/...`, `/cv/...`, `/models/...`, `/textures/...`, `/og-image.png`) starts with `/` and exists in `public/`.
  - Confirm no two unrelated projects reuse the same video/screenshot (e.g., F&B video must not appear on Android or PHP projects).
  - Confirm project action buttons accurately match link type (`Live Demo` vs `Source Code`).
  - Flag oversized unoptimized images or unused model files.
- **Pass:** All referenced files exist, no cross-project media mismatch, no relative `assets/...` paths missing leading `/`.
- **Fail:** Any missing asset file or misleading media/link label.

### 7. Secret Scan
- Confirm `.env` is listed in `.gitignore`.
- Confirm `.env.example` contains variable names only (empty values).
- Scan tracked files and full git history for potential credentials/keys (`VITE_EMAILJS_*` literals, `service_*`, `template_*`, `AKIA*`, `AIza*`, `ghp_*`, `sk-*`, hardcoded `secret`/`token`/`password` values).
- **Security rule:** If a match is found, report **file path, line/commit, and secret type only** — never print the secret value.
- **Pass:** `.env` ignored, `.env.example` clean, `0` leaked credentials in tracked files or git history.
- **Fail:** Any secret committed in the working tree or git history.

## Final Report Format

Present a concise summary table before listing findings:

| # | Check | Status | Notes |
| --- | --- | :---: | --- |
| 1 | Lint | PASS / FAIL | ... |
| 2 | Build | PASS / FAIL | ... |
| 3 | Dependency Audit | PASS / WARN / FAIL | ... |
| 4 | Dead Links | PASS / WARN / FAIL | ... |
| 5 | Contact Form | PASS / FAIL | ... |
| 6 | Project Media & Assets | PASS / WARN / FAIL | ... |
| 7 | Secret Scan | PASS / FAIL | ... |

Conclude with a clear verdict: **READY TO DEPLOY** or **BLOCKED** (listing exact items that must be fixed first).
