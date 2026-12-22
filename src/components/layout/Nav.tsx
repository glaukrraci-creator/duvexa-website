"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Wordmark";
import { site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

const ITEMS = ["work", "services", "process", "about", "contact"] as const;

export function Nav() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Frosted bar once the page has scrolled.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Menu open: everything outside the header becomes inert (focus trap), Escape closes, scrolling locks.
  useEffect(() => {
    const html = document.documentElement;
    const outside = [document.getElementById("main"), document.querySelector<HTMLElement>("footer.footer")];
    if (open) {
      html.dataset.menu = "open";
      outside.forEach((el) => el?.setAttribute("inert", ""));
      html.style.overflow = "hidden";
      firstLinkRef.current?.focus();
    } else {
      delete html.dataset.menu;
      outside.forEach((el) => el?.removeAttribute("inert"));
      html.style.overflow = "";
    }
    window.dispatchEvent(new CustomEvent("duvexa:menu", { detail: { open } }));
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <header className="nav" data-scrolled={scrolled || undefined}>
      <Link href="/" className="nav-brand" aria-label={t("a11y.home")} onClick={() => setOpen(false)}>
        <Wordmark />
      </Link>

      <nav className="nav-links" aria-label={t("a11y.mainNav")}>
        {ITEMS.map((k) => (
          <Link key={k} href={{ pathname: "/", hash: k }}>
            {t(`nav.${k}`)}
          </Link>
        ))}
      </nav>
      <div className="nav-end">
        <LanguageSwitcher />
        <Link href={{ pathname: "/", hash: "contact" }} className="btn btn-primary btn-sm">{t("nav.cta")}</Link>
      </div>

      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("a11y.closeMenu") : t("a11y.openMenu")}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span />
      </button>

      <div id="mobile-menu" className="menu" data-open={open}>
        <nav aria-label={t("a11y.mainNav")}>
          <ul className="menu-list">
            {ITEMS.map((k, i) => (
              <li key={k} className="t-line" style={{ "--i": i } as React.CSSProperties}>
                <Link ref={i === 0 ? firstLinkRef : undefined} href={{ pathname: "/", hash: k }} onClick={() => close(false)}>
                  {t(`nav.${k}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot t-line" style={{ "--i": ITEMS.length } as React.CSSProperties}>
          <Link href={{ pathname: "/", hash: "contact" }} className="btn btn-primary" onClick={() => close(false)}>
            {t("nav.cta")}
          </Link>
          <div className="menu-contact">
            <a href={site.whatsapp} className="link-underline" target="_blank" rel="noopener noreferrer">
              WhatsApp · {site.phone} <span className="sr-only">{t("a11y.opensInNewTab")}</span>
            </a>
            <LanguageSwitcher onNavigate={() => close(false)} />
          </div>
        </div>
      </div>
    </header>
  );
}
