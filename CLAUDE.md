# DUVEXA website: working rules

Official website of DUVEXA, a web design and development studio run by two equal co-founders, Yllka Dedinca and Glauk Rraci.
The full brief is in [docs/BRIEF.md](docs/BRIEF.md). **At the start of every session, read this file and docs/BRIEF.md before doing anything.**
Decisions taken so far are in [docs/DECISIONS.md](docs/DECISIONS.md), and open content questions are in [docs/CONTENT_TODO.md](docs/CONTENT_TODO.md).

## Phases and stops
- Work in the phases of BRIEF §9. After **every** phase: test, take screenshots and check them, fix, commit, write the phase report (BRIEF §0.5), then **STOP** and wait for `CONTINUE TO PHASE N`.
- Before each phase, inspect the repo and keep everything that already works.
- Label features honestly: Done and tested / Done, needs our content / Partial / Not started.

## Honesty rules (absolute)
- Never invent clients, testimonials, reviews, awards, years of experience, team size, client logos, statistics, results, ROI, "trusted by" claims, or features a demo does not have.
- Concept projects are always labelled as concept projects in every language. Demos are labelled "Live demo".
- OctaDent is a **demo/concept we built**, not a commissioned client project. octadent-lab.com is **not** our work. Never imply otherwise.
- No stock photos of people presented as the team or clients. Until real photos exist, use typographic placeholders.
- Both founders are **Co-founders with equal, shared roles**. Never give them different titles or present one as junior.
- Missing content: use a clearly marked placeholder, add it to docs/CONTENT_TODO.md and ask in the phase report. Never fill gaps with invented facts.

## Stack
- Next.js (App Router) + TypeScript strict + Tailwind CSS, deployed on Vercel.
- i18n: next-intl, routes `/en` (default), `/de`, `/sq`; hreflang on all pages; **no hard-coded UI strings** (they go in `messages/*.json`).
- Motion: **GSAP + ScrollTrigger + Lenis** is the only scroll/hero motion stack. CSS transitions handle UI micro-interactions. Framer Motion only for isolated UI if truly needed, and never on an element GSAP animates.
- 3D: the scroll story is DOM/SVG/CSS. Three.js/R3F only if a chosen variation truly needs it, dynamically imported after main content.
- Fonts: self-hosted via `next/font`, web-licensed, support ë ç ä ö ü. Body: Inter.
- Forms: server action/API route → Resend. Honeypot, rate limit, server validation. Secrets only in `.env.local`, and `.env.example` is committed. Until keys exist, show an email + WhatsApp fallback.
- Analytics: none. If added later, cookieless only.
- Install only what is needed. Ask before adding animation or design skills.

## Palette (fixed, do not replace)
| Token | Hex | Use |
|---|---|---|
| sand | #E6D9BF | background 1 (≈50%) |
| matcha | #A8B88A | background 2 (≈50%) |
| forest | #2F4A2C | accent only: buttons, links, highlights, indicators, active states |
| on-forest | #E6D9BF | text on forest |
| espresso | #1C1F17 | all main text and headlines |
| olive-muted | #3F4234 | secondary text |

- Never put white or light text on sand or matcha. Forest is for short text only; long text stays espresso.
- Extra shades are derived from these colours and documented as tokens. No new hues.
- Every text/background pair meets WCAG AA (verified ratios are in docs/DECISIONS.md).

## Motion rules
- **One motion-token system**: the transitions-dev semantic tokens (`--duration-*`, `--ease-*`, `--distance-*`, `--scale-*`, `--blur-*`). GSAP reads the same tokens (`src/lib/motion-tokens.ts` mirrors the CSS). No second set of durations or easings anywhere.
- If emil-design-eng conflicts with a transitions-dev recipe, follow emil-design-eng and note it in the phase report.
- Never animate one element with two systems. Everything respects `prefers-reduced-motion`. Hover motion is gated behind `(hover: hover) and (pointer: fine)`.
- The custom cursor appears only on `pointer: fine` and never hides the text cursor in inputs.
- Animations pause when off-screen or when the tab is hidden.
- Run the review-animations skill at the end of Phase 2 and Phase 5 and fix what it finds.

## Tool roles (.claude/skills)
| Tool | Role |
|---|---|
| GSAP + ScrollTrigger + Lenis | hero, scroll choreography, page transitions |
| transitions-dev | CSS micro-interactions (menu, dropdown, modal, buttons, tabs, form states) |
| emil-design-eng | whether and how something animates; UI polish |
| review-animations | quality review of animation code |
| playwright-cli | screenshots and visual checks while working (file:// is blocked, so serve over http) |
| @playwright/test + @axe-core/playwright | the project's automated smoke and accessibility tests |

## See your own work
After any visible change: screenshots at **390×844, 768×1024, 1440×900**, at least **EN and DE**. Inspect them for overflow, bad line breaks, collisions, weak hierarchy, low contrast and empty-looking areas, and fix what you find. Save the final screenshots for each phase in `docs/screenshots/phase-N/`.

## Budgets (production build, `npm run build && npm start`)
Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 · LCP < 2.5 s · CLS < 0.1 · no long blocking tasks · ~60 fps · no horizontal overflow from 320 px · zero console errors/warnings · zero TS/lint errors · no serious or critical axe violations. Report the home page's initial JS separately from the animation code. If a budget is missed, report it with the trade-off. Never lower quality silently.

## Copy
Write for business owners: short, concrete, benefit-first. No clichés ("craft digital experiences", "pixel-perfect", "next level", "passionate team"). English is the source. German is Swiss-friendly: "ss" never "ß", formal "Sie". Albanian is standard and uses formal "ju". List uncertain phrasing in docs/CONTENT_TODO.md.

## Where things live
- `src/content/`: projects.ts, packages.ts, faq.ts, site.ts (all contact data in one place)
- `messages/en.json`, `de.json`, `sq.json`: UI strings
- `docs/`: BRIEF.md, DECISIONS.md, CONTENT_TODO.md, ASSETS.md, screenshots/, sketches/
- Git: commit at the end of every phase with a clear message.
