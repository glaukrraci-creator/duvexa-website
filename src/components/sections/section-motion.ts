/**
 * Scroll motion for the sections below the story (and project pages):
 * - [data-settle] windows rise and lose a slight tilt as they enter, the story's "rise and settle" in small form;
 * - [data-process] fills its rail and moves the 01 / 06 counter as the steps pass the middle of the screen.
 * Transform/opacity only, scrubbed (it pauses by itself when nothing scrolls). Only runs with html.motion-ok.
 */
import { ensureRuntime, gsap, ScrollTrigger } from "@/lib/motion-runtime";

export function buildSections(root: ParentNode = document): () => void {
  ensureRuntime();
  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-settle]")).forEach((el) => {
      const phone = el.dataset.settle === "phone";
      gsap.fromTo(
        el,
        { y: phone ? 24 : 32, rotateX: phone ? 0 : 9, transformPerspective: 1400, transformOrigin: "50% 100%" },
        {
          y: 0,
          rotateX: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: phone ? "top 55%" : "top 60%", scrub: 0.6 },
        },
      );
    });

    root.querySelectorAll<HTMLElement>("[data-process]").forEach((sec) => {
      const fill = sec.querySelector<HTMLElement>('[data-p="fill"]');
      const steps = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll('[data-p="step"]'));
      const segs = gsap.utils.toArray<HTMLElement>(sec.querySelectorAll('[data-p="seg"]'));
      const count = sec.querySelector<HTMLElement>('[data-p="count"]');
      const track = sec.querySelector<HTMLElement>(".process-steps");
      if (!fill || !track) return;

      gsap.fromTo(fill, { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: track, start: "top 55%", end: "bottom 55%", scrub: 0.4 },
      });

      const setActive = (n: number) => {
        steps.forEach((s, i) => s.toggleAttribute("data-active", i <= n));
        segs.forEach((s, i) => s.classList.toggle("on", i <= n));
        if (count) count.textContent = String(n + 1).padStart(2, "0");
      };
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 55%",
          onEnter: () => setActive(i),
          onLeaveBack: () => setActive(Math.max(0, i - 1)),
        });
      });
      setActive(0);
    });
  });
  return () => ctx.revert();
}
