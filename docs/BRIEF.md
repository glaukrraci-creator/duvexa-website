# DUVEXA — Official Website Build
## Claude Code Master Prompt v5

You are acting as a senior creative director, UI/UX designer, conversion copywriter, motion developer and frontend engineer working as one person with high standards.

Build the official website of **DUVEXA**, an independent web design and development studio founded by **Yllka Dedinca** and **Glauk Rraci**.

The website has two jobs, in this order:
1. **Win clients.** A busy small-business owner must understand within five seconds what DUVEXA does, for whom, roughly what it costs and how to start, and must trust the studio enough to get in touch.
2. **Prove the craft.** The site itself is DUVEXA's strongest portfolio piece: distinctive, fast, precise and memorable.

When the two conflict, clarity and trust win over effects.

---

## 0. HOW YOU WORK (CRITICAL)

### 0.1 Phases and stops
Work strictly in the phases in Section 9. **After EVERY phase: test, visually check, fix, commit to git, write the phase report, then STOP** and wait for `CONTINUE TO PHASE N`. Never start the next phase on your own. If we ask for changes, make them before moving on.

Before each phase, inspect the current repository and preserve everything that already works. If the folder is empty, initialise the project as specified in Section 3.

### 0.2 Persistent rules
In Phase 1, create `CLAUDE.md` containing the non-negotiable rules of this brief (honesty rules, stack, motion rules, budgets, phase stops, where content lives). Keep this brief itself as `docs/BRIEF.md`. In every new session, read both before doing anything.

### 0.3 See your own work
You cannot judge a design from code alone. After building or changing any visible section, use `playwright-cli` (Section 3.1) to take screenshots at **390×844, 768×1024 and 1440×900**, in at least English and German (German text is longer), then inspect them and fix problems: overflow, awkward line breaks, collisions, weak hierarchy, low contrast, empty-looking areas. Save the final screenshots of each phase in `docs/screenshots/phase-N/`. Do not report a section as done without having looked at it.

### 0.4 When unsure
If a requirement is ambiguous, conflicts with another, or needs content only we have, do not invent it: use a clearly marked placeholder, add it to `docs/CONTENT_TODO.md`, and ask in the phase report.

### 0.5 Phase report (every phase)
1. What was built
2. Files created or changed
3. Commands and tests run, with **actual** results
4. Lighthouse and build results (from Phase 2 on)
5. Screenshot folder for this phase
6. Problems found and fixed
7. Open issues and trade-offs
8. Open items from `CONTENT_TODO.md`
9. Confirmation that you have stopped

Label every feature as: **Done and tested** / **Done, needs our content** / **Partial** / **Not started**. Never overstate completion.

---

## 1. STUDIO INFORMATION

| Field | Value |
|---|---|
| Name | DUVEXA |
| Founders | Yllka Dedinca and Glauk Rraci — both Co-founders with equal, shared roles. They work together on every project (design, development and client communication). Never present one as junior or assign them different titles. |
| Base | Kosovo, working remotely |
| Clients | Small and medium service businesses in Switzerland, the German-speaking region, Kosovo/Albania and internationally |
| Email | [EMAIL — preferably on the DUVEXA domain] |
| Phone / WhatsApp | +383 44 112 011 → `https://wa.me/38344112011` |
| Domain | [DOMAIN] |
| Booking link | [CAL.COM / CALENDLY URL — optional] |
| Legal details for Imprint | [LEGAL NAME, ADDRESS, BUSINESS REGISTRATION NO. if registered] |
| Logo | [EXISTING LOGO FILE — or "none": then propose a wordmark in Phase 1] |
| Design references we like | [OPTIONAL: 2–3 URLs and what we like about each] |

**Stage:** new studio, no paying clients yet. The site must be honest about this through what it shows, without apologising for it. Our strengths to communicate: direct work with the two founders, modern technology, fixed scopes and clear prices, fast communication, attention to detail.

### Honesty rules (absolute)
Never invent: clients, testimonials, reviews, awards, years of experience, team size, client logos, statistics, results, ROI, "trusted by" claims, or features a demo does not have. Concept projects are always labelled as concept projects, in every language. No stock photos of people presented as team or clients.

