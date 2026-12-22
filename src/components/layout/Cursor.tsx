"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], label, summary";
const TEXT_INPUT = "input, textarea, select, [contenteditable='true']";

/**
 * A small dot that sits exactly on the pointer (no lag, so precision is never lost) and opens a ring
 * over links and buttons. Only for a fine pointer with motion allowed; hidden over text inputs, where
 * the native text cursor is shown.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const html = document.documentElement;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!el || !fine.matches || !html.classList.contains("motion-ok")) return;

    html.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = e.target as Element | null;
      const overText = !!target?.closest(TEXT_INPUT);
      el.dataset.visible = String(!overText);
      el.dataset.mode = target?.closest(INTERACTIVE) ? "link" : "default";
    };
    const hide = () => (el.dataset.visible = "false");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden="true" data-visible="false">
      <span className="cursor-ring" />
    </div>
  );
}
