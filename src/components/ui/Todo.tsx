import type { ReactNode } from "react";

/**
 * A clearly marked content placeholder (brief §0.4). Dashed outline + data-todo id, so missing content
 * is visible on the page and easy to find in code. Every id is listed in docs/CONTENT_TODO.md.
 */
export function Todo({ id, children }: { id: string; children: ReactNode }) {
  return (
    <span className="todo" data-todo={id}>
      {children}
    </span>
  );
}
