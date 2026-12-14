# Portfolio Website Design — Soumik Bandyopadhyay

**Date:** 2026-12-14  
**Target Hosting:** GitHub Pages (`https://soumik-03.github.io` or `https://soumik-03.github.io/<repo>`)  
**Workspace:** `c:\Users\Soumik\OneDrive\Desktop\port`

## 1. Intent & Why

Soumik Bandyopadhyay is a 2025 Electronics & Communication Engineering graduate (MSIT) with 1.5 years of SaaS operations experience at **Springworks** (Operations Intern converted via Pre-Placement Offer to Operational Specialist - I). His previous portfolio (`portfolio-k8l3610.public.builtwithrocket.new`) currently returns a 404.

The new portfolio bridges two strengths that recruiters rarely see together:
1. **Proven SaaS Operations Rigor:** Verifying 500+ enterprise records weekly, diagnosing recurring error patterns to reduce rework, writing SOPs, and partnering with engineering on QA/reproduction steps.
2. **Practical AI Automations & Software Execution:** Building grounded RAG systems, LLM/MCP workflows, Python/FastAPI backends, and web interfaces (highlighted by `ai-faq-rag` / **Lumen Chat**).

**Target Audience:** Hiring managers and recruiters for **AI Automation**, **GenAI Workflow / Prompt Engineering**, **Operations-Tech**, and **Junior Software / Data** roles.

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Position Soumik immediately above the fold as an **Operations Specialist open to AI Automations & Software/Workflow roles**.
- Showcase real, verified metrics and work from his LinkedIn profile and public `soumik-03` GitHub repositories without fabricating projects or inflated numbers.
- Make `ai-faq-rag` (**Lumen Chat**) an interactive centerpiece demonstrating how operational workflow discipline shapes AI guardrails (retrieval distance gating + SQLite ticket escalation).
- Provide frictionless contact (`soumikban2@gmail.com` copy-to-clipboard + `mailto:`), LinkedIn (`https://www.linkedin.com/in/soumik-bandyopadhyay-8a840422b`), and GitHub (`https://github.com/soumik-03`) links.
- Run cleanly on GitHub Pages at both root (`soumik-03.github.io`) and project subpaths (`soumik-03.github.io/<repo>/`) with zero build steps.

### Non-Goals
- No backend server, database, or live LLM API calls from the static portfolio itself (interactive demos simulate deterministic states client-side).
- No multi-page blog, CMS, or heavy JavaScript framework bundle.
- No fabricated metrics, placeholder "Client Testimonials", or unlisted repositories.

### Anti-Goals
- Generic template look (floating skill percentage bars, stock-photo hero, cluttered walls of ungrouped badges).
- Hiding operations experience as "irrelevant" or presenting AI skills without grounded proof.
- Broken relative paths on GitHub Pages subpath hosting, unreadable contrast, or layout overflow on mobile screens.

## 3. Approaches Considered

1. **Zero-Build Static HTML5 + CSS3 + Vanilla JS (Selected)**
   - *How it works:* Semantic `index.html`, modular `styles.css`, and lightweight `script.js` at repository root, plus `.nojekyll` and custom SVG favicon.
   - *Trade-offs:* Zero build dependencies, instant load, works identically on `main` root for any GitHub Pages URL, effortless for Soumik to edit text/links directly. Does not use React in the portfolio repo itself (React.js is instead showcased via skills and web projects).
   - *Why chosen:* Recruiters evaluate clarity, visual craft, speed, and proof—not build tooling. Zero-build eliminates GitHub Actions/base-path failure modes.

2. **Vite + React + Tailwind CSS with GitHub Actions**
   - *How it works:* React SPA compiled via Vite and deployed through a GitHub Actions workflow.
   - *Trade-offs:* Demonstrates React directly in the repo, but adds Node build steps, `base` path maintenance, and CI dependency for a single-page site.

3. **Static Site Generators (Jekyll / Astro)**
   - *Trade-offs:* Unnecessary templating/build overhead for a single-page portfolio.

## 4. Visual & UX Architecture

### Design System
- **Theme:** Dark obsidian editorial aesthetic (`#090c12` base background, echoing Soumik's own Lumen Chat UI) with elevated `#111722` surface cards, crisp 1px slate hairline borders (`rgba(148, 163, 184, 0.16)`), electric cyan (`#38bdf8`) primary accent, and emerald (`#10b981`) operational status accent. Includes a user-toggleable **Light Mode** (`data-theme="light"`, persisted in `localStorage` with `prefers-color-scheme` fallback only when unset; default is dark).
- **Typography:** Google Fonts with system fallbacks:
  - Headings: `Space Grotesk`
  - Body: `Inter`
  - Metrics, tags, ticket IDs, code/pipeline nodes: `JetBrains Mono`
- **Layout:** Single-column constrained container (`max-width: 1120px`), responsive 12-column / Bento grids on desktop (`>= 900px`), clean single-column stack on tablet/mobile (`< 900px`), generous section rhythm (`88px`–`112px` vertical spacing).
- **Accessibility & Motion:** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), keyboard-focusable interactive controls with visible `:focus-visible` outlines, WCAG AA text contrast in both dark and light themes, `prefers-reduced-motion` support, and clean `@media print` styles.

