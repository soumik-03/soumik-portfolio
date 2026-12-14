# Soumik Bandyopadhyay Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a recruiter-focused, zero-build GitHub Pages portfolio website for Soumik Bandyopadhyay that bridges his 1.5 years of SaaS operations experience at Springworks with his AI automations and software projects (`ai-faq-rag` / Lumen Chat).

**Architecture:** Static HTML5 (`index.html`), custom CSS (`styles.css`), and vanilla JavaScript (`script.js`) placed at repository root alongside `.nojekyll`, `favicon.svg`, and `README.md`. All paths are relative so the site runs identically on `https://soumik-03.github.io/` or a project subpath (`https://soumik-03.github.io/<repo>/`).

**Tech Stack:** HTML5, CSS3 (Grid, Flexbox, CSS custom properties, `@media print`), Vanilla ES6+ JavaScript, Google Fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`).

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-website-design.md`

## Global Constraints
- Zero-build root files (`index.html`, `styles.css`, `script.js`, `favicon.svg`, `.nojekyll`, `README.md`); no Node/bundler runtime dependencies.
- All external links, roles, dates, metrics, and awards must strictly match verified LinkedIn PDF and `github.com/soumik-03` data (`soumikban2@gmail.com`, `https://www.linkedin.com/in/soumik-bandyopadhyay-8a840422b`, `https://github.com/soumik-03`, `https://github.com/soumik-03/ai-faq-rag`, `https://github.com/soumik-03/codsoft_level2_task2_jobboard`, `https://github.com/soumik-03/PRODIGY_WD_01`, `https://github.com/soumik-03/PRODIGY_WD_05`, `https://github.com/soumik-03/Gang-showdown`).
- Default theme is dark obsidian (`#090c12` canvas, `#111722` elevated cards, `#38bdf8` cyan + `#10b981` emerald accents) with a user-toggleable Light Mode (`data-theme="light"`).
- LDO publication must be titled as a Research Publication (*"A transient enhanced capacitor less 380mA LDO with 1.2µA quiescent current"*) without inventing a venue or DOI; CodSoft, Prodigy InfoTech, and Rotaract use compact timeline cards without invented bullets.
- Relative asset paths only (no leading `/` on `styles.css`, `script.js`, `favicon.svg`) so subpath GitHub Pages deployments never 404.

## Review Focus
- **GitHub Pages Subpath Asset Loading:** Hosting at `/port/` instead of `/` breaks root-relative `/styles.css` paths -> verify all `<link>` and `<script>` references use relative paths (`./styles.css`, `./script.js`, `./favicon.svg`).
- **Mobile Horizontal Overflow (`390px`):** Long URLs, ticket IDs, or hero Bento cards can cause horizontal scroll -> verify `document.documentElement.scrollWidth <= window.innerWidth` at `390px` and `1440px`.
- **Theme Persistence & Flash/Contrast:** Toggling dark/light mode must update CSS custom properties cleanly with readable contrast and persist via `localStorage` without throwing if storage is restricted.
- **Clipboard Fallback:** `navigator.clipboard.writeText` can fail on non-HTTPS or restricted contexts -> provide a safe fallback and clear visual toast feedback for `soumikban2@gmail.com`.
- **Reduced Motion & Keyboard Accessibility:** Interactive Lumen Chat scenario tabs, experience filters, theme toggle, and mobile drawer must work via keyboard (`Enter`/`Space`/`Escape`) and respect `prefers-reduced-motion`.

---

### Task 1: Create `favicon.svg`, `.nojekyll`, and `index.html` Structure

**Files:**
- Create: `favicon.svg`
- Create: `.nojekyll`
- Create: `index.html`

