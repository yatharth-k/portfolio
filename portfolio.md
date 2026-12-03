# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository status

This repository currently contains the portfolio implementation specification in this file, but no scaffolded application, `package.json`, source tree, or test configuration yet. Treat the detailed portfolio specification below as the source of truth when scaffolding the app. Do not assume the planned commands work until the corresponding scripts and files exist.

The file was originally a portfolio specification (`PORTFOLIO_SPEC.md`); preserve that specification while using this document as the repository guidance file.

## Development commands

After the Vite vanilla-TypeScript scaffold is created and dependencies are installed:

```bash
npm install
npm run dev
npm run build
npm run lint
npm run format
npm run format:check
```

There is no test runner configured yet. If tests are added, document the chosen script in `package.json`; the expected single-test form should be `npm test -- <test-file-or-pattern>` (or the equivalent command for the selected runner).

Use the quality gates in section 14 after each milestone. In particular, manually check the rendered page at 360px, 768px, and 1440px, verify no horizontal overflow at 320px, exercise reduced-motion and keyboard navigation, and test the desktop pinned projects section through resize.

## Architecture at a glance

- This is a static, single-page portfolio built with Vite and strict vanilla TypeScript. React, Vue, Svelte, Angular, and a backend are out of scope.
- `src/content.ts` is the typed source of truth for profile, experience, projects, skills, and education data. Sections should render from it rather than duplicating copy in HTML.
- `src/main.ts` bootstraps the app and owns initialization/cleanup. Each `src/sections/*.ts` module exports `init(): () => void`; use the returned disposer plus `gsap.context().revert()` to prevent leaks during HMR, resize, or breakpoint changes.
- `src/core/` owns cross-cutting behavior: Lenis/ScrollTrigger synchronization, reduced-motion and breakpoint matching, cursor, preloader, navigation, and cleanup. `src/webgl/hero-scene.ts` is optional and must remain a lazy-loaded enhancement with a CSS fallback.
- CSS is plain and split into tokens, base, layout, components, and per-section files under `src/styles/`. Keep the 12-column/max-width layout and the dark technical visual system defined below.
- The page is semantic HTML with anchor sections `#home`, `#about`, `#experience`, `#projects`, `#skills`, and `#contact`. Desktop projects use a pinned horizontal gallery; below 900px they stack without pinning.
- Motion is progressive enhancement: content must be usable without JavaScript, with `prefers-reduced-motion: reduce`, and on touch/mobile devices. Animate transforms/opacity (and limited clip-path) rather than layout properties; lazy-load WebGL only after first paint and disable it on reduced-motion, low-power, and narrow viewports.

## Working rules specific to this repository

Read this entire specification before implementation, then follow section 15 (**Build order**) one milestone at a time. Record owner decisions, TODO URLs, missing photo/assets, and any deviations in `DECISIONS.md`. Do not publish the phone number; do not invent links, achievements, metrics, testimonials, logos, screenshots, or photos. Keep `TODO` placeholders explicit until the owner supplies real values.

The detailed requirements, content model, motion behavior, accessibility constraints, responsive breakpoints, SEO requirements, asset rules, quality gates, build order, and deliverables follow below.

---

## Portfolio specification

> Instructions for the coding agent: build this project end to end. Read the whole file first, then work through the **Build Order** (section 15) one milestone at a time. After each milestone, run the build and the checks in section 14 before moving on. Do not add React or any other UI framework. Ask only if something is truly blocking; otherwise make the sensible choice and note it in `DECISIONS.md`.

---

## 1. Goal

Build a single-page, animation-heavy personal portfolio for an AI Engineer (LLM, RAG and GraphRAG specialist). It must feel premium and crafted, run at a steady 60fps on mid-range phones, and stay readable, accessible and fast.

**Inspiration:** `https://www.garlicbread.space/#projects` is the visual and interaction reference (scroll-driven sections, anchor navigation such as `#projects`). Also browse `https://github.com/emmabostian/developer-portfolios` for further ideas.

