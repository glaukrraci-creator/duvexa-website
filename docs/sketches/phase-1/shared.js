// Phase 1 sketch helper. Reads "#s=3&l=de" and renders that static step. Not production code.
const params = new URLSearchParams(location.hash.slice(1));
const STEP = Number(params.get("s") || 1);
const LANG = params.get("l") || "en";
document.body.classList.add("s" + STEP);
document.documentElement.lang = LANG;

const COPY = {
  en: {
    nav: ["Work", "Services", "Process", "About", "Contact"], cta: "Start a project", review: "Free website review", skip: "Skip to work",
    h1: "Websites that bring your business new enquiries.",
    sub: "We design and build fast, mobile-friendly websites for dental practices, trades, garages and other service businesses. Fixed price, and you work directly with the two founders.",
    3: ["Designed to feel like you.", "Colours, type and images chosen for your business, not a template."],
    6: ["Live. And working for you.", "Fast on every screen and ready for the next enquiry."],
    toast: ["New enquiry", "Appointment request · just now"],
  },
  de: {
    nav: ["Arbeiten", "Leistungen", "Ablauf", "Über uns", "Kontakt"], cta: "Projekt starten", review: "Kostenlose Website-Analyse", skip: "Zu den Arbeiten",
    h1: "Websites, die Ihrem Unternehmen neue Anfragen bringen.",
    sub: "Wir gestalten und entwickeln schnelle, mobilfreundliche Websites für Zahnarztpraxen, Handwerksbetriebe, Garagen und andere Dienstleister. Zum Fixpreis, und Sie arbeiten direkt mit den beiden Gründern.",
    3: ["Gestaltet, damit es zu Ihnen passt.", "Farben, Schrift und Bilder für Ihr Unternehmen, keine Vorlage."],
    6: ["Live. Und es arbeitet für Sie.", "Schnell auf jedem Bildschirm und bereit für die nächste Anfrage."],
    toast: ["Neue Anfrage", "Terminwunsch · gerade eben"],
  },
};
const T = COPY[LANG];

function navHTML() {
  return `<a class="wordmark" href="#">${window.WORDMARK || "DUVEXA"}</a>
  <nav class="nav-links">${T.nav.map((n) => `<a href="#">${n}</a>`).join("")}</nav>
  <span class="nav-lang">${LANG.toUpperCase()}</span>
  <a class="btn btn-primary btn-sm" href="#">${T.cta}</a>
  <span class="nav-burger" aria-hidden="true"></span>`;
}

function stepsHTML(n) {
  return `<div class="steps">0${n} / 06 <span class="bar">${[1,2,3,4,5,6].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span></div>`;
}

function copyHTML(tag = "h1") {
  if (STEP === 1) {
    return `${stepsHTML(1)}<${tag} class="h">${T.h1}</${tag}><p class="sub">${T.sub}</p>
      <div class="ctas"><a class="btn btn-primary" href="#">${T.cta} <span aria-hidden="true">→</span></a><a class="btn btn-secondary" href="#">${T.review}</a></div>
      <a class="skip" href="#">${T.skip} ↓</a>`;
  }
  return `${stepsHTML(STEP)}<h2 class="h">${T[STEP][0]}</h2><p class="sub">${T[STEP][1]}</p>`;
}

// The website being built. `parts` decides which layers show; `wire` lists layers still in wireframe.
function miniSite({ step = STEP, wire = [] } = {}) {
  if (step === 1) return `<div class="ms"><span class="caret blink"></span></div>`;
  const w = (k) => (wire.includes(k) ? " w" : "");
  const book = step >= 4 ? `<div class="m-book"><h4>Book an appointment</h4>
      <div class="m-days"><span>Mon</span><span class="on">Tue</span><span>Wed</span></div>
      <div class="m-field">10:00</div><div class="m-field">Your e-mail</div><div class="m-send">Send request</div></div>` : "";
  return `<div class="ms ${wire.length ? "wire" : ""}">
    <div class="m-nav"><div class="m-logo"><b></b>Praxis Muster</div>
      <div class="m-links${w("nav")}"><span>Treatments</span><span>Team</span><span>Prices</span><span>Contact</span></div>
      <div class="m-btn${w("nav")}">Book online</div></div>
    <div class="m-hero"><div class="m-kicker${w("hero")}">Dental practice · Zürich</div>
      <div class="m-h${w("hero")}">Calm, modern dental care.</div>
      <div class="m-p${w("hero")}">Same-week appointments, clear prices and a team that explains every step.</div>
      <div class="m-ctas"><span class="m-btn${w("hero")}">Book online</span><span class="m-ghost${w("hero")}">Call us</span></div></div>
    <div class="m-img${w("img")}"></div>
    <div class="m-cards">${["Check-ups", "Hygiene", "Implants"].map((t) => `<div class="m-card${w("cards")}"><i></i><b>${t}</b><s></s><s></s></div>`).join("")}</div>
    ${book}</div>`;
}

function phoneSite() {
  return `<div class="pm"><div class="p-top"><div class="m-logo"><b></b>Praxis Muster</div><span class="p-burger"></span></div>
    <div class="p-h">Calm, modern dental care.</div><div class="p-p">Same-week appointments and clear prices.</div>
    <span class="p-btn">Book online</span><div class="p-img"></div></div>`;
}

function toastHTML() {
  return `<div class="dot">✓</div><div><b>${T.toast[0]}</b><span>${T.toast[1]}</span></div>`;
}

document.querySelectorAll("[data-nav]").forEach((el) => (el.innerHTML = navHTML()));
document.querySelectorAll("[data-copy]").forEach((el) => (el.innerHTML = copyHTML()));
document.querySelectorAll("[data-toast]").forEach((el) => (el.innerHTML = toastHTML()));
document.querySelectorAll("[data-phone]").forEach((el) => (el.innerHTML = `<div class="ps"><span class="notch"></span>${phoneSite()}</div>`));
