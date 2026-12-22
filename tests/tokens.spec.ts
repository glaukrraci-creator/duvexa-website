import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { duration, ease } from "../src/lib/motion-tokens";

// One motion-token system: the CSS custom properties must equal the TS values GSAP uses.
test("motion.css matches motion-tokens.ts", () => {
  const css = readFileSync("src/styles/motion.css", "utf8");
  const val = (name: string) => css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]?.trim();
  const kebab = (k: string) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  for (const [k, v] of Object.entries(duration)) expect(val(`duration-${kebab(k)}`)).toBe(`${v}ms`);
  for (const [k, v] of Object.entries(ease)) expect(val(`ease-${kebab(k)}`)).toBe(`cubic-bezier(${v.join(", ")})`);
});