### 1.1 Reference notes (owner fills this in; agent must honor it if non-empty)

```
Things I like about the reference site:
- (e.g. hero intro, cursor effect, project card hover, colour palette, type, transitions)
Things I do NOT want:
-
Reference screenshots: put them in /reference/ and look at them before designing.
```

If this section is empty, follow the design direction in section 4.

---

## 2. Hard constraints

- **No React, Vue, Svelte or Angular.** Vanilla TypeScript only.
- Static site. No backend. Contact form uses a third-party form endpoint or a `mailto:` fallback.
- Single page with anchor sections (`#home`, `#about`, `#experience`, `#projects`, `#skills`, `#contact`). Hash links must work and deep-link correctly.
- Lighthouse targets on mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Must respect `prefers-reduced-motion` (see section 9).
- Must work without horizontal scroll from 320px to 2560px wide.
- Total JS shipped (gzipped) ≤ 250 KB excluding the optional WebGL chunk, which must be lazy-loaded.

---

## 3. Tech stack

| Concern | Choice | Notes |
|---|---|---|
| Build tool | **Vite** | `npm create vite@latest` with the `vanilla-ts` template |
| Language | **TypeScript** (strict) | |
| Animation engine | **GSAP 3** + **ScrollTrigger**, **SplitText**, **Flip** | All plugins are free to use now |
| Smooth scroll | **Lenis** | Synced with GSAP ticker (section 8.1) |
| Styling | **Plain CSS** with custom properties, split into small files | No Tailwind, to keep full control of animation states |
| Optional 3D | **Three.js** (lazy-loaded) | Only for the hero visual; must degrade gracefully (section 7.1) |
| Fonts | Self-hosted variable fonts via `@fontsource-variable` | No Google Fonts runtime request |
| Lint/format | ESLint + Prettier | |
| Deploy | Vercel, Netlify or Cloudflare Pages | Add config for one of them |

Install:

```bash
npm i gsap lenis
npm i -D typescript vite eslint prettier
npm i @fontsource-variable/inter @fontsource-variable/space-grotesk
# optional, only if building the 3D hero:
npm i three
```

---

## 4. Design direction

Because the reference could not be inspected automatically, use this direction and adjust to section 1.1 when filled in.

- **Mood:** dark, technical, confident, a little playful. Suits an AI/backend engineer.
- **Palette (CSS variables, light theme optional):**
  - `--bg: #0a0a0b`
  - `--surface: #131316`
  - `--text: #ededed`
  - `--muted: #8b8b95`
  - `--accent: #b6ff3c` (electric lime; change if the reference uses another accent)
  - `--accent-2: #7c5cff`
  - `--border: rgba(255,255,255,0.08)`
- **Type:** Space Grotesk for display headings (very large, tight tracking), Inter for body. Use `clamp()` for all type sizes, for example `font-size: clamp(2.5rem, 8vw + 1rem, 9rem)` for hero.
- **Layout:** 12-column grid, generous whitespace, content max-width about 1280px, oversized section titles.
- **Texture:** subtle film grain overlay (pre-rendered tiny PNG or CSS noise, opacity 0.04–0.06), soft radial glows behind the hero and project cards.
- **Cursor:** custom cursor on pointer devices only (a small dot plus a lagging ring that grows over links and project cards). Hidden on touch devices.

---

## 5. Project structure

