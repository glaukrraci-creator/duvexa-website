"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

const noopSubscribe = () => () => {};

/**
 * FAQ rows: the same accordion as the services (transitions-dev recipe 21, shared .svc-* styles),
 * one question open at a time. Without JS every answer is shown (html:not(.js) in CSS).
 */
export function FaqList({ items }: { items: { id: string; q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  return (
    <div className="svc-list faq-list">
      {items.map((f) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className="svc faq" data-open={isOpen ? "true" : "false"}>
            <h3 className="svc-h">
              <button
                type="button"
                className="svc-head"
                id={`faq-${f.id}-head`}
                aria-expanded={isOpen}
                aria-controls={`faq-${f.id}-panel`}
                onClick={() => setOpen(isOpen ? null : f.id)}
              >
                <span className="svc-name">{f.q}</span>
                <span className="svc-chevron" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none"><path d="M4 6.5L8 10.5L12 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </button>
            </h3>
            <div
              className="svc-panel"
              id={`faq-${f.id}-panel`}
              role="region"
              aria-labelledby={`faq-${f.id}-head`}
              inert={ready && !isOpen ? true : undefined}
            >
              <div className="svc-inner">
                <div className="faq-answer">{f.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