---

## 2. TARGET AUDIENCE AND POSITIONING

Primary visitor: the owner or manager of a small service business (dental practice, clinic, trades such as plumbing/heating/electrical, construction and renovation, automotive, real estate, hospitality) whose website is outdated, hard to use on mobile, or does not generate enquiries.

What they want to know, in order:
1. Can you make my business look professional online and bring me more enquiries?
2. What does it cost and how long does it take?
3. Have you done this kind of work? Can I trust you?
4. How do I start, with little effort?

In Phase 1, propose **three positioning statements** (one sentence each) and a matching hero headline for each. We choose one.

**Low-friction offer:** besides "Start a project", offer **"Get a free website review"**: the visitor submits their current website URL and email, and we reply personally with a short review. This is our main lead magnet. No automated review is generated by the site.

---

## 3. TECHNICAL STACK

- **Next.js (App Router) + TypeScript (strict) + Tailwind CSS.** Deployment target: Vercel.
- **i18n:** `next-intl` (or a justified equivalent). Routes `/en`, `/de`, `/sq`; English default; language switcher; `hreflang` on all pages; all strings in message files, none hard-coded.
- **3D (optional):** the signature scroll story (Section 4.4) is built primarily with DOM/SVG/CSS layers animated by GSAP, not with WebGL. Use Three.js via React Three Fiber + drei only if a chosen variation genuinely needs it, dynamically imported **after** the main content renders. Prefer procedural geometry and materials. Any HDRI, model or texture must be small, self-hosted and license-free (document the source and licence in `docs/ASSETS.md`).
- **Motion:** ONE primary stack: GSAP + ScrollTrigger + Lenis. Framer Motion only for isolated UI transitions if truly needed, never on the same element as GSAP. All motion respects `prefers-reduced-motion`.
- **Fonts:** self-hosted via `next/font`, with licences allowing web use. One display typeface + Inter for body. Justify the display choice in Phase 1. It must support Albanian (ë, ç) and German (ä, ö, ü) characters.
- **Forms:** server action or API route sending email via Resend. Honeypot field, basic rate limiting, server-side validation. Keys only in `.env.local` (provide `.env.example`, never commit secrets). Note that Resend requires a verified sending domain. Until keys exist, the form shows a clear fallback (email and WhatsApp) and the code is ready to connect.
- **Analytics:** none by default. If added later, only a cookieless option (Vercel Analytics or Plausible) so no cookie banner is needed.
- **Testing:** Playwright for screenshots and smoke tests (navigation, language switch, menu, project detail, form validation). `@axe-core/playwright` for automated accessibility checks.
- **Browsers:** latest two versions of Chrome, Safari (including iOS Safari), Firefox and Edge. Test the pinned scroll story on iOS Safari specifically (address-bar resizing, smooth scrolling).
- Install only what is needed. Git commit at the end of every phase with a clear message.

---

### 3.1 Agent tools and skills

These tools are installed for this project. Each has ONE role; do not let them overlap.

| Tool | Role |
|---|---|
| **GSAP + ScrollTrigger + Lenis** | Hero, scroll choreography and page transitions only |
| **transitions-dev skill** | CSS micro-interactions of UI components: menu, dropdowns, modals, buttons, tabs, form states |
| **emil-design-eng skill** | Judgement on whether and how something should animate, and overall UI polish |
| **review-animations skill** | Quality review of all animation code |
| **playwright-cli skill** | Screenshots and visual checks while working (Section 0.3) |
| **@playwright/test + @axe-core/playwright** | The project's automated smoke and accessibility tests |

Rules:
- Adopt the transitions-dev semantic motion tokens as the project's **single motion-token system**. GSAP timings must reuse the same duration and easing tokens. No second set of durations or easings anywhere.
- If an emil-design-eng principle conflicts with a transitions-dev recipe, follow emil-design-eng and note it in the phase report.
- Run review-animations at the end of Phase 2 and Phase 5 and fix what it finds.
- Never animate the same element with two systems. All motion respects `prefers-reduced-motion`.
- Do not install additional animation or design skills without asking us.

