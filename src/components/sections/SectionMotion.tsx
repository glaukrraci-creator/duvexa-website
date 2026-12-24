"use client";

import { useEffect } from "react";
import { onIntentOrIdle, yieldToMain } from "@/lib/motion-schedule";

/** Loads the section motion off the critical path, like the story (see motion-schedule). Renders nothing. */
export function SectionMotion() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion-ok")) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const cancel = onIntentOrIdle(() => {
      void import("./section-motion").then(async ({ buildSections }) => {
        await yieldToMain();
        if (!cancelled) cleanup = buildSections(document);
      });
    });
    return () => {
      cancelled = true;
      cancel();
      cleanup?.();
    };
  }, []);
  return null;
}