**Interfaces:**
- Produces DOM hooks consumed by `script.js`:
  - Theme toggle button: `#theme-toggle`
  - Mobile menu toggle & drawer: `#nav-toggle`, `#nav-menu`
  - Email copy buttons: `[data-copy-email]`
  - Toast notification element: `#toast`
  - Lumen Chat scenario buttons & stage panels: `[data-rag-scenario="match" | "escalate"]`, `#rag-stage-output`
  - Experience filter buttons & cards: `[data-exp-filter="all" | "operations" | "engineering" | "training"]`, `[data-exp-category]`

- [ ] **Step 1:** Create `favicon.svg` with dark `#090c12` rounded badge and `SB` monogram in `#38bdf8`.
- [ ] **Step 2:** Create empty `.nojekyll` file at repo root.
- [ ] **Step 3:** Create semantic `index.html` containing all 7 sections from the spec (`header/nav`, `hero + Verified Impact Bento`, `Projects + interactive Lumen Chat ai-faq-rag pipeline`, `Experience timeline with full & compact cards`, `Skills 4-group matrix`, `Credentials / Education / Honors / LDO Publication`, `Contact + Footer`), relative links to `./favicon.svg`, `./styles.css`, `./script.js`, and Open Graph metadata.
- [ ] **Step 4:** Verify HTML tags, IDs, relative paths, and zero invented claims.

### Task 2: Create `styles.css` Design System & Responsive Layout

**Files:**
- Create: `styles.css`

**Interfaces:**
- Consumes semantic classes and `[data-theme="light"]` / `[data-theme="dark"]` root attributes from `index.html` and `script.js`.

- [ ] **Step 1:** Define CSS variables for dark obsidian default (`#090c12`, `#111722`, `#38bdf8`, `#10b981`) and `[data-theme="light"]` overrides with WCAG AA contrast.
- [ ] **Step 2:** Implement typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), sticky glassmorphic header, Hero split + Bento card, interactive Lumen pipeline card styling, timeline full + compact variants, skills grid, credentials grid, toast, and mobile drawer (`< 768px` / `< 900px`).
- [ ] **Step 3:** Add `@media (prefers-reduced-motion: reduce)` and `@media print` styles.

### Task 3: Implement `script.js` Interactive Behavior

**Files:**
- Create: `script.js`

**Interfaces:**
- Consumes DOM IDs and `data-*` attributes from `index.html`.

- [ ] **Step 1:** Implement safe `localStorage` theme toggle (`#theme-toggle`) updating `document.documentElement.dataset.theme` and `aria-pressed`.
- [ ] **Step 2:** Implement mobile nav drawer toggle (`#nav-toggle`, `#nav-menu`) with Escape-key and link-click close.
- [ ] **Step 3:** Implement interactive Lumen Chat (`ai-faq-rag`) scenario switcher (`match` vs `escalate`) updating pipeline nodes, relevance distance readout (`0.42 <= 1.0` vs `1.28 > 1.0`), grounded answer vs SQLite ticket card (`TKT-20261214-0001`), and `aria-selected` state.
- [ ] **Step 4:** Implement Experience timeline filter (`all`, `operations`, `engineering`, `training`) and safe copy-to-clipboard email (`soumikban2@gmail.com`) with `#toast` feedback.
- [ ] **Step 5:** Implement IntersectionObserver scroll reveal (skipped when `prefers-reduced-motion: reduce`) and active nav section highlighting.

### Task 4: Write `README.md` & Verify Live Site in Headless Browser

**Files:**
- Create: `README.md`

- [ ] **Step 1:** Create `README.md` documenting local preview and exact GitHub Pages setup steps for `soumik-03.github.io` or `soumik-03/port`.
- [ ] **Step 2:** Start a temporary static HTTP server (`python -m http.server`) and inspect the live rendered page using the `browser` subagent at desktop (`1440px`) and mobile (`390px`) viewports: verify zero console/404 errors, no horizontal overflow, theme toggle, Lumen scenario toggle, experience filter pills, and email copy toast.
- [ ] **Step 3:** Fix any visual or functional issues found and re-verify before final response.