```
portfolio/
├─ index.html
├─ public/
│  ├─ favicon.svg
│  ├─ og-image.png            # 1200x630
│  └─ Yatharth_Kherodia_Resume.pdf
├─ reference/                 # owner screenshots
├─ src/
│  ├─ main.ts                 # bootstrap: register plugins, init modules in order
│  ├─ content.ts              # ALL copy/data lives here (section 6)
│  ├─ styles/
│  │  ├─ tokens.css           # variables
│  │  ├─ base.css             # reset, typography
│  │  ├─ layout.css
│  │  ├─ components.css
│  │  └─ sections/*.css       # one file per section
│  ├─ core/
│  │  ├─ scroll.ts            # Lenis + ScrollTrigger sync
│  │  ├─ motion.ts            # matchMedia, reduced-motion helpers
│  │  ├─ cursor.ts
│  │  ├─ preloader.ts
│  │  ├─ nav.ts
│  │  └─ cleanup.ts           # registry for killing triggers/listeners
│  ├─ sections/
│  │  ├─ hero.ts
│  │  ├─ about.ts
│  │  ├─ experience.ts
│  │  ├─ projects.ts
│  │  ├─ skills.ts
│  │  └─ contact.ts
│  ├─ webgl/hero-scene.ts     # optional, dynamic import
│  └─ utils/dom.ts
├─ DECISIONS.md
├─ vite.config.ts
└─ tsconfig.json
```

Rule: each `sections/*.ts` exports `init(): () => void` that returns a cleanup function. `main.ts` stores all cleanups so hot reload and resize can rebuild without leaks.

---

## 6. Content (source of truth: resume)

Put this in `src/content.ts` as typed data. Sections render from it; no copy is hard-coded in HTML except structural labels.

**Privacy note for the agent:** do not publish the phone number on the site. Use email and social links only. Resume PDF is downloadable.

**TODO placeholders:** the resume labels LinkedIn, GitHub, Portfolio and the project links but does not include URLs. Use `https://TODO` placeholders and list them in `DECISIONS.md` for the owner to fill in.