**Setup (Phase 1).** Check whether each tool is installed. For anything missing, show us the exact commands, wait for our approval, then run them from the project folder:

```
npx -y skills add emilkowalski/skills --skill emil-design-eng --agent claude-code
npx -y skills add emilkowalski/skills --skill review-animations --agent claude-code
npx -y skills add Jakubantalik/transitions.dev
npm install -g @playwright/cli@latest
playwright-cli install-browser
playwright-cli install --skills
```

Before installing a third-party skill, read its `SKILL.md` and tell us in one line what it does and whether anything in it looks unsafe (e.g. instructions to run unrelated commands or send data elsewhere). On Windows, if `playwright-cli` is not found on PATH, use `npx @playwright/cli` instead. Requires Node.js 20 or newer. After installation, confirm that each skill appears in `.claude/skills/` and works (e.g. one test screenshot with playwright-cli).

---

## 4. DESIGN DIRECTION

### 4.1 The originality rule
Dark backgrounds, glass, chrome, grain, custom cursors, magnetic buttons and split-text reveals are now common on studio websites. Using them does not make a site original. **Originality comes from one strong central idea: the signature scroll story in Section 4.4**, applied consistently to the hero, transitions, project views, section dividers and the closing section. Use fewer effects, executed with more care. Every effect must serve the idea or the visitor; remove any that does neither.

### 4.2 Colour palette (chosen by us — do not replace)

| Token | Hex | Use |
|---|---|---|
| `sand` | `#E6D9BF` | Primary background colour 1 |
| `matcha` | `#A8B88A` | Primary background colour 2 |
| `forest` | `#2F4A2C` | Third colour and accent: primary buttons, links, highlighted words, icons, step indicator, active and hover states |
| `on-forest` | `#E6D9BF` | Text on forest buttons (contrast about 7:1) |
| `espresso` | `#1C1F17` | All main text and headlines |
| `olive-muted` | `#3F4234` | Secondary text (meets AA on both backgrounds) |

Forest meets AA as text on sand (about 7:1) and on matcha (about 4.6:1), but use it for short text only (links, labels, highlighted words), never for long paragraphs; body text stays espresso. Forest is an accent: it should cover far less area than sand and matcha, so the 50/50 balance between them stays intact.

Rules:
- **Sand and matcha are used equally (about 50/50).** Neither dominates the page. Arrangement: [OUR CHOICE: alternating full-width sections / split-screen halves on desktop]. On mobile, split layouts stack and alternate.
- **Never white or light text on sand or matcha** (contrast too low). Text is always espresso or olive-muted.
- Separation between sand and matcha areas comes from the colour change itself; use thin espresso lines at low opacity only where needed.
- Derive any extra shades (hover, borders, subtle fills) from these colours and document them as tokens. No new hues.
- All text/background pairs must meet WCAG AA contrast; verify and report the ratios.
- Define a type scale, spacing scale, radius and motion tokens alongside the colours.

### 4.2b Visual character
Light, warm, calm and confident. Editorial typography with large, elegant headlines (a refined serif or a characterful grotesk for display, decided in Phase 1), generous negative space, soft natural shadows, tactile surfaces (paper, ceramic, frosted glass) instead of chrome or neon. No dark-mode-first aesthetic, no glow effects.

### 4.3 Brand assets
Produce: wordmark (SVG), favicon set, Apple touch icon, and Open Graph images per language (1200×630). If we provide a logo, use it and do not redesign it.

### 4.4 Signature scroll story (the central idea)

**Reference logic** (from a product website we like, not to be copied): one single object stays fixed in the centre of the screen while the visitor scrolls. With every scroll step the object **transforms a little further**, a **large headline changes** to name what just happened, **background panels slide or wipe in** to change the colour of the scene, and **small elements float around** the object for depth. The page feels like one continuous story about one thing, instead of a list of sections.

**Our version: the website that builds itself.** The central object is a website (shown in a laptop or browser frame, with a phone appearing at the end) that assembles itself step by step as the visitor scrolls. Each step matches our process and has one short headline:

| Step | What happens to the object | Headline idea (refine in copy) |
|---|---|---|
| 1 | Empty frame with a blinking cursor | "It starts with your business." |
| 2 | Wireframe lines draw the structure | "Built around what you offer." |
| 3 | Colours, type and images fill in | "Designed to feel like you." |
| 4 | Buttons, a booking/enquiry form and navigation become interactive | "Made to turn visitors into clients." |
| 5 | A phone slides in showing the same site, perfectly adapted | "Perfect on every screen." |
| 6 | The site goes live: a subtle "Live" indicator, a new enquiry notification appears | "Live. And working for you." |

Rules for the effect:
- Implemented as a **pinned section with a scrubbed GSAP timeline** (ScrollTrigger `pin` + `scrub`), with Lenis for smooth scrolling. The object is built from **real DOM/SVG layers** (frame, wireframe lines, blocks, text, images), not a pre-rendered video, so it stays sharp, light and editable.
- **Background wipes alternate sand and matcha** between steps (diagonal or panel wipes), which is also how the 50/50 colour balance appears in the hero.
- Headlines change with a clean masked or crossfade transition; one headline visible at a time. Small floating elements (UI fragments, cursor, small shapes) drift slightly for depth; keep them subtle.
- The total story must not feel long: about **5–7 viewport heights** of scroll on desktop. A small step indicator (1/6 … 6/6) shows progress.
- The first viewport still shows what DUVEXA does, for whom, and the primary CTA (Section 5B) before any scrolling.
- Visitors can skip it: a "Skip to work" link and normal keyboard navigation.
- **Mobile:** same story with fewer layers and shorter scroll distance, no heavy effects; the phone frame can be the main object. Must stay smooth on mid-range phones.
- **Reduced motion:** no pinning or scrubbing; show the six steps as a static sequence of stills with headlines.
- The same visual language (the object transforming, sand/matcha wipes, floating fragments) returns in smaller form in project detail pages and the contact section, so the whole site feels like one idea.
- The Process section (5E) must not repeat the story; it becomes a concise, practical list of steps with durations and deliverables, referencing the story visually only lightly.

---

## 5. SITE STRUCTURE

Home page with sections, plus routes for project details, the free review, legal pages and 404.

### A. Global UX
- Top navigation: wordmark, Work, Services, Process, About, Contact, language switcher, primary CTA.
- Full-screen overlay menu on mobile, keyboard- and screen-reader-accessible (focus trap, Escape closes).
- Custom cursor only on `pointer: fine`; never hides the text cursor in inputs.
- Magnetic buttons and text reveals only where they help; disabled under reduced motion.
- All important text is real HTML text, never rendered only inside the canvas.

### B. Hero
- The hero opens the signature scroll story (Section 4.4): step 1 is visible in the first viewport, together with the headline and CTAs. Any animation pauses when off-screen or when the tab is hidden.
- In the first viewport, without scrolling, on mobile too: **what DUVEXA does, for whom, one primary CTA** ("Start a project") and a secondary CTA ("Free website review").
- Mobile and low-power devices: lightweight version (static render, poster or simplified scene).
- The hero must look complete and meaningful even before scripts load.

### C. Services and packages
Interactive composition (no flat 3-card grid): expanding rows, layered typography or index rows with previews.

Services: Website Design, Website Development, Redesign & Optimization, E-commerce, Online Booking & Enquiry Systems, Local SEO & Google Business Profile, UI/UX Design.

Packages, showing **starting prices in both CHF and EUR** on all language versions:

| Package | Included | From |
|---|---|---|
| Starter | [SCOPE: e.g. up to 5 pages, mobile-first, contact form, basic SEO] | [CHF / EUR] |
| Business | [SCOPE: e.g. up to 10 pages, multilingual, booking/enquiry flow, local SEO] | [CHF / EUR] |
| Custom | Larger or special projects | On request |

Under the packages: "Fixed price confirmed after a short call." plus what every package includes: [e.g. revisions, handover, 30 days of support — CONFIRM].