### Page Sections & Exact Content

1. **Sticky Glassmorphic Header & Navigation**
   - Left: Monogram/Name (`SB.` / `Soumik Bandyopadhyay`)
   - Links: `Impact`, `Projects`, `Experience`, `Skills`, `Credentials`, `Contact`
   - Right: Theme toggle button + `Get in Touch` CTA button; mobile hamburger drawer on small screens (`< 768px`).

2. **Hero Section (Split Asymmetric Layout)**
   - Left column:
     - Status pill: `Open to AI Automations · Operations-Tech · Software Roles` (subtle pulsing emerald dot)
     - Headline (`<h1>`): *"Operations Specialist building practical AI automations & reliable workflows."*
     - Subheadline: Summarizes 1.5 years at Springworks (PPO, 500+ weekly enterprise record verifications, SOPs, QA) combined with Python, RAG, ChromaDB, LLMs, MCP, SQL, and web development.
     - Primary CTAs: `Explore AI RAG Case Study` (scrolls to `#projects`), `Copy Email` (`soumikban2@gmail.com` with toast confirmation), `LinkedIn` (`https://www.linkedin.com/in/soumik-bandyopadhyay-8a840422b`), `GitHub` (`https://github.com/soumik-03`).
   - Right column (**Verified Impact Bento Card**):
     - `500+` — Enterprise client records verified weekly (Springworks)
     - `1.5 yrs` — SaaS Operations (Intern → PPO → Operational Specialist - I)
     - `2x` — Springworks Honors (Research Excellence Jan 2026 & Highest Performer)
     - `B.Tech + Publication` — ECE (MSIT) · 380mA Capacitor-less LDO Research Publication

3. **Flagship Interactive Case Study & Projects (`#projects`)**
   - **Flagship Card — Lumen Chat (`ai-faq-rag`):**
     - Repo link: `https://github.com/soumik-03/ai-faq-rag`
     - Stack badges: `Python`, `ChromaDB`, `all-MiniLM-L6-v2`, `Gemini API`, `FastAPI`, `Streamlit`, `SQLite`, `Docker`
     - **Interactive Pipeline Explorer (Client-Side Simulation):** Two clickable scenario tabs recruiters can toggle:
       - *Scenario A — FAQ Grounded Match:* User asks a policy question → `all-MiniLM-L6-v2` embeds query → ChromaDB retrieves top FAQ chunks (`distance <= 1.0`) → Gemini answers strictly from retrieved FAQ sources with source IDs.
       - *Scenario B — Low Confidence → Ticket Escalation:* User asks an edge-case/unmatched question → ChromaDB distance exceeds threshold (`> 1.0`) → System blocks hallucination and triggers `app/tickets.py` SQLite escalation, generating `TKT-20261214-0001` (`Status: Open`, `Priority: Normal`) for human operations review.
     - Bullet highlights: `eval/test_set.json` evaluation suite, containerized with `Dockerfile`, zero-hallucination prompt guardrails.
   - **Secondary Project Cards (from `github.com/soumik-03`):**
     - **Job Board Web Application** (`https://github.com/soumik-03/codsoft_level2_task2_jobboard`) — CodSoft internship JavaScript project featuring separate frontend (`app(front).js`) and backend (`app(back).js`) modules with responsive UI (`index.html`, `style.css`).
     - **Web UI & Interactive JS Builds** (`https://github.com/soumik-03/PRODIGY_WD_01`, `https://github.com/soumik-03/PRODIGY_WD_05`, `https://github.com/soumik-03/Gang-showdown`) — Prodigy InfoTech responsive landing pages, weather/web utilities, and interactive JavaScript apps.