```ts
export const profile = {
  name: "Yatharth Kherodia",
  role: "AI Engineer",
  location: "Chennai, India",
  email: "yatharth00kherodia@gmail.com",
  links: {
    github: "https://TODO",
    linkedin: "https://TODO",
    resume: "/Yatharth_Kherodia_Resume.pdf",
  },
  tagline: "I build reliable LLM and retrieval systems, and I measure whether they actually work.",
  summary:
    "AI Engineer specializing in LLM-powered applications and retrieval systems. Experienced in developing enterprise GraphRAG pipelines, hybrid search architectures, and RAG evaluation and benchmarking frameworks. Proficient in Python, FastAPI, vector databases, and knowledge graph technologies, with a focus on building reliable AI systems through rigorous evaluation and backend engineering.",
  heroRoles: ["LLM Engineer", "RAG & GraphRAG", "Evaluation", "Backend (FastAPI)"],
};

export const experience = [
  {
    company: "Synapt",
    title: "AI Engineering Intern",
    period: "June 2026 – November 2026",
    bullets: [
      "Contributed as an LLM and RAG Evaluation Engineer and Backend Engineer on an enterprise GraphRAG platform built with Neo4j, Milvus, and FastAPI.",
      "Designed and implemented evaluation APIs using FastAPI and OpenAPI/Swagger, alongside a multi-metric graph health monitoring system to assess knowledge graph quality and pipeline reliability.",
      "Developed an LLM evaluation framework using DeepEval, RAGAS, and BERTScore to assess hallucination, faithfulness, and context precision/recall, achieving a 92% pass rate across 2,000 test cases from an open-source telecom dataset.",
      "Identified and resolved defects in graph health metric calculations and chunk-ID mapping through validation against production data, improving the reliability of evaluation outputs.",
      "Built a 25-metric evaluation suite adopted in client presentations, translating technical evaluation results into measurable product capabilities and customer-facing value.",
    ],
    stats: [
      { value: 92, suffix: "%", label: "pass rate on 2,000 test cases" },
      { value: 25, suffix: "", label: "metrics in the evaluation suite" },
    ],
    tags: ["GraphRAG", "Neo4j", "Milvus", "FastAPI", "DeepEval", "RAGAS", "BERTScore"],
  },
  {
    company: "Hvantage Tech Solutions Pvt. Ltd., Indore",
    title: "Data Science Intern",
    period: "May 2025 – July 2025",
    bullets: [
      "Cleaned large datasets in Pandas and NumPy, keeping 98% data integrity and cutting training time by 20%.",
      "Raised model predictive accuracy by 12% through validation with F1-score and ROC-AUC.",
    ],
    stats: [
      { value: 98, suffix: "%", label: "data integrity" },
      { value: 20, suffix: "%", label: "less training time" },
      { value: 12, suffix: "%", label: "accuracy gain" },
    ],
    tags: ["Pandas", "NumPy", "F1", "ROC-AUC"],
  },
];

export const projects = [
  {
    id: "rfp-intelligence",
    title: "RFP Intelligence Platform",
    kind: "RAG application",
    blurb:
      "End-to-end RAG application for ingesting, indexing, searching, and extracting intelligence from RFP documents.",
    details: [
      "Hybrid retrieval using BM25/FTS5 and Qdrant vector search, Reciprocal Rank Fusion, and cross-encoder reranking.",
      "Multi-agent Q&A with question classification and cited responses.",
      "Structured information extraction with confidence scoring.",
    ],
    stack: ["FastAPI", "React", "Qdrant", "BM25/FTS5", "RRF", "Cross-encoder"],
    links: { github: "https://TODO", live: null },
    featured: true,
  },
  {
    id: "bci-als",
    title: "Low-Cost Brain-Computer Interface for ALS Patients",
    kind: "Hardware + signal processing · Patent filed",
    blurb:
      "Low-cost, single-channel EEG-based assistive system that turns eye-blink patterns into computer control commands.",
    details: [
      "Built with an AD8232 signal acquisition module and ESP32.",
      "Real-time signal processing and blink-detection algorithms.",
      "Runs without relying on external processing infrastructure.",
    ],
    stack: ["ESP32", "AD8232", "EEG", "Signal processing"],
    links: { github: null, live: null },
    featured: true,
    badge: "Patent Filed",
  },
  {
    id: "coding-platform",
    title: "AI-Driven Coding Practice and Assessment Platform",
    kind: "Full-stack web app",
    blurb:
      "Full-stack AI-powered coding platform that delivers personalized coding challenges and AI-generated feedback.",
    details: [
      "Automated hints and adaptive difficulty adjustment.",
      "LLM APIs for feedback generation.",
    ],
    stack: ["React", "Node.js", "LLM APIs"],
    links: { github: null, live: "https://TODO" },
    featured: false,
  },
];

export const skills = {
  "Languages": ["Python", "Java", "SQL", "Cypher"],
  "LLM & GenAI": ["LLM APIs", "Prompt Engineering", "RAG", "GraphRAG", "AI Agents", "Multi-Agent Systems", "Tool Calling", "MCP", "LangChain", "Hybrid Search (BM25 + Vector)", "Embeddings", "Reranking", "RRF"],
  "LLM Evaluation": ["DeepEval", "RAGAS", "LLM-as-a-Judge", "Agent Evaluation"],
  "Backend & Data": ["FastAPI", "MySQL", "Neo4j", "Milvus", "Qdrant", "Docker"],
  "DevOps & Testing": ["Git", "Azure DevOps", "CI/CD", "pytest", "Playwright", "Unit & Integration Testing", "Regression Testing", "Test Automation"],
};

export const education = {
  school: "VIT Chennai, Chennai, India",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  graduated: "August 2026",
  cgpa: "7.65/10",
  honors: ["Semi-Finalist, Build with India Hackathon (2024)"],
};
```

---

## 7. Sections and animation specs

Global: every section is a `<section id="...">` with `aria-labelledby`. Section titles are huge, use SplitText line or word reveals, and are real text (never images).

### 7.0 Preloader (≈1.2–1.8 s max)
- Counter 0→100 plus name wipe; then a clip-path curtain reveals the hero.
- Must not block content for crawlers: render full HTML, hide with a class that JS removes. If JS fails, the preloader is hidden by CSS `<noscript>`.
- Skip entirely on repeat visits within the session (`sessionStorage`, wrapped in try/catch) and when reduced motion is on.

