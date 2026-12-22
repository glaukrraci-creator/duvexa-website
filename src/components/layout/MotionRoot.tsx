"use client";

import { useEffect } from "react";
import { onIntentOrIdle, yieldToMain } from "@/lib/motion-schedule";

/** Starts smooth scrolling on every page, off the critical path and only when motion is allowed. */
export function MotionRoot() {
  useEffect(() => {
    // iOS Safari applies :active (button press feedback) only when a touch listener exists.
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    const cancel = document.documentElement.classList.contains("motion-ok")
      ? onIntentOrIdle(() =>
          void import("@/lib/motion-runtime").then(async (m) => {
            await yieldToMain();
            m.ensureRuntime();
          }),
        )
      : () => {};
    return () => {
      document.removeEventListener("touchstart", noop);
      cancel();
    };
  }, []);
  return null;
}
