# DUVEXA: concept and architecture (Phase 1)

Status: **variation chosen (B · The Window, 2026-12-22).** Arrangement and positioning were not answered before `continue to phase 2`, so Phase 2 uses the recommended options **provisionally** (marked below). Both are cheap to change until Phase 3 builds the remaining sections.

| Decision | Options | Chosen |
|---|---|---|
| Scroll-story variation | A · The Desk / B · The Window / C · The Stack | **B · The Window** (Instrument Serif) |
| Sand/matcha 50/50 arrangement | 1 · Alternating full-width / 2 · Split-screen | **1 · Alternating full-width**, _provisional, please confirm_ |
| Positioning statement + hero headline | P1 / P2 / P3 | **P1** ("Websites that bring your business new enquiries."), _provisional, please confirm_ |

Sketch sources: `docs/sketches/phase-1/` (static HTML, not production code). Screenshots: `docs/screenshots/phase-1/`.
File names: `{A|B|C}-{1440|390}-s-{1|3|6}.png`, with `_l-de` for the German step 1.

---

## 1. Three variations of the signature scroll story

All three tell the same six steps (empty frame → wireframe → design → interaction → mobile → live), with one headline at a time, sand/matcha wipes between steps, a 1/6…6/6 indicator, a "Skip to work" link, and the hero H1 + both CTAs visible before any scrolling. They differ in **how the object is shown**, **how the wipes move** and the **display typeface**.

### A · The Desk
- **In one sentence:** a laptop sits on the right of a split layout, its screen assembles the site, and at step 5 a phone slides in beside it.
- **Motion language:** "assembled on a desk". Pieces arrive inside the screen with short translate + fade moves. Wipes are full-height vertical **curtain panels** travelling right → left. The phone enters from the right with the strong ease-out.
- **Display type:** **Fraunces** (variable serif, OFL). Warm and editorial, with optical sizes so headlines get the high-contrast cut and small text stays sturdy. Albanian/German glyphs are complete.
- **Wordmark:** spaced Fraunces capitals; it stays still in the nav and never animates.
- **Mobile:** the phone is the main object, and the laptop is dropped.
- **Performance risk: low–medium.** Two device frames and more DOM layers, but transform/opacity/clip-path only.
- **Trade-off:** the easiest for a business owner to understand ("a website, on a laptop and a phone"), but laptop mock-ups are the most familiar pattern of the three.

### B · The Window
- **In one sentence:** a frameless browser window rises from below the hero, tilted, and settles flat as it builds itself; at step 5 a narrow copy of the window peels off at phone width.
- **Motion language:** "rise and settle". Over steps 1–3 the window loses its 3D tilt (rotateX 18° → 0) as it gains structure. Wipes are **diagonal sheets** cutting across the whole scene. Headlines swap with a masked rise. The phone is shown as the same window at phone width, not as a device, which explains responsiveness without any hardware.
- **Display type:** **Instrument Serif** (OFL). A condensed, elegant editorial serif with a true italic, which is used for one highlighted word ("*enquiries*", "*Anfragen*").
- **Wordmark:** wide-spaced Instrument Serif capitals. The address bar acts as the second "wordmark" of the story: `your-business.ch` with a blinking caret at step 1, and `praxis-muster.ch` + "Live" at step 6.
- **Mobile:** the narrow window is the object; it peeks from the bottom of the first viewport and rises.
- **Performance risk: low.** Fewest layers, no device chrome, and one 3D transform on a single element.
- **Trade-off:** the most distinctive and calm, and the closest to "light, warm, editorial". The centred hero places the window under the fold line on step 1 (intended: the H1 and CTAs get the full first view).

### C · The Stack
- **In one sentence:** the website is shown as an isometric stack of translucent sheets (structure, design, interaction) that drop in one by one and, at step 6, collapse into one flat page facing the viewer.
- **Motion language:** "laying down layers". Sheets descend into the stack along Z, labelled at the side. Wipes are **horizontal bands** sliding in with a stagger, like layers being laid down. The final collapse is the big moment.
- **Display type:** **Bricolage Grotesque** (variable grotesk, OFL). Characterful and tight, more "studio" than "editorial".
- **Wordmark:** a three-layer square mark (sand, matcha, forest) + DUVEXA. When the stack collapses at step 6, the mark's layers collapse once in sync.
- **Mobile:** the same stack at smaller scale with fewer sheets; the phone appears at the end.
- **Performance risk: medium.** `preserve-3d` with several large layers, Safari compositing quirks, and translucent fills over each other. On low-power devices it would fall back to a flat version.
- **Trade-off:** the most original and "process"-explaining visual. It is also the most abstract: a business owner may not read an isometric sheet as "my website" right away.