### 7.1 Hero `#home`
- Giant name, split by character; chars rise from `yPercent: 110` with stagger 0.02, ease `power4.out`.
- Rotating role line cycling `heroRoles` with a vertical slide-and-fade (looping timeline, paused when the tab is hidden).
- Tagline fades in after the name. Two CTAs: **View projects** (scrolls to `#projects`) and **Download résumé**.
- Scroll cue (animated line) at the bottom.
- Parallax: on scroll, hero text drifts up slower than the page and fades out (`scrub: true`).
- **Optional WebGL background:** a lightweight particle field or distorted icosphere that reacts to pointer and scroll. Rules: dynamic `import()` after first paint, cap DPR at 1.5, pause when off-screen via IntersectionObserver, disable on `prefers-reduced-motion`, low-power devices (`navigator.hardwareConcurrency <= 4`) and viewports under 768px, and fall back to a CSS gradient glow.
- Magnetic effect on the CTAs (pointer devices only).

### 7.2 About `#about`
- Large pull-quote of the summary where words go from `opacity: 0.15` to `1` as you scroll (`scrub`, word-by-word via SplitText).
- Side facts: location, role, education line (VIT Chennai, B.Tech CSE, graduated August 2026).
- Optional photo slot with a clip-path reveal. Leave a placeholder and note it in `DECISIONS.md`; do not invent a photo.

### 7.3 Experience `#experience`
- Vertical timeline; a progress line draws down the page via `scrub`.
- Each role card: company, title, period, bullets. Bullets fade up with a 0.08 stagger when the card enters.
- **Stat counters:** numbers count up once on enter (`gsap.to` on a proxy object, `snap: { value: 1 }`). Final text is the real value in the DOM so no-JS and reduced-motion users see correct numbers.
- Tag chips pop in with a stagger.
- Mobile: timeline collapses to a single column with the line on the left.

### 7.4 Projects `#projects` (the signature section)
Replicate the reference's projects section behavior as far as section 1.1 describes. Default behavior:
- **Desktop:** pinned horizontal-scroll gallery. The section pins; vertical scroll translates a flex track horizontally (`ScrollTrigger` with `pin: true`, `scrub: 1`, `end: () => "+=" + track.scrollWidth`, `invalidateOnRefresh: true`). Each card has a large index number (01, 02, 03) and a parallax inner image/visual.
- **Mobile (< 900px):** no pinning. Cards stack vertically with simple fade-up reveals. Use `gsap.matchMedia()` to branch.
- **Card content:** title, kind, blurb, stack chips, links, optional badge (for the BCI patent, a "Patent Filed" badge).
- **Card hover (pointer devices):** subtle 3D tilt, glow following the cursor, arrow icon rotates. Custom cursor expands with the label "View".
- **Click:** opens a detail view using GSAP **Flip**: the card expands to a full-screen panel showing `details` bullets, the full stack and links. Esc and a close button return it with Flip. Trap focus inside while open, restore focus on close, lock scroll (`lenis.stop()`).
- **Visuals per project** (no stock images; generate with CSS/SVG/canvas):
  - RFP Intelligence: animated retrieval-pipeline diagram (BM25 + vector → RRF → rerank), lines drawing in with `strokeDashoffset`.
  - BCI: animated EEG waveform SVG with a spike marking a blink.
  - Coding platform: stylized code-editor mock with a typed line effect.
- Add a "More on GitHub" link at the end.

### 7.5 Skills `#skills`
- Group cards per category in `skills`. Chips reveal with stagger.
- An infinite marquee strip of key technologies (CSS animation or GSAP, pauses on hover, paused for reduced motion).
- Optional: scroll velocity skews the marquee slightly (disable on reduced motion).

