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

## Milestone 3 — core motion foundation

- Added Lenis/GSAP/ScrollTrigger synchronization in `src/core/scroll.ts`; Lenis is skipped when `prefers-reduced-motion: reduce` is active, so native scrolling remains available.
- Added a GSAP `matchMedia()` foundation for desktop, mobile, and reduced-motion conditions.
- Added `CleanupRegistry` ownership and HMR disposal so runtime listeners, observers, Lenis, and ScrollTriggers can be torn down cleanly.
- Added anchor navigation with Lenis/native scrolling, active-section `aria-current`, hide-on-scroll header behavior, and a scroll progress indicator.
- Added Playwright as a development dependency and verified 320px, 768px, and 1440px viewports: no horizontal overflow, no console/page errors, and visible keyboard focus.

## Milestone 4 — hero and preloader

- Added the session-aware preloader with a short counter/curtain transition. It is skipped for repeat visits in the same session and for reduced-motion users; storage access is guarded.
- Added hero character reveal, rotating role line, staged tagline/CTA entrance, scroll cue entrance, and ScrollTrigger-based hero parallax.
- Kept the hero content as real DOM text with an accessible `aria-label`; split character spans are hidden from assistive technology.
- Added a visibility-change pause for the rotating role timeline and cleanup for hero timelines/listeners.
- Fixed and verified the hero runtime with Playwright: preloader completes, reduced-motion skips it, and no console/page errors occur.

## Milestone 5 — about and experience motion

- Added manually split, accessible word spans for the about summary and a scrubbed opacity reveal using ScrollTrigger.
- Added the experience timeline progress line with a scrubbed scale animation.
- Added one-time stat counters that animate from zero while retaining the final source value in the DOM for no-JS and reduced-motion users.
- Verified with Playwright that all counters reach their expected values, the timeline line animates, no console/page errors occur, and there is no horizontal overflow at 320px, 768px, or 1440px.

## Milestone 6 — projects gallery and detail view

- Added a desktop horizontal project track pinned to the projects viewport with ScrollTrigger; below 900px it reverts to a normal vertical grid.
- Added resize cleanup to clear desktop transforms when switching to mobile layouts.
- Added pointer-device-only card tilt, project-specific CSS visuals for the retrieval pipeline, EEG waveform, and coding editor concepts, and a detail trigger on every card.
- Added an accessible Flip detail panel with dialog semantics, focus trapping, Escape/backdrop/close-button dismissal, focus restoration, and Lenis/body scroll locking.
- Verified with Playwright that the desktop track, mobile grid, modal open/close flow, focus behavior, and console error state work without horizontal overflow.

## Milestone 7 — skills and contact

- Added a CSS-driven skills marquee with duplicated content for a continuous loop, pointer hover pause, and reduced-motion pause.
- Added a clipboard email action with a guarded Clipboard API path and a fallback message for restricted browser contexts.
- Added an optional contact form rendered only when `VITE_FORM_ENDPOINT` is defined. It includes native validation, a honeypot field, async submission, and accessible success/error status text.
- Added responsive min-width protection for grid children so marquee content cannot create page-level horizontal overflow.
- Verified with Playwright that the marquee renders, the optional form is absent without an endpoint, there are no console/page errors, and 320px, 768px, and 1440px have no horizontal overflow.

## Milestone 8 — cursor and magnetic controls

- Added a custom cursor only when a fine pointer is available and reduced motion is not requested. It expands over interactive elements and project cards, with pointer-following dot/ring motion.
- Added magnetic movement to `.button` controls on pointer devices.
- Cursor lifecycle and event listeners are cleaned up through the existing main cleanup registry.
- Verified with Playwright that desktop pointer contexts create the cursor, touch and reduced-motion contexts do not, and no console/page errors occur.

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