**Our recommendation: B · The Window.** It looks the least like other studio sites and carries the brief's "light, warm, calm, confident" character best. It has the lowest performance risk and works almost unchanged on mobile, since the narrow window *is* the mobile object. If you prefer maximum clarity over distinctiveness, choose A. Typefaces can be swapped between variations if you like a motion idea but not its font.

## 2. Sand/matcha 50/50 arrangement (sketch: `arrangement-50-50.png`)
1. **Alternating full-width sections (recommended).** Each section is one colour and the next section takes the other. It matches the story's own wipes, so the site keeps one rhythm. Long German text has full width, and mobile needs no extra rules.
2. **Split-screen halves.** Each section is split into heading and content halves on opposite colours, with sides swapping. It is strong on desktop, but on mobile it turns into many thin bands, and every section needs a balanced two-column layout.

Separation comes from the colour change itself, with a thin espresso line at low opacity only where two same-colour blocks touch.

## 3. Positioning statements and hero headlines
| | Positioning (one sentence) | Hero headline |
|---|---|---|
| **P1** (recommended, used in the sketches) | DUVEXA designs and builds websites for small service businesses that turn visitors into enquiries, at a fixed price and directly with the two founders. | **Websites that bring your business new enquiries.** |
| **P2** | A two-founder studio that replaces outdated small-business websites with fast, mobile-first sites: fixed scope, clear price, live in weeks. | **A better website. A fixed price. Live in weeks.** (depends on the project duration you confirm) |
| **P3** | We give practices, trades and local service businesses a website that looks as professional as their work and makes it easy to call, book or ask. | **Look as good online as you are at your job.** |

All three use the same sub-line pattern: *what* (design + build), *for whom* (dental practices, trades, garages, service businesses), *how* (fixed price, direct with both founders). Once prices are confirmed, "from CHF … / EUR …" can be added to the sub-line or under the CTAs.

## 4. Architecture

### Versions (checked 2026-12-22, pin at install)
Next.js 16.5 · next-intl 4.17 · Tailwind CSS 4.3 · GSAP 3.15 (+ ScrollTrigger, CustomEase; all free) · @gsap/react 2.1 · Lenis 1.3 · Resend 6.51 · @playwright/test 1.66 · @axe-core/playwright 4.14 · TypeScript (strict; the version Next supports).
Node in this environment: 26.15, npm 11.21 (the brief needs ≥ 20).

### Folder structure
```
src/
  app/
    [locale]/
      layout.tsx            html lang, fonts, Nav, Footer, SkipLink, SmoothScroll provider
      page.tsx              home: Story + Services + Work + Process + About + FAQ + Contact
      work/[slug]/page.tsx  project detail (generateStaticParams from projects.ts)
      review/page.tsx       free website review
      imprint/page.tsx · privacy/page.tsx
      not-found.tsx
      opengraph-image.tsx   per-locale OG (1200×630)
    actions/                contact.ts, review.ts (server actions → Resend)
    sitemap.ts · robots.ts · icon / apple-icon
  components/
    layout/                 Nav, MobileMenu, LanguageSwitcher, Footer, SkipLink, Cursor
    story/                  ScrollStory (client), StoryScene (SSR markup of all layers),
                            StoryStills (reduced motion / no-JS), timeline.ts (GSAP)
    sections/               Services, Packages, Work, Process, About, Faq, Contact
    ui/                     Button, Field, Select, Checkbox, Badge, BrowserFrame, PhoneFrame
  content/                  site.ts, projects.ts, packages.ts, faq.ts, process.ts
  i18n/                     routing.ts, request.ts, navigation.ts
  lib/                      motion-tokens.ts, gsap.ts (plugin registration), useReducedMotion,
                            device-tier.ts, validation.ts, rate-limit.ts, email.ts
  styles/                   globals.css (@theme tokens), motion.css (transitions-dev root)
messages/                   en.json, de.json, sq.json
public/                     favicons, images/work/<slug>/…
tests/                      smoke.spec.ts, a11y.spec.ts, screenshots.spec.ts
docs/                       BRIEF, DECISIONS, CONTENT_TODO, ASSETS, sketches/, screenshots/
```

