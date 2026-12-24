/**
 * Packages and starting prices (brief §5C). Edit prices here; they show in CHF and EUR in every language.
 * `null` = not confirmed yet: the site shows a clearly marked placeholder (see docs/CONTENT_TODO.md).
 * Scopes below are DRAFTS taken from the brief's examples, waiting for confirmation.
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
    // [TODO: CONTENT_TODO] starting price
    price: { chf: null, eur: null },
    includes: [
      { en: "Up to 5 pages", de: "Bis zu 5 Seiten", sq: "Deri në 5 faqe" },
      { en: "Designed for phones first", de: "Zuerst für das Handy gestaltet", sq: "E dizajnuar fillimisht për telefon" },
      { en: "Contact form", de: "Kontaktformular", sq: "Formular kontakti" },
      { en: "Basic SEO setup", de: "SEO-Grundeinrichtung", sq: "Konfigurim bazë SEO" },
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
    // [TODO: CONTENT_TODO] starting price
    price: { chf: null, eur: null },
    includes: [
      { en: "Up to 10 pages", de: "Bis zu 10 Seiten", sq: "Deri në 10 faqe" },
      { en: "Several languages", de: "Mehrere Sprachen", sq: "Disa gjuhë" },
      { en: "Booking or enquiry flow", de: "Buchungs- oder Anfrageablauf", sq: "Rrjedhë rezervimi ose kërkese" },
      { en: "Local SEO", de: "Lokales SEO", sq: "SEO lokale" },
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

/** What every package includes. [TODO: CONTENT_TODO] confirm (brief example: revisions, handover, 30 days of support). */
export const everyPackageIncludes: L[] | null = null;
