"use client";

import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { submitContact, submitReview } from "@/app/actions/forms";
import { validate, type Errors, type FormKind, type FormResult, type Values } from "@/lib/forms";

export type Option = { id: string; label: string };
export type FormLabels = {
  name: string; email: string; company: string; website: string; service: string; budget: string; message: string; url: string;
  optional: string; choose: string; honeypot: string; submit: string; sending: string;
  errors: Record<string, string>;
  sentTitle: string; sentText: string; fallbackTitle: string; fallbackText: string; fallbackCta: string;
  errorText: string; rateLimited: string; waGreeting: string; opensInNewTab: string;
};

type Props = {
  kind: FormKind;
  locale: string;
  labels: FormLabels;
  consent: ReactNode;
  services?: Option[];
  budgets?: Option[];
  whatsapp: string;
};

const INITIAL: FormResult = { status: "idle" };
// Error-shake recipe (transitions-dev 12): two legs of --shake-dur-a and two of --shake-dur-b.
const shakeMs = () => {
  const cs = getComputedStyle(document.documentElement);
  const n = (v: string, fb: number) => (Number.isFinite(parseFloat(cs.getPropertyValue(v))) ? parseFloat(cs.getPropertyValue(v)) : fb);
  return n("--shake-dur-a", 80) * 2 + n("--shake-dur-b", 60) * 2;
};

