/**
 * When to load the motion code (GSAP + ScrollTrigger + Lenis, ~54 kB gzip).
 *
 * The hero is complete in CSS, so nothing visible waits for this code. It loads on the
 * first sign the visitor is about to scroll or interact, or a few seconds after the page
 * has loaded and gone idle, whichever comes first. This keeps it off the main thread
 * while the page is still hydrating on slow phones.
 */
const INTENT_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown", "scroll"] as const;
const IDLE_DELAY_MS = 3500;

export function onIntentOrIdle(start: () => void): () => void {
  let done = false;
  let timer = 0;
  let idleId = 0;
  const opts: AddEventListenerOptions = { passive: true, capture: true };

  const cleanup = () => {
    INTENT_EVENTS.forEach((e) => window.removeEventListener(e, run, opts));
    window.removeEventListener("load", schedule);
    window.clearTimeout(timer);
    if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
  };
  function run() {
    if (done) return;
    done = true;
    cleanup();
    start();
  }
  function schedule() {
    timer = window.setTimeout(() => {
      if (window.requestIdleCallback) idleId = window.requestIdleCallback(run, { timeout: 1000 });
      else run();
    }, IDLE_DELAY_MS);
  }

  // Opened part-way down (reload, or a link to /#contact): the visitor is already scrolling.
  if (window.scrollY > 0) {
    run();
    return () => {};
  }
  INTENT_EVENTS.forEach((e) => window.addEventListener(e, run, opts));
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    done = true;
    cleanup();
  };
}

/** Gives the browser a turn (input, paint) before the next chunk of setup work. */
export const yieldToMain = () => new Promise<void>((resolve) => window.setTimeout(resolve, 0));