### 7.6 Education and honors (inside `#about` or a short band before contact)
- Compact card: VIT Chennai, B.Tech CSE, graduated August 2026, CGPA 7.65/10, honors line.

### 7.7 Contact `#contact`
- Oversized "Let's talk" headline with a char reveal.
- Large email link with a hover underline sweep and a copy-to-clipboard button (toast "Copied", `aria-live="polite"`).
- Buttons for GitHub, LinkedIn, Résumé.
- Optional form (name, email, message) posting to a Formspree/Web3Forms-style endpoint, with client-side validation, honeypot field, success/error states. Endpoint URL comes from `import.meta.env.VITE_FORM_ENDPOINT`; if absent, hide the form and show email only.
- Footer: © year, "Built with TypeScript, GSAP and Lenis", back-to-top button with a smooth scroll.

---

## 8. Core motion architecture

### 8.1 Lenis and GSAP sync (`core/scroll.ts`)

```ts
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScroll() {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return {
    lenis,
    destroy() {
      gsap.ticker.remove(tick);
      lenis.destroy();
    },
  };
}
```

- Anchor links call `lenis.scrollTo(target, { offset: -nav height })`, and also update `location.hash`.
- Disable Lenis smoothing under reduced motion (use native scroll).

### 8.2 Responsive animation (`core/motion.ts`)
Use `gsap.matchMedia()` for every breakpoint-dependent or motion-dependent animation:

```ts
const mm = gsap.matchMedia();
mm.add(
  {
    desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
    mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
    reduce: "(prefers-reduced-motion: reduce)",
  },
  (ctx) => {
    const { desktop, mobile, reduce } = ctx.conditions!;
    // build animations per condition; GSAP reverts them automatically on change
  }
);
```

### 8.3 Cleanup
Every `init()` returns a disposer. Use `gsap.context()` per section and call `ctx.revert()` on cleanup. Remove any manual event listeners and observers there too.

### 8.4 Performance rules
- Animate **only** `transform` and `opacity` (plus `clip-path` sparingly). Never animate `top/left/width/height/margin`.
- Use `will-change: transform` only on elements while they animate; remove it afterward.
- Use `autoAlpha` rather than raw `opacity` + `visibility` juggling.
- Batch ScrollTrigger creation with `ScrollTrigger.batch()` for repeated items.
- Call `ScrollTrigger.refresh()` after fonts load (`document.fonts.ready`) and after the lazy WebGL chunk resolves.
- Debounce resize handlers; rely on `invalidateOnRefresh`.
- No layout reads inside scroll callbacks.

---

## 9. Accessibility and reduced motion