### Rendering strategy for the story (progressive enhancement)
1. The server renders the **complete scene markup** for step 1 plus the H1 and CTAs, so the hero is meaningful before any JS runs (and LCP is the H1 text, not an image).
2. The story script (GSAP + ScrollTrigger + Lenis) is **dynamically imported** after hydration (idle callback), so it never blocks first paint. Its size is reported separately.
3. `prefers-reduced-motion` or no JS shows **StoryStills**: six static frames with their headlines in normal flow, with no pin and no scrub.
4. Device tier (`hardwareConcurrency`, `deviceMemory`, `saveData`, viewport): low tier gets fewer floating fragments, no blur and a shorter pin.
5. iOS Safari: `ScrollTrigger.config({ ignoreMobileResize: true })`, `svh`-based heights and `invalidateOnRefresh`. Lenis smooth scrolling is on for wheel input only, while touch keeps native scrolling (`syncTouch: false`). Lenis is wired to `gsap.ticker` with `lagSmoothing(0)`.
6. Scroll length: about 6 × 100svh on desktop and 4 × 100svh on mobile. Pause timelines with IntersectionObserver when off-screen and on `visibilitychange`.

### i18n plan
- next-intl with `localePrefix: "always"`, locales `en` (default), `de`, `sq`. `/` redirects to `/en` (no automatic language guessing, which is more predictable and better for SEO).
- Same URL slugs in all languages (`/de/work/octadent`). Localised path names are possible later.
- UI strings live in `messages/*.json`, namespaced per section. Long-form content (projects, packages, FAQ) lives in `src/content/*.ts` with `{ en, de, sq }` fields, so one file holds everything about one project.
- `alternates.languages` (hreflang + x-default) and canonical are set per page through `generateMetadata`.
- The language switcher keeps the current path.

### Design tokens
**Colours:** the six brief tokens plus derived shades only (no new hues):
`paper #F1E9D8` (sand lifted, inner surfaces), `sand-deep #D9C9A9`, `matcha-deep #93A574`, `forest-hover` (forest mixed 12% toward espresso), `line` = espresso @ 14%, `line-strong` = espresso @ 32%. Ratios of every new text pair will be verified in Phase 2.

**Verified contrast (WCAG):** espresso/sand 11.96 · espresso/matcha 7.86 · olive-muted/sand 7.37 · olive-muted/matcha 4.85 · forest/sand 7.04 · forest/matcha 4.63 · on-forest/forest 7.04. All pass AA for normal text. Forest is still kept to short text, per the brief.

**Type scale (fluid):** display-xl `clamp(2.75rem, 1.6rem + 4.8vw, 5.75rem)` (H1) · display-l `clamp(2.25rem, 1.4rem + 3.4vw, 4.5rem)` (story headlines) · display-m `clamp(1.75rem, 1.2rem + 2vw, 3rem)` (section titles) · title 1.5rem · body-l 1.125rem · body 1rem · small .875rem · label .8125rem (tracking .08em). Headings use `text-wrap: balance`.

**Spacing:** 4-px base (4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160). Section padding is `clamp(4rem, 10vw, 10rem)`. **Radius:** 6 / 12 / 20 / pill. **Shadow:** one soft three-layer shadow (as in the sketches) plus one small shadow.

**Motion tokens:** one system, transitions-dev names:
| Token | Value | Note |
|---|---|---|
| --duration-stagger / micro / quick / fast / medium / slow / very-slow | 40 / 80 / 150 / 250 / 350 / 400 / 500 ms | as transitions-dev |
| --ease-smooth-out | cubic-bezier(0.22, 1, 0.36, 1) | as transitions-dev |
| --ease-out | **cubic-bezier(0.23, 1, 0.32, 1)** | ⚠ transitions-dev ships plain `ease-out`; emil-design-eng says built-in easings are too weak, and emil wins by our rule |
| --ease-in-out | **cubic-bezier(0.77, 0, 0.175, 1)** | ⚠ same conflict, same resolution |
| --ease-linear / --ease-bounce | linear / cubic-bezier(0.34, 1.36, 0.64, 1) | as transitions-dev. `--ease-bounce-strong` is not used (wrong personality for this brand) |
| distance / scale / blur tokens | as transitions-dev | |

GSAP reads the same values from `src/lib/motion-tokens.ts` (one TS object, and the CSS is generated from it or checked against it in a test), registered as `CustomEase` curves. **Scrubbed story steps have no duration** (scroll position drives them), and their internal eases use the tokens above. One-shot moves (headline swap, toast) use `--duration-*`.

