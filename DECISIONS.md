# Decisions

## Milestone 1 — scaffold

- Used a hand-authored Vite vanilla-TypeScript scaffold because the repository was non-empty with the portfolio specification and `create-vite` cancelled instead of overwriting the directory.
- Kept the implementation strictly framework-free. GSAP and Lenis are installed for later milestones; they are not initialized yet.
- Used ESLint flat config with `typescript-eslint` and Prettier as the formatter.
- Added only the foundational CSS and a minimal app root. Static portfolio sections and animation behavior belong to later milestones.

## Milestone 2 — static pass

- Rendered every required section from `src/content.ts` using semantic HTML: hero, about, experience, projects, skills, and contact.
- Used a vertical project-card layout as specified; horizontal pinning and animation remain deferred to Milestone 6.
- Added a fixed responsive header, skip link, anchor navigation, footer, education/honors card, visible focus styles, and the `no-js` class/remove script.
- Kept the contact form, counters, project detail panel, smooth scrolling, and other interactive motion behavior for later milestones.
- Verified the Vite page responds successfully at `http://127.0.0.1:5173/`; the static CSS uses a 20rem minimum width and responsive breakpoints for the requested 320px, 768px, and 1440px ranges. Browser automation was not available in the environment, so console and visual-width checks were not automated.

## TODO placeholders

The source specification identifies these owner-supplied values. They remain explicit and are not fabricated:

- GitHub profile URL (`https://TODO`)
- LinkedIn profile URL (`https://TODO`)
- Portfolio URL referenced by the source resume (not currently represented in the typed profile model)
- RFP Intelligence Platform GitHub URL (`https://TODO`)
- Coding Platform live demo URL (`https://TODO`)
- Optional coding platform GitHub URL, if one is supplied later
- Optional profile photo
- Optional contact form endpoint via `VITE_FORM_ENDPOINT`
- Deployment provider/configuration (Vercel, Netlify, or Cloudflare Pages)
- `public/og-image.png` and resume PDF assets when the owner provides them
