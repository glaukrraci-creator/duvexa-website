/**
 * The project's single motion-token system (transitions-dev names).
 * CSS mirrors these values in src/styles/motion.css; tests/tokens.spec.ts checks they stay identical.
 *
 * Deviation, noted per CLAUDE.md: transitions-dev ships the built-in `ease-out` / `ease-in-out` keywords.
 * emil-design-eng says built-in easings are too weak; by our rule emil wins, so these two tokens use strong curves.
 */
export const duration = {
  stagger: 40,
  micro: 80,
  quick: 150,
  fast: 250,
  medium: 350,
  slow: 400,
  verySlow: 500,
} as const;

export const ease = {
  smoothOut: [0.22, 1, 0.36, 1],
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  bounce: [0.34, 1.36, 0.64, 1],
} as const;

export const distance = { micro: 4, small: 6, base: 8, medium: 12, large: 30 } as const;
export const scale = { large: 0.96, medium: 0.97, small: 0.98, tiny: 0.99 } as const;
export const blur = { small: 2, medium: 3, large: 8 } as const;

/** "0.22,1,0.36,1": the form GSAP CustomEase accepts. */
export const bezier = (e: readonly number[]) => e.join(",");