export function EnquiryForm({ kind, locale, labels, consent, services, budgets, whatsapp }: Props) {
  const [state, formAction, pending] = useActionState(kind === "contact" ? submitContact : submitReview, INITIAL);
  const [, startTransition] = useTransition();
  const [clientErrors, setClientErrors] = useState<Errors | null>(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [spin, setSpin] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const id = (f: string) => `${kind}-${f}`;

  const serverErrors = state.status === "invalid" ? state.errors : {};
  const errors: Errors = clientErrors ?? serverErrors;
  const values: Values = "values" in state ? state.values : {};

  // Button-loading recipe (transitions-dev 40): the spinner waits 300 ms, then stays at least 500 ms.
  useEffect(() => {
    if (pending) {
      const t = window.setTimeout(() => setSpin(true), 300);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setSpin(false), spin ? 500 : 0);
    return () => window.clearTimeout(t);
  }, [pending, spin]);

  // After a failed submit: shake the invalid fields once and move focus to the first one.
  useEffect(() => {
    if ((!shakeTick && state.status !== "invalid") || !formRef.current) return;
    const fields = [...formRef.current.querySelectorAll<HTMLElement>(".t-input-wrap.is-error .t-input")];
    const dur = shakeMs();
    for (const el of fields) {
      el.classList.remove("is-shaking");
      void el.offsetWidth;
      el.classList.add("is-shaking");
      window.setTimeout(() => el.classList.remove("is-shaking"), dur + 20);
    }
    formRef.current.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [shakeTick, state]);

  // Move focus to the result message so screen readers and keyboard users land on it.
  useEffect(() => {
    if (state.status !== "idle" && state.status !== "invalid") resultRef.current?.focus();
  }, [state]);

  const readValues = (form: HTMLFormElement): Values => {
    const fd = new FormData(form);
    const v: Values = {};
    for (const [k, val] of fd.entries()) v[k] = String(val).trim();
    return v;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(kind, readValues(form));
    if (Object.keys(found).length) {
      setClientErrors(found);
      setShakeTick((n) => n + 1);
      return;
    }
    setClientErrors(null);
    const fd = new FormData(form);
    startTransition(() => formAction(fd));
  };

  // Re-check a field the visitor is correcting, and clear its error as soon as it is valid.
  const onChange = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (!errors[name]) return;
    const now = validate(kind, readValues(e.currentTarget));
    setClientErrors({ ...errors, [name]: now[name] });
  };

  if (state.status === "sent") {
    return (
      <div className="form-result form-result-ok" ref={resultRef} tabIndex={-1} role="status">
        <span className="form-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M6 12.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <p className="form-result-title">{labels.sentTitle}</p>
        <p>{labels.sentText}</p>
      </div>
    );
  }

  const waText = () => {
    const lines = Object.entries(values)
      .filter(([k, v]) => v && k !== "consent")
      .map(([k, v]) => `${(labels as unknown as Record<string, string>)[k] ?? k}: ${optionLabel(k, v)}`);
    return `${whatsapp}?text=${encodeURIComponent([labels.waGreeting, "", ...lines].join("\n"))}`;
  };
  const optionLabel = (k: string, v: string) =>
    (k === "service" ? services : k === "budget" ? budgets : undefined)?.find((o) => o.id === v)?.label ?? v;

  const errorCount = Object.values(errors).filter(Boolean).length;
  const field = (name: string, label: string, input: ReactNode, opts: { optional?: boolean; wide?: boolean } = {}) => (
    <div className={`field t-input-wrap${errors[name] ? " is-error" : ""}${opts.wide ? " field-wide" : ""}`}>
      <label htmlFor={id(name)} className="field-label">
        {label}
        {opts.optional && <span className="field-optional"> ({labels.optional})</span>}
      </label>
      {input}
      <p className="t-error-msg field-error" id={id(`${name}-err`)}>
        {errors[name] ? labels.errors[errors[name]!] : ""}
      </p>
    </div>
  );
  const aria = (name: string) => ({
    id: id(name),
    name,
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
    className: `t-input field-control${errors[name] ? " is-error" : ""}`,
    defaultValue: values[name] ?? "",
  });

  return (
    <form ref={formRef} className="form" action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate>
      <input type="hidden" name="locale" value={locale} />
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("fax")}>{labels.honeypot}</label>
        <input id={id("fax")} name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        {kind === "review" &&
          field("url", labels.url, <input {...aria("url")} type="text" inputMode="url" autoComplete="url" required />, { wide: true })}
        {field("name", labels.name, <input {...aria("name")} type="text" autoComplete="name" required />)}
        {field("email", labels.email, <input {...aria("email")} type="email" autoComplete="email" required />)}
        {kind === "contact" && (
          <>
            {field("company", labels.company, <input {...aria("company")} type="text" autoComplete="organization" />, { optional: true })}
            {field("website", labels.website, <input {...aria("website")} type="text" inputMode="url" autoComplete="url" />, { optional: true })}
            {field(
              "service",
              labels.service,
              <select {...aria("service")}>
                <option value="">{labels.choose}</option>
                {services?.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>,
              { optional: true },
            )}
            {field(
              "budget",
              labels.budget,
              <select {...aria("budget")}>
                <option value="">{labels.choose}</option>
                {budgets?.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>,
              { optional: true },
            )}
            {field("message", labels.message, <textarea {...aria("message")} rows={6} required />, { wide: true })}
          </>
        )}
        <div className={`field field-wide field-consent t-input-wrap${errors.consent ? " is-error" : ""}`}>
          <div className="consent t-input">
            <input
              id={id("consent")}
              name="consent"
              type="checkbox"
              required
              defaultChecked={values.consent === "on"}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? id("consent-err") : undefined}
            />
            <label htmlFor={id("consent")}>{consent}</label>
          </div>
          <p className="t-error-msg field-error" id={id("consent-err")}>{errors.consent ? labels.errors.consent : ""}</p>
        </div>
      </div>

      <p className="sr-only" role="alert">{errorCount ? labels.errors.summary : ""}</p>

      {(state.status === "fallback" || state.status === "error" || state.status === "rate-limited") && (
        <div className="form-result form-result-warn" ref={resultRef} tabIndex={-1} role="alert">
          {state.status === "fallback" ? (
            <>
              <p className="form-result-title">{labels.fallbackTitle}</p>
              <p>{labels.fallbackText}</p>
            </>
          ) : (
            <p>{state.status === "error" ? labels.errorText : labels.rateLimited}</p>
          )}
          <a href={waText()} className="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
            {labels.fallbackCta}
            <span className="sr-only"> {labels.opensInNewTab}</span>
          </a>
        </div>
      )}

      <button type="submit" className="btn btn-primary t-loading-btn form-submit" data-state={spin ? "loading" : "idle"} aria-busy={pending || undefined} disabled={pending}>
        <span className="t-loading-btn-label">{labels.submit} <span className="btn-arrow" aria-hidden="true">→</span></span>
        <span className="t-loading-btn-icon t-loading-btn-spin" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" /><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
        </span>
        {pending && <span className="sr-only" role="status">{labels.sending}</span>}
      </button>
    </form>
  );
}