### D. Selected Work
All project data in `src/content/projects.ts` with fields: slug, title, type (`concept` | `demo` | `client`), industry, short description (translated), live URL, technologies, images, features. Replacing a concept with a real client project later must only require editing this file and adding images. The label shown follows the type: "Concept project" / "Konzeptprojekt" / "Projekt koncept", "Live demo" / "Live-Demo" / "Demo live".

Projects:
1. **OctaDent: dental laboratory website (demo).** Live demo: https://octadent-demo.vercel.app/sq. A concept we designed and built for a dental laboratory in Prishtina. It is NOT a commissioned client project, and the official octadent-lab.com site is not our work; never imply otherwise. Inspect the demo read-only in Phase 3 to describe its real features and capture screenshots.
2. **HR management web app (demo).** Include only if we provide a deployed URL: [URL — or remove].
3. **Two or three new concept projects** for our target industries, e.g. a Swiss dental practice, a plumbing and heating company, an automotive garage. Designed as convincing static mockups inside browser and phone frames. Use clearly fictional brand names; do a quick web search to make sure each name is not an existing business in that industry.

Each project opens `/[locale]/work/[slug]` with: the starting problem, our approach, key screens (desktop and mobile), features, technologies, a live link if one exists, and a CTA at the end. No invented results.

### E. Process
Scroll-linked journey: 01 Discovery, 02 Strategy, 03 Design, 04 Development, 05 Launch, 06 Support. Each step: what happens, what the client receives, what we need from the client. Typical project duration: [e.g. 3–6 weeks — CONFIRM].

### F. About
Honest studio story: who we are, why we started, how we work. Introduce Yllka Dedinca and Glauk Rraci as equal co-founders who handle every project together, from first call to launch, with a short bio each [BIOS — draft neutral placeholders until we supply them]. Present this as a strength: the client always works directly with both founders. Photos: [SUPPLY — until then, a tasteful typographic placeholder, never stock photos].

### G. FAQ
6–8 real questions: cost, duration, working with clients abroad, what we need from you, languages, who owns the website and domain afterwards, maintenance and hosting, payment terms [CONFIRM]. Answers must be consistent with packages and process. Add FAQ structured data.

### H. Contact
- Closing headline inviting the visitor to start.
- Form: name, email, company, current website (optional), service interest, budget range, message, privacy consent checkbox. Client- and server-side validation, honeypot, clear success and error states, accessible error messages.
- Email, WhatsApp button, booking link, expected reply time [e.g. within one working day — CONFIRM].

### I. Free website review page
`/[locale]/review`: short explanation of what the visitor receives, form with website URL, name, email and consent. Sent the same way as the contact form. Honest wording: a personal review by the founders, delivered by email.

### J. Footer, legal and system pages
- Footer: wordmark, one-line tagline, navigation, email, WhatsApp, language switcher, Imprint, Privacy Policy, © year.
- **Imprint** and **Privacy Policy** pages in all three languages: operator, contact, what forms collect and why, where data is sent (Resend), hosting (Vercel), no tracking cookies, contact for data requests. Mark them clearly as drafts that we must review; this is not legal advice.
- Custom **404** page in the site's style, with links home and to contact.

---

## 6. QUALITY AND PERFORMANCE BUDGETS

Measured on the production build (`npm run build && npm start`):
- **Lighthouse mobile:** Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. Report actual scores per phase.
- **LCP** < 2.5 s (simulated mobile 4G); **CLS** < 0.1; **INP** reasonable with no long blocking tasks during interaction.
- Scroll-story scripts must not block first paint; report the home page's initial JS size and the animation code size separately (and the 3D chunk if one is used).
- ~60 fps on a mid-range laptop; detect low-power devices and fall back.
- Zero horizontal overflow from 320 px up.
- Full keyboard navigation, visible focus, skip link, semantic headings, alt texts, labelled form fields, no axe violations of serious or critical level.
- No stuck hover states on touch.
- Images: modern formats via `next/image`, correct sizes, lazy-loaded below the fold.
- SEO: unique title and description per page and language, OG images, `hreflang`, canonical URLs, sitemap.xml, robots.txt, Organization and FAQ structured data.
- Zero console errors and warnings; zero TypeScript and lint errors.

