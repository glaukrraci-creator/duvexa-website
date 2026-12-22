import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./wordmark-path";

/** DUVEXA wordmark: Instrument Serif capitals with wide tracking, as outlines (scripts/build-brand.mjs). */
export function Wordmark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={WORDMARK_VIEWBOX} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path fill="currentColor" d={WORDMARK_PATH} />
    </svg>
  );
}
