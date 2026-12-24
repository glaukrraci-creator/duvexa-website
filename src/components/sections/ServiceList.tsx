"use client";

import { useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

export type ServiceItem = { id: string; name: string; short: string; text: string; points: string[] };

/**
 * Expanding index rows (brief §5C: no flat card grid). Accordion recipe 21 (transitions-dev):
 * height via grid-template-rows 0fr ↔ 1fr, chevron flipped with scaleY. Rows open independently.
 * Without JS (html:not(.js)) every panel is shown open by CSS, so no content is hidden.
 */
export function ServiceList({ items, includesLabel }: { items: ServiceItem[]; includesLabel: string }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  // false while server-rendering and hydrating, true after: closed panels become inert only once JS can open them.
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ol className="svc-list">
      {items.map((s, i) => {
        const isOpen = open.has(s.id);
        return (
          <li key={s.id} className="svc" data-open={isOpen ? "true" : "false"}>
            <h3 className="svc-h">
              <button
                type="button"
                className="svc-head"
                id={`svc-${s.id}-head`}
                aria-expanded={isOpen}
                aria-controls={`svc-${s.id}-panel`}
                onClick={() => toggle(s.id)}
              >
                <span className="svc-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc-name">{s.name}</span>
                <span className="svc-short">{s.short}</span>
                <span className="svc-chevron" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none"><path d="M4 6.5L8 10.5L12 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </button>
            </h3>
            <div
              className="svc-panel"
              id={`svc-${s.id}-panel`}
              role="region"
              aria-labelledby={`svc-${s.id}-head`}
              inert={ready && !isOpen ? true : undefined}
            >
              <div className="svc-inner">
                <div className="svc-content">
                  <p className="svc-text">{s.text}</p>
                  <div>
                    <p className="svc-inc">{includesLabel}</p>
                    <ul className="checks">
                      {s.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