If a budget cannot be met with the chosen variation, report it with the trade-off. Do not silently lower quality.

---

## 7. COPYWRITING RULES

- Write for a business owner, not for designers: clear, short, concrete, benefit-first.
- Every section answers one visitor question (Section 2).
- No clichés ("we craft digital experiences", "pixel-perfect", "next level", "passionate team"), no exaggeration, no invented facts.
- English is the source. German: Swiss-friendly, "ss" instead of "ß", formal "Sie". Albanian: standard Albanian, formal "ju". Natural translations, not word for word. List any uncertain phrasing in `CONTENT_TODO.md` for our review.
- Check that German text (usually 20–30% longer) does not break layouts.

---

## 8. REPOSITORY CONVENTIONS

- `src/content/` for projects, packages, FAQ and site settings (contact data in one place: `site.ts`).
- `messages/en.json`, `de.json`, `sq.json` for UI strings.
- `docs/` for BRIEF.md, CONTENT_TODO.md, ASSETS.md, screenshots.
- README with: how to run, how to build, how to deploy to Vercel, how to edit projects, prices, contact data and translations, and how to connect Resend.

---

## 9. PHASES

### Phase 1 — Discovery, Concept and Architecture (no feature code)
- Inspect the repository and environment (Node version, npm, git).
- Set up and verify the agent tools and skills as described in Section 3.1 (with our approval before installing). Read the installed skills before designing anything.
- Inspect the OctaDent demo read-only to understand our existing work.
- The central idea (Section 4.4) and the palette (Section 4.2) are already decided. Propose **three variations of the signature scroll story**, differing in how the object is shown and transforms (e.g. laptop + phone frames; a floating browser window without device; an abstract layered "website stack" that assembles), how the sand/matcha wipes move, and the display typeface. For each: one-sentence description, motion language, how the wordmark behaves, and performance risk (low/medium/high).
- For each variation, a rough static visual sketch (HTML mock-up screenshots of steps 1, 3 and 6 at desktop and mobile) so we can compare them visually.
- Propose the 50/50 arrangement of sand and matcha for the rest of the page (alternating sections vs split screen), with a sketch, unless we have already filled in our choice in Section 4.2.
- Three positioning statements with matching hero headlines (Section 2).
- Architecture, folder structure, tokens, i18n and motion plan.
- Create `CLAUDE.md`, `docs/BRIEF.md`, `docs/CONTENT_TODO.md`.
- **STOP.** We choose a variation, the 50/50 arrangement (if not yet chosen) and a positioning statement.

### Phase 2 — Core Shell and Hero
Project setup, tokens, fonts, i18n routing, layout, navigation and mobile menu, cursor, footer, wordmark and favicons, the hero and the full signature scroll story (Section 4.4) with its mobile and reduced-motion versions, 404 page.
Acceptance: builds with zero errors; hero works and is screenshot-checked on all three viewports and in EN and DE; budgets met for the home page so far. **STOP.**

### Phase 3 — Services, Work and Process
Services and packages, Selected Work (including OctaDent and the new concept projects) with detail routes, Process.
Acceptance: all responsive and screenshot-checked; project data fully driven by `projects.ts`; no untranslated strings. **STOP.**

### Phase 4 — About, FAQ, Contact, Review and Legal
About, FAQ, Contact form, free review page, Imprint, Privacy Policy, all three languages complete.
Acceptance: forms validate and either send or show the documented fallback; legal pages exist in all languages and are marked as drafts; smoke tests pass. **STOP.**

### Phase 5 — Polish and QA
Motion refinement, accessibility pass (axe + manual keyboard test), SEO, performance optimisation, cross-browser and iOS Safari checks, final screenshots, production build, Vercel deployment readiness, README.
Acceptance: all budgets in Section 6 met or explicitly reported; zero errors; final summary of where to edit content and what is still missing from us. **STOP AND DELIVER THE FINAL REPORT.**

---

Start with **Phase 1**. Do not write feature code before we have chosen a variation.
