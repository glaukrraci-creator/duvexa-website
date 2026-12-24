import type { Locale } from "@/i18n/routing";
import type { Mockup } from "@/content/projects";

/**
 * A fictional client website drawn in DOM/CSS: sharp at any size and light to load.
 * Sized in em from the container width (see .ms in sections.css), so one component scales from card to hero.
 * Decorative: the wrapper that uses it provides a text alternative.
 */
export function DesktopMock({ m, locale }: { m: Mockup; locale: Locale }) {
  return (
    <div className="ms ms-d" data-theme={m.theme} aria-hidden="true">
      <div className="ms-nav">
        <span className="ms-logo"><b />{m.brand}</span>
        <span className="ms-links">{m.nav.map((n, i) => <span key={i}>{n[locale]}</span>)}</span>
        <span className="ms-btn">{m.cta[locale]}</span>
      </div>
      <div className="ms-hero">
        <p className="ms-kicker">{m.kicker[locale]}</p>
        <p className="ms-h">{m.heading[locale]}</p>
        <p className="ms-t">{m.text[locale]}</p>
        <div className="ms-actions">
          <span className="ms-btn">{m.primary[locale]}</span>
          <span className="ms-ghost">{m.secondary[locale]}</span>
        </div>
      </div>
      <div className="ms-visual"><i /><i /></div>
      <Widget m={m} locale={locale} />
      <div className="ms-cards">
        {m.cards.map((c, i) => (
          <div className="ms-card" key={i}><i /><b>{c[locale]}</b><span /><span /></div>
        ))}
      </div>
    </div>
  );
}

export function MobileMock({ m, locale }: { m: Mockup; locale: Locale }) {
  return (
    <div className="ms ms-m" data-theme={m.theme} aria-hidden="true">
      <div className="ms-nav">
        <span className="ms-logo"><b />{m.brand}</span>
        <span className="ms-burger"><i /><i /></span>
      </div>
      <div className="ms-hero">
        <p className="ms-kicker">{m.kicker[locale]}</p>
        <p className="ms-h">{m.heading[locale]}</p>
        <p className="ms-t">{m.text[locale]}</p>
        <span className="ms-btn">{m.primary[locale]}</span>
      </div>
      <Widget m={m} locale={locale} />
      <div className="ms-bar"><span className="ms-btn">{m.mobileBar[locale]}</span></div>
    </div>
  );
}

function Widget({ m, locale }: { m: Mockup; locale: Locale }) {
  return (
    <div className="ms-widget">
      <p className="ms-w-title">{m.widget.title[locale]}</p>
      {m.widget.rows.map((r, i) => (
        <div className="ms-row" key={i}><span>{r.label[locale]}</span><b>{r.value[locale]}</b></div>
      ))}
      <span className="ms-btn ms-btn-block">{m.widget.button[locale]}</span>
    </div>
  );
}
