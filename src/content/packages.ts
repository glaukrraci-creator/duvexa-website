/**
 * Packages and starting prices (brief §5C). Edit prices here; they show in CHF and EUR in every language.
 * `null` = not confirmed yet: the site shows a clearly marked placeholder (see docs/CONTENT_TODO.md).
 * Prices and scopes confirmed by the founders on 2026-12-24.
 */
import type { L } from "./projects";

export type Package = {
  id: "starter" | "business" | "custom";
  name: L;
  forWhom: L;
  /** Starting price, or "request" for "On request". */
  price: { chf: number | null; eur: number | null } | "request";
  includes: L[];
};

export const packages: Package[] = [
  {
    id: "starter",
    name: { en: "Starter", de: "Starter", sq: "Starter" },
    forWhom: {
      en: "A clear, professional website for a small business.",
      de: "Eine klare, professionelle Website für ein kleines Unternehmen.",
      sq: "Një uebfaqe e qartë dhe profesionale për një biznes të vogël.",
    },
    price: { chf: 1790, eur: 1890 },
    includes: [
      { en: "Up to 5 pages", de: "Bis zu 5 Seiten", sq: "Deri në 5 faqe" },
      { en: "Designed for phones first", de: "Zuerst für das Handy gestaltet", sq: "E dizajnuar fillimisht për telefon" },
      { en: "Contact form", de: "Kontaktformular", sq: "Formular kontakti" },
      { en: "Basic on-page SEO", de: "On-Page-SEO-Grundlagen", sq: "SEO bazë në faqe" },
      { en: "Google Business Profile setup", de: "Einrichtung des Google-Unternehmensprofils", sq: "Konfigurimi i profilit në Google Business" },
      { en: "2 revision rounds", de: "2 Korrekturrunden", sq: "2 raunde rishikimi" },
    ],
  },
  {
    id: "business",
    name: { en: "Business", de: "Business", sq: "Business" },
    forWhom: {
      en: "For businesses that want more enquiries and bookings.",
      de: "Für Unternehmen, die mehr Anfragen und Buchungen wollen.",
      sq: "Për bizneset që duan më shumë kërkesa dhe rezervime.",
    },
    price: { chf: 2990, eur: 3190 },
    includes: [
      { en: "Up to 10 pages", de: "Bis zu 10 Seiten", sq: "Deri në 10 faqe" },
      { en: "2 languages", de: "2 Sprachen", sq: "2 gjuhë" },
      { en: "Booking or enquiry flow", de: "Buchungs- oder Anfrageablauf", sq: "Rrjedhë rezervimi ose kërkese" },
      { en: "Local SEO", de: "Lokales SEO", sq: "SEO lokale" },
      { en: "Visitor analytics", de: "Besucherstatistik", sq: "Statistika e vizitorëve" },
      { en: "3 revision rounds", de: "3 Korrekturrunden", sq: "3 raunde rishikimi" },
    ],
  },
  {
    id: "custom",
    name: { en: "Custom", de: "Individuell", sq: "Me porosi" },
    forWhom: {
      en: "Larger or special projects: shops, portals and web apps.",
      de: "Grössere oder besondere Projekte: Shops, Portale und Web-Apps.",
      sq: "Projekte më të mëdha ose të veçanta: dyqane, portale dhe aplikacione web.",
    },
    price: "request",
    includes: [
      { en: "Scope defined together", de: "Umfang gemeinsam definiert", sq: "Fusha e punës e përcaktuar bashkë" },
      { en: "E-commerce, portals or web apps", de: "E-Commerce, Portale oder Web-Apps", sq: "E-commerce, portale ose aplikacione web" },
      { en: "Written scope and fixed quote", de: "Schriftlicher Umfang und Fixpreis-Offerte", sq: "Fushë pune me shkrim dhe ofertë me çmim fiks" },
    ],
  },
];

/** Optional monthly care plan, shown under the packages. */
export const carePlan: { name: L; includes: L; price: { chf: number; eur: number } } = {
  name: { en: "Care plan", de: "Betreuungsplan", sq: "Plani i mirëmbajtjes" },
  includes: {
    en: "Hosting, updates and small changes.",
    de: "Hosting, Updates und kleine Änderungen.",
    sq: "Hostim, përditësime dhe ndryshime të vogla.",
  },
  price: { chf: 49, eur: 49 },
};

/** What every package includes. [TODO: CONTENT_TODO] confirm (handover, support after launch). Revision rounds are now per package. */
export const everyPackageIncludes: L[] | null = null;
