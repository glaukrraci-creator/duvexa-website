/**
 * Scroll story timeline (Variation B · The Window). Dynamically imported by StoryMotion.
 * One scrubbed master timeline per breakpoint (gsap.matchMedia). Timeline units: step n → n+1 happens
 * during [n-1, n]; the last 0.4 is a hold on the finished state.
 * Pinning is done with CSS `position: sticky` inside a pre-sized section (see story.css): same effect as
 * ScrollTrigger `pin`, but no pin-spacer layout shift when this code arrives late, and no iOS pin jitter.
 */
import { ensureRuntime, gsap, ScrollTrigger } from "@/lib/motion-runtime";
import { blur, distance, scale } from "@/lib/motion-tokens";

const THRESHOLDS = [0.5, 1.5, 2.5, 3.5, 4.5];

function isLowPower() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || nav.connection?.saveData === true;
}

export function buildStory(root: HTMLElement): () => void {
  ensureRuntime();
  const scene = root.querySelector<HTMLElement>(".story-stage .scene");
  if (!scene) return () => {};

  const one = (s: string) => scene.querySelector<HTMLElement>(`[data-s="${s}"]`)!;
  const all = (s: string, el: ParentNode = scene) => gsap.utils.toArray<HTMLElement>(el.querySelectorAll(`[data-s="${s}"]`));
  const fromRoot = (s: string) => gsap.utils.toArray<HTMLElement>(root.querySelectorAll(`[data-s="${s}"]`));

  const u = () => parseFloat(getComputedStyle(scene).fontSize);
  const viewportH = () => window.innerHeight;

  const win = one("win");
  const nar = one("nar");
  const book = one("book");
  const pointer = one("pointer");
  const chipTarget = one("chip-target");
  const send = book.querySelector<HTMLElement>(".send")!;
  const hero = root.querySelector<HTMLElement>('[data-s="hero"]')!;
  const caption = root.querySelector<HTMLElement>(".story-caption");
  const steps = fromRoot("step");
  const wipes = fromRoot("wipe");
  const segs = fromRoot("seg");
  const count = root.querySelector<HTMLElement>('[data-s="count"]');
  const low = isLowPower();

  let current = 1;
  const setStep = (time: number) => {
    const next = 1 + THRESHOLDS.filter((t) => time >= t).length;
    if (next !== current && count) {
      current = next;
      count.textContent = `0${next}`;
    }
  };

  /** Copy: hero out, step headlines in and out (texts-reveal tokens: 12px rise, 3px blur). */
  const addCopy = (tl: gsap.core.Timeline) => {
    tl.to([hero, caption].filter(Boolean), { autoAlpha: 0, y: -distance.medium, ease: "out", duration: 0.3 }, 0.08);
    steps.forEach((el, j) => {
      tl.fromTo(
        el,
        { autoAlpha: 0, y: distance.medium * 2, filter: low ? "none" : `blur(${blur.medium}px)` },
        { autoAlpha: 1, y: 0, filter: low ? "none" : "blur(0px)", ease: "smoothOut", duration: 0.3 },
        j + 0.45,
      );
      if (j < steps.length - 1) tl.to(el, { autoAlpha: 0, y: -distance.medium, ease: "out", duration: 0.25 }, j + 1.05);
    });
  };

  /** Background: diagonal sand/matcha sheets, alternating direction. */
  const addWipes = (tl: gsap.core.Timeline) => {
    wipes.forEach((w, j) => {
      const full = w.dataset.from === "left" ? "polygon(0% 0%, 140% 0%, 100% 100%, 0% 100%)" : "polygon(100% 0%, -40% 0%, 0% 100%, 100% 100%)";
      tl.to(w, { clipPath: full, ease: "inOut", duration: 0.85 }, j + 0.05);
    });
    segs.forEach((s, j) => {
      if (j > 0) tl.to(s, { scaleX: 1, ease: "none", duration: 1 }, j - 1);
    });
  };

  /** Build a window's content: caret out → wireframe draws → design in. */
  const addBuild = (tl: gsap.core.Timeline, p: { caret: HTMLElement; wire: HTMLElement; design: HTMLElement; parts: HTMLElement[]; urlA: HTMLElement; urlB: HTMLElement; img?: HTMLElement }) => {
    tl.to(p.caret, { autoAlpha: 0, duration: 0.15 }, 0.12);
    tl.to(p.wire, { opacity: 1, duration: 0.02 }, 0.28);
    tl.to(p.wire.querySelectorAll("rect, line"), { strokeDashoffset: 0, ease: "smoothOut", duration: 0.35, stagger: 0.025 }, 0.3);
    tl.set(p.design, { opacity: 1 }, 1.2);
    tl.fromTo(p.parts, { autoAlpha: 0, y: distance.base }, { autoAlpha: 1, y: 0, ease: "smoothOut", duration: 0.35, stagger: 0.08 }, 1.25);
    if (p.img) tl.fromTo(p.img, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "smoothOut", duration: 0.45 }, 1.35);
    tl.to(p.wire, { autoAlpha: 0, ease: "out", duration: 0.35 }, 1.55);
    tl.to(p.urlA, { autoAlpha: 0, duration: 0.1 }, 1.3);
    tl.to(p.urlB, { opacity: 1, duration: 0.1 }, 1.35);
  };

  /** Show a window directly in its finished state (used for the secondary window). */
  const setBuilt = (p: { caret: HTMLElement; wire: HTMLElement; design: HTMLElement; urlA: HTMLElement; urlB: HTMLElement }) => {
    gsap.set([p.caret, p.wire, p.urlA], { autoAlpha: 0 });
    gsap.set([p.design, p.urlB], { opacity: 1 });
  };

  const wide = { caret: one("caret"), wire: one("wire"), design: one("design"), parts: all("d-part"), img: one("d-img"), urlA: one("url-a"), urlB: one("url-b") };
  const narrow = { caret: one("n-caret"), wire: one("n-wire"), design: one("n-design"), parts: all("n-part"), urlA: one("n-url-a"), urlB: one("n-url-b") };
  const toast = one("toast");

  const scrollTrigger = () => ({
    trigger: root,
    start: "top top",
    end: "bottom bottom",
    scrub: low ? true : 0.6,
    invalidateOnRefresh: true,
    onUpdate: (self: ScrollTrigger) => setStep(self.progress * (self.animation?.duration() ?? 5.4)),
  });

  const mm = gsap.matchMedia();

  mm.add("(min-width: 48rem)", () => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrollTrigger() });
    // Must match story.css: peek 12em, plus 12svh on portrait screens.
    const portrait = () => window.matchMedia("(orientation: portrait)").matches;
    const rise = () => viewportH() - scene.offsetTop - 12 * u() - (portrait() ? 0.12 * viewportH() : 0);

    addCopy(tl);
    addWipes(tl);

    // 1 → 3: the window rises and loses its tilt as it gains structure; then it settles flat.
    tl.fromTo(win, { y: rise, rotationX: 18, scale: 1.04 }, { y: () => rise() * 0.3, rotationX: 9, scale: 1.01, ease: "inOut", duration: 1 }, 0);
    tl.to(win, { y: 0, rotationX: 3, scale: 1, ease: "inOut", duration: 1 }, 1);
    tl.to(win, { rotationX: 0, ease: "inOut", duration: 1 }, 2);
    addBuild(tl, wide);

    // 3: palette + type fragments drift past
    if (!low) {
      const frags = [one("frag-palette"), one("frag-type")];
      tl.fromTo(frags, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, ease: "smoothOut", duration: 0.3, stagger: 0.08 }, 1.3);
      tl.to(frags, { y: -28, ease: "none", duration: 1.1 }, 1.6);
      tl.to(frags, { autoAlpha: 0, ease: "out", duration: 0.25 }, 2.55);
    }

    // 4: booking card + a pointer choosing a day, then moving to "Send"
    const at = (el: HTMLElement, fx: number, fy: number) => ({
      x: () => book.offsetLeft + el.offsetLeft + el.offsetWidth * fx,
      y: () => book.offsetTop + el.offsetTop + el.offsetHeight * fy,
    });
    tl.fromTo(book, { autoAlpha: 0, y: distance.large, scale: scale.large }, { autoAlpha: 1, y: 0, scale: 1, ease: "smoothOut", duration: 0.35 }, 2.25);
    const chip = at(chipTarget, 0.55, 0.6);
    tl.fromTo(pointer, { autoAlpha: 0, x: () => chip.x() + 5 * u(), y: () => chip.y() + 4 * u() }, { autoAlpha: 1, ...chip, ease: "out", duration: 0.35 }, 2.45);
    tl.to(one("chip-on"), { opacity: 1, duration: 0.08 }, 2.82);
    tl.to(pointer, { ...at(send, 0.6, 0.6), ease: "inOut", duration: 0.3 }, 2.92);
    tl.to(pointer, { autoAlpha: 0, duration: 0.2 }, 3.3);

    // 5: the window steps aside and a phone-width copy peels off
    setBuilt(narrow);
    tl.to(win, { x: () => -3.75 * u(), ease: "inOut", duration: 0.8 }, 3.1);
    tl.fromTo(nar, { autoAlpha: 0, x: () => -12 * u(), scale: 0.94 }, { autoAlpha: 1, x: 0, scale: 1, ease: "smoothOut", duration: 0.7 }, 3.15);
    if (!low) {
      const fm = one("frag-mobile");
      tl.fromTo(fm, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, ease: "smoothOut", duration: 0.3 }, 3.55);
      tl.to(fm, { y: -16, ease: "none", duration: 1.4 }, 3.85);
    }

    // 6: live + a new enquiry
    tl.to(one("live"), { opacity: 1, duration: 0.15 }, 4.3);
    tl.fromTo(toast, { autoAlpha: 0, y: -distance.medium, scale: scale.medium }, { autoAlpha: 1, y: 0, scale: 1, ease: "smoothOut", duration: 0.35 }, 4.4);
    tl.to({}, { duration: 0.4 }, 5);
  });

  mm.add("(max-width: 47.999rem)", () => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrollTrigger() });
    const rise = () => viewportH() - scene.offsetTop - 11 * u();

    addCopy(tl);
    addWipes(tl);

    tl.fromTo(nar, { y: rise, rotationX: 16 }, { y: () => rise() * 0.4, rotationX: 6, ease: "inOut", duration: 1 }, 0);
    tl.to(nar, { y: 0, rotationX: 0, ease: "inOut", duration: 1 }, 1);
    addBuild(tl, narrow);

    // 4: a booking sheet slides up inside the phone-width window
    const sheet = one("n-sheet");
    tl.fromTo(sheet, { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, ease: "smoothOut", duration: 0.35 }, 2.25);
    tl.to(one("n-chip-on"), { opacity: 1, duration: 0.08 }, 2.7);

    // 5: the wide version appears behind it
    setBuilt(wide);
    tl.to(sheet, { autoAlpha: 0, ease: "out", duration: 0.2 }, 3.05);
    tl.to(nar, { x: () => 2.25 * u(), ease: "inOut", duration: 0.8 }, 3.1);
    tl.fromTo(win, { autoAlpha: 0, x: () => -1.5 * u(), scale: 0.94 }, { autoAlpha: 1, x: 0, scale: 1, ease: "smoothOut", duration: 0.7 }, 3.2);

    // 6
    tl.to(one("live"), { opacity: 1, duration: 0.15 }, 4.3);
    tl.fromTo(toast, { autoAlpha: 0, y: distance.medium, scale: scale.medium }, { autoAlpha: 1, y: 0, scale: 1, ease: "smoothOut", duration: 0.35 }, 4.4);
    tl.to({}, { duration: 0.4 }, 5);
  });

  // Pause the caret blink while the story is off-screen.
  const io = new IntersectionObserver(([entry]) => {
    root.toggleAttribute("data-offscreen", !entry?.isIntersecting);
  });
  io.observe(root);

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  root.dataset.ready = "true";

  return () => {
    io.disconnect();
    mm.revert();
    delete root.dataset.ready;
  };
}
