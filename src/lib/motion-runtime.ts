/**
 * Motion runtime: GSAP + ScrollTrigger + CustomEase + Lenis.
 * Loaded only through dynamic import(), after hydration, and only when html.motion-ok is set
 * (JS on, no reduced-motion preference). Never blocks first paint.
 */
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { bezier, ease } from "./motion-tokens";

let lenis: Lenis | null = null;
let started = false;

export function ensureRuntime() {
  if (started) return;
  started = true;

  gsap.registerPlugin(ScrollTrigger, CustomEase);
  // The motion tokens, as named GSAP eases (one system for CSS and GSAP).
  CustomEase.create("smoothOut", bezier(ease.smoothOut));
  CustomEase.create("out", bezier(ease.out));
  CustomEase.create("inOut", bezier(ease.inOut));

  // iOS Safari: ignore address-bar show/hide resizes so pinned scenes do not jump.
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Smooth scrolling for wheel input only; touch keeps native scrolling (syncTouch: false).
  lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, lerp: 0.12 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // The mobile menu locks scrolling while open.
  window.addEventListener("duvexa:menu", (e) => {
    const open = (e as CustomEvent<{ open: boolean }>).detail.open;
    if (open) lenis?.stop();
    else lenis?.start();
  });

  // Content above a trigger can change height without a window resize (a service row opens,
  // a lazy image arrives). Re-measure trigger positions once the height has settled.
  let lastHeight = document.body.scrollHeight;
  let timer = 0;
  new ResizeObserver(() => {
    const h = document.body.scrollHeight;
    if (h === lastHeight) return;
    lastHeight = h;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }).observe(document.body);

  // If the visitor turns on "reduce motion" while the page is open, reload into the static version.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  reduce.addEventListener("change", () => {
    if (reduce.matches) window.location.reload();
  });
}

export const getLenis = () => lenis;
export { gsap, ScrollTrigger };
