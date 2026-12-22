"use client";

import { useEffect, useRef } from "react";
import { onIntentOrIdle, yieldToMain } from "@/lib/motion-schedule";

/** Loads the scroll-story timeline off the critical path (see motion-schedule). Renders nothing visible. */
export function StoryMotion() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-story]");
    if (!root || !document.documentElement.classList.contains("motion-ok")) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const cancel = onIntentOrIdle(() => {
      import("./story-timeline")
        // Two tasks instead of one long one: evaluate the module, yield, then build the timeline.
        .then(async ({ buildStory }) => {
          await yieldToMain();
          if (!cancelled) cleanup = buildStory(root);
        })
        .catch(() => {
          // If the animation code cannot load, fall back to the static stills.
          document.documentElement.classList.remove("motion-ok");
        });
    });

    return () => {
      cancelled = true;
      cancel();
      cleanup?.();
    };
  }, []);

  return <span ref={ref} hidden />;
}