### Motion plan (who animates what)
| Element | System | Notes |
|---|---|---|
| Story pin, scrub, wipes, object build, headline swap, floating fragments | GSAP + ScrollTrigger (+ Lenis) | one master timeline, built only after the dynamic import |
| Page transitions between routes | GSAP | a short sand/matcha wipe echo, skipped under reduced motion |
| Section reveals (Work, Process) | GSAP ScrollTrigger, once | opacity + small translate, stagger 40–80 ms |
| Nav, mobile menu, language dropdown, buttons, accordion (FAQ), form states, toast | CSS (transitions-dev recipes) | menu-dropdown, button press/hover, accordion, error shake, success check, focus ring |
| Cursor (pointer: fine only) | CSS + a tiny rAF follower | hidden over inputs and text areas; off under reduced motion |
| Magnetic buttons | only on the two hero CTAs, if they survive review | off under reduced motion and on touch |

Framer Motion: not planned.

## 5. OctaDent demo, findings (read-only, 2026-12-22)
URL `https://octadent-demo.vercel.app/sq`. What it really has:
- Next.js site in **SQ / EN / DE** with hreflang + x-default and a skip link.
- Hero with an **interactive 3D dental crown** (one canvas, drag to rotate) and a "CAD design ↔ restoration" slider.
- **8 service detail pages** (zirconia crowns & bridges, implants & hybrids, veneers/inlays/onlays, metal-ceramic, removable prosthetics, PMMA temporaries, orthodontic appliances, CAD/CAM services).
- A **digital process** page ("follow a case through the lab": data → design → approval → milling → restoration).
- A **gallery** with 4 categories and detail pages, a technology page, an about page, a partnership page and a contact page.
- WhatsApp, phone, e-mail and Instagram links, and a privacy page.
- Dark navy/cyan visual style, clearly different from DUVEXA's own palette.

⚠ The demo shows **what appear to be the real lab's phone, e-mail, address and Instagram**. Before we show it on our site, we need to know whether that is approved (see CONTENT_TODO).

---

## 6. Phase 2 implementation decisions (2026-12-22)