4. **Experience & Training Timeline (`#experience`)**
   - Interactive filter pills: `All`, `Operations & SaaS`, `Engineering & Web`, `Training & Leadership`
   - Layout rule (builder call): Full-detail cards for entries with detailed verified scope (Springworks, Indian Railways) and a **compact card variant** (role, org, dates, location, and verified repo link where applicable—zero fabricated bullets) for shorter internship/membership entries.
   - Entries (verified from LinkedIn PDF):
     - **Springworks** — *Operational Specialist - I* (Sep 2025 – Aug 2026 · Bangalore Urban) & *Operations Intern* (Mar 2025 – Sep 2025 · Kolkata): 500+ weekly enterprise record verifications, error-pattern diagnosis & workflow fixes reducing rework, cross-team escalations & client feedback to engineering, SOP documentation, software testing & repro steps, PPO conversion, *Research Excellence Award (Jan 2026)* & *Highest Performer of the Month*.
     - **Indian Railways** — *Industrial Training Program* (Jul 2024 – Aug 2024 · Sealdah, West Bengal): Under DSTE at DRM office campus; railway signaling, telecom systems, safety protocols (`EI`, `EIMSDAC`, `PI`, `TMS`, `IP-MPLS`, `OFC`, `IP-exchange`).
     - **CodSoft** — *Web Development Intern* (Jul 2024 – Aug 2024 · Kolkata) — Compact card linking to `codsoft_level2_task2_jobboard` repo.
     - **Prodigy InfoTech** — *Web Development Intern* (Jun 2024 · Kolkata) — Compact card linking to `PRODIGY_WD_01` / `PRODIGY_WD_05` repos.
     - **Rotaract** — *Member* (Feb 2022 – Feb 2023 · Kolkata Metropolitan Area) — Compact card tagged under `Training & Leadership`.

5. **Skills Matrix (`#skills`)**
   - Four structured groups (no arbitrary percentage bars):
     - **AI & Automation:** GenAI, LLMs, RAG, ChromaDB, SentenceTransformers, Prompt Engineering, MCP, AI Agents & Workflows, Claude Code
     - **Languages & Data:** Python, Java, C, SQL, JavaScript, HTML5, CSS3, Data Analysis
     - **Web, APIs & Infra:** FastAPI, React.js, Streamlit, REST APIs, SQLite, Docker, Git & GitHub
     - **Operations & Delivery:** SaaS Data Verification, Workflow Optimization, SOP Documentation, QA & Bug Reproduction, Agile Project Management, Leadership, Critical Thinking

6. **Education, Certifications, Honors & Publication (`#credentials`)**
   - **Education & Programs:**
     - **Meghnad Saha Institute Of Technology (MSIT)** — B.Tech, Electrical, Electronics & Communications Engineering (2021 – 2025)
     - **McKinsey & Company** — Forward Learner (Oct 2026 – Dec 2026)
     - **The Modern Academy, Kolkata** — 12th Class (Bio-Science, 2019 – 2021) & High School Diploma
   - **Research Publication:**
     - *"A transient enhanced capacitor less 380mA LDO with 1.2µA quiescent current"*
   - **Honors & Awards:**
     - Research Excellence Award (January 2026)
     - Highest Performer of the Month (Springworks)
     - Mr. Debutant — 1st Year
   - **Certifications (filterable or grid cards):**
     - Claude Code 101 (Certificate of completion)
     - Generative AI Course: RAG, AI Agents & Deployment
     - Agents and Workflows
     - Prompt Engineering Specialization
     - Google Data Analytics
     - Agile Project Management
     - Mastercard — Cybersecurity Job Simulation

7. **Contact & Footer (`#contact`)**
   - Clear call-to-action card: *"Looking for someone who understands SaaS operations and builds AI automations that ship?"*
   - Direct actions: `mailto:soumikban2@gmail.com`, one-click copy email button, LinkedIn (`https://www.linkedin.com/in/soumik-bandyopadhyay-8a840422b`), GitHub (`https://github.com/soumik-03`), location (`Greater Kolkata Area, India`).
   - Clean footer with copyright and GitHub Pages attribution.

## 5. File Structure & GitHub Pages Deployment

All site files sit at repository root so GitHub Pages works immediately from `Deploy from a branch -> main / (root)` without requiring GitHub Actions:
- `index.html` — Complete semantic markup, Open Graph / meta tags, SVG favicon reference, structured content.
- `styles.css` — Theme variables (dark default + light toggle), responsive Bento/timeline grids, animations, print styles.
- `script.js` — Theme persistence, mobile menu, Lumen Chat scenario toggle, experience filter tabs, copy-email toast, subtle scroll reveal.
- `favicon.svg` — Clean geometric `SB` monogram icon.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages.
- `README.md` — Short guide for Soumik to push to `soumik-03.github.io` (or `soumik-03/port`) and enable GitHub Pages in 2 clicks.

## 6. Verification Plan (for Builder)
- Validate HTML structure, broken/missing relative links, and console errors using a headless/browser check on a local static server.
- Verify responsive layouts across desktop (`1440px`) and mobile (`390px`) viewports in both dark and light modes, plus interactive states (Lumen Chat scenario toggle, experience filter pills, email copy toast, mobile drawer).

## 7. Decisions Left to the Builder
- Exact CSS spacing/animation timings, SVG icon paths, and subtle micro-interactions.
- Exact Open Graph description phrasing and SVG favicon styling.