- With `prefers-reduced-motion: reduce`: no preloader, no smooth scroll, no pinning, no parallax, no marquee movement, no WebGL, no custom cursor. Content appears immediately with simple fades under 200ms at most (or none).
- Add a visible "Reduce motion" toggle in the footer that overrides the OS setting and persists via `localStorage` (try/catch).
- All text is real DOM text. SplitText wrappers must keep the original text readable by screen readers: set `aria-label` on the heading and `aria-hidden="true"` on the split spans (or use SplitText's `aria` option).
- Keyboard: skip link, visible focus rings, logical tab order, detail panel focus trap, Esc to close.
- Colour contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI.
- Interactive targets ≥ 44×44px on touch.
- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Don't hide content behind animation: if JS fails, a `no-js` class on `<html>` shows everything in its final state.

---

## 10. Responsive spec

| Breakpoint | Behavior |
|---|---|
| 320–599 | Single column, nav becomes full-screen overlay menu (animated), no pinning, no cursor, no WebGL |
| 600–899 | Single/two-column, no pinning |
| 900–1439 | Full desktop behavior, horizontal projects gallery |
| 1440+ | Same, larger type and wider max-width; cap content at ~1280–1440px |

- Use `clamp()`, `rem`, `vw`, CSS grid and container queries where useful.
- Use `100svh`/`dvh`, not `100vh`, for full-height sections (mobile browser bars).
- Add `viewport-fit=cover` and respect safe-area insets.
- Test orientation changes; call `ScrollTrigger.refresh()` on `orientationchange`.

---

## 11. Navigation

- Fixed header: logo/initials left, section links right, "Résumé" button.
- Hides on scroll down, shows on scroll up (transform only).
- Active link highlighting via ScrollTrigger per section.
- Mobile: hamburger morphs to X; overlay menu links stagger in; scroll locked while open.
- Scroll progress bar (thin, accent colour) at the top of the page.

---

## 12. SEO and metadata

- `<title>`: "Yatharth Kherodia — AI Engineer (LLM, RAG, GraphRAG)".
- Meta description (≤ 160 chars), canonical URL, Open Graph and Twitter card tags, `og-image.png` 1200×630.
- JSON-LD `Person` schema (name, jobTitle, url, sameAs links, alumniOf VIT Chennai).
- `robots.txt`, `sitemap.xml`, favicon set, `theme-color`.
- Semantic headings: one `h1` (name), `h2` per section.

---

## 13. Assets and images

- Prefer SVG/CSS/canvas visuals. Any raster images: AVIF/WebP with width/height set, `loading="lazy"`, `decoding="async"`.
- No stock photos, no invented logos or screenshots. If a real screenshot is needed, leave a labelled placeholder and note it.
- Résumé PDF: copy the owner's file to `public/Yatharth_Kherodia_Resume.pdf`.

---

## 14. Quality gates (run after each milestone)

1. `npm run build` passes with no TypeScript errors.
2. `npm run lint` passes.
3. No console errors or warnings at 360px, 768px and 1440px widths.
4. No horizontal scroll at 320px.
5. Pinned projects section: scroll fully through, resize the window, and confirm there are no gaps or jumps.
6. Toggle reduced motion (OS setting and the footer toggle): everything is still readable and usable.
7. Tab through the whole page with the keyboard; open and close a project panel.
8. Lighthouse mobile run meets the targets in section 2.
9. Throttle CPU 4× in DevTools: scrolling stays smooth; if not, simplify the heaviest effect.

---

## 15. Build order

1. **Scaffold:** Vite vanilla-ts, folder structure, tokens, base CSS, fonts, `content.ts`, lint/format.
2. **Static pass:** all sections as semantic, styled, responsive HTML with no animation. It must look good and be fully usable already.
3. **Core motion:** Lenis + GSAP sync, `matchMedia`, cleanup registry, reduced-motion handling, nav and progress bar.
4. **Hero + preloader.**
5. **About + Experience** (scrub text reveal, timeline line, counters).
6. **Projects:** horizontal pinned gallery (desktop), stacked mobile version, card hover, then the Flip detail panel with focus trap, then per-project SVG visuals.
7. **Skills + marquee + Contact** (copy email, optional form).
8. **Custom cursor + magnetic buttons** (pointer devices only).
9. **Optional WebGL hero** (lazy, with fallbacks).
10. **SEO, metadata, OG image, JSON-LD, sitemap.**
11. **Polish and QA:** run all gates in section 14; fix issues.
12. **Deploy:** add `vercel.json` or `netlify.toml`, README with run, build and deploy instructions.

---

## 16. Deliverables

- Working repo that runs with `npm install && npm run dev` and builds with `npm run build`.
- `README.md` (setup, scripts, how to edit content, how to deploy).
- `DECISIONS.md` listing: every `TODO` placeholder (GitHub, LinkedIn, project links, live demo URL, photo, form endpoint), any deviation from this spec, and any trade-offs.
- Final Lighthouse scores noted in the README.

---

## 17. Don'ts

- Don't add React or another UI framework.
- Don't invent achievements, metrics, links, testimonials or images. Use only data from section 6; mark gaps as TODO.
- Don't publish the phone number.
- Don't autoplay audio or video with sound.
- Don't gate content behind animations that can fail.
- Don't use `localStorage` without try/catch.