- **Pinning with CSS `position: sticky`, not ScrollTrigger `pin`.** The story section is pre-sized in CSS (`html.motion-ok .story { height: 600lvh }`, 500lvh on phones), and the stage sticks inside it. Because nothing depends on JS for the layout, there is no layout shift when the animation code arrives later, and no pin-spacer jitter on iOS. Trade-off: the scroll length is fixed in CSS instead of being computed by ScrollTrigger, so the CSS height and the timeline length (5.4 units) must change together.
- **Progressive enhancement.** An inline head script adds `html.motion-ok` only if JS runs, `prefers-reduced-motion` is off and the window is at least 480 px tall. Without it the page shows six static frames (`.story-stills`) in normal reading order. The initial CSS state is step 1, so the hero H1 and both CTAs are complete before any script runs.
- **When the motion code loads** (`src/lib/motion-schedule.ts`): on the first sign of intent (scroll, wheel, touch, pointer down, key) or 3.5 s after `load` plus idle, whichever comes first. If the page opens already scrolled (reload, `/#contact`), it loads at once. Module evaluation and timeline building are split into two tasks. Reason: loading it right after hydration added a ~400 ms long task (4× CPU) during start-up and pushed mobile Lighthouse Performance below 85.
- **Fonts:** only the `latin` subset of Inter and Instrument Serif. It covers ë ç ä ö ü (Latin-1). `latin-ext` only added three more font preloads on the critical path.
- **One scene, sized in `em`:** the illustrated website scales with one `font-size`, so desktop, tablet and phone use the same DOM with different sizes and timelines (`gsap.matchMedia`, breakpoint 48rem).
- **Low-power devices** (≤4 cores, ≤4 GB memory or Save-Data) get the same story without the blur on headline swaps and with direct scrubbing (`scrub: true` instead of 0.6 s smoothing).
- **Lenis** smooths wheel input only (`syncTouch: false`): touch keeps native scrolling. It stops while the mobile menu is open.
- **Motion-token deviation:** `--ease-out` and `--ease-in-out` use the emil-design-eng curves (stronger than transitions-dev's defaults), because emil-design-eng wins on conflicts. GSAP uses the same curves as CustomEases, checked by `tests/tokens.spec.ts`.
- **Language links:** visible text "EN / DE / SQ", plus a screen-reader-only full name ("Deutsch"), so the accessible name contains the visible label (axe `label-content-name-mismatch`).

---

## 7. Phase 3 implementation decisions (2026-12-24)

- **Section order and colour:** Story → Work (sand) → Services (matcha) → Packages (sand) → Process (matcha) → placeholder for About/Contact. Sand and matcha alternate by full-width section (arrangement 1, still provisional).
- **One data file per kind:** every project text lives in `src/content/projects.ts` as `{ en, de, sq }`. Replacing a concept with a real client later means editing that file and adding screenshots; no component changes. Packages live in `src/content/packages.ts`; a `null` price renders a visible "Price to follow" placeholder.
- **Honesty labels come from the data:** `type` (`concept` | `demo` | `client`) drives the label on the card and the project page, plus the concept note and wording ("Planned features", "Suggested technologies"). A test checks that each label appears in all three languages.
- **Concept visuals are drawn in DOM/CSS, not images.** Three themes (paper, night, workshop) built from palette-derived colours only; sized with container query units so one markup serves desktop and phone frames. No stock photos, no AI images. OctaDent uses real screenshots of our own demo.
- **Services accordion** follows transitions-dev recipe 21 (grid-template-rows 0fr → 1fr, chevron flip, blur on content). Closed panels are `inert` only after hydration, so without JavaScript every description stays readable.
- **Section motion:** project visuals settle from a slight tilt to flat as they scroll in (scrubbed, GSAP); the Process rail fills and the 01/06 indicator follows the active step. Both use the same lazy-loaded motion runtime as the story and are off under reduced motion.
- **Performance:**
  - The six reduced-motion story stills (~740 elements) now render on the client only when they are actually shown; visitors without JavaScript get a text-only `<noscript>` version.
  - The translation provider sends only the `a11y`, `nav` and `languages` namespaces to the browser.
  - The four home sections use `content-visibility: auto` (`contain-intrinsic-size: auto 1600px`), which halves the first layout on mobile. Because skipped sections change height as they render (and service rows and images do too), the motion runtime watches the page height and calls `ScrollTrigger.refresh()` (debounced 200 ms). A test opens every service row and checks the Process indicator still matches the scroll position.
- **Built concepts (`built: true`):** a prototype we really built for a business that has not approved being shown is presented as a concept under a fictional brand, with a drawn mock-up only (never its screenshots). It keeps the "Concept project" label, but its page says "Features" / "Technologies" because those are real. First case: Volthalde (online shop). Its theme "shop" (matcha) is the fourth mock-up theme.
- **New project type `product` ("Own product" / "Eigenes Produkt" / "Produkt i yni"):** software we built and own ourselves. Honest alternative to "Live demo" when there is no public link, and to "Concept" when it is real. First case: HR Portal. Projects without a phone screenshot or mock-up show only the desktop window.

---

## 8. Phase 4 implementation decisions (2026-12-24)

- **Home order and colour:** … Process (matcha) → About (sand) → FAQ (matcha) → Contact (sand) → footer (matcha).
- **Forms without new packages:** one shared validator (`src/lib/forms.ts`) runs in the browser for instant feedback and in the server action as the source of truth. Mail goes through Resend's REST API with `fetch`, so no SDK is installed. Order on the server: honeypot (a filled one is accepted silently and dropped) → validation → rate limit (8 per 10 minutes per IP and form, in memory per server instance: best effort on Vercel) → send, or return the WhatsApp fallback when the Resend variables are missing.
- **Works without JavaScript:** the form posts to the server action natively; the server re-renders with errors and the typed values.
- **Fallback:** without Resend keys the visitor is told plainly that the form is not connected yet and gets a WhatsApp link with all their answers pre-written. Nothing is silently lost.
- **Error states:** transitions-dev 12 (error shake) and 40 (button loading), on the shared motion tokens. Deviation (emil-design-eng): errors do not auto-revert after 3 s; they stay until the field is fixed, because a message that disappears before it is read is an accessibility problem. The palette has no error hue, so errors use a heavier espresso border, an icon and text; colour is never the only signal.
- **FAQ:** answers live in `src/content/faq.ts` and match packages.ts. Unanswered questions show a marked placeholder and are excluded from the FAQPage structured data.
- **Translations stay on the server:** form labels are passed to the client form as props; the client provider still only carries the nav namespaces.
- **Known framework quirk:** if a visitor clicks an internal link before the page has finished hydrating, Next.js can keep the previous page's `<link rel="canonical">` in `<head>` next to the new one. A fresh load (what search engines read) always has exactly one correct canonical. Reproduced on every route at 6× CPU throttling; not caused by our code.
- **Contrast fix:** inactive Process step numbers use espresso; olive-muted was 4.42:1 on the dimmed matcha (Lighthouse).
