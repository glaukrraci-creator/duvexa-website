/**
 * FAQ (brief §5G). Answers must match packages.ts and the process section.
 * `todo`: the answer still needs a fact from the founders. The page shows a marked placeholder
 * after the answer, and the question is left out of the FAQ structured data until it is answered.
 */
import type { L } from "./projects";

export type Faq = { id: string; q: L; a: L; todo?: L };

export const faqs: Faq[] = [
  {
    id: "cost",
    q: { en: "How much does a website cost?", de: "Was kostet eine Website?", sq: "Sa kushton një uebfaqe?" },
    a: {
      en: "Starter starts at CHF 1'790 / EUR 1'890, Business at CHF 2'990 / EUR 3'190, and larger projects are priced on request. After a short call we confirm a fixed price in writing, so there are no surprises.",
      de: "Starter beginnt bei CHF 1'790 / EUR 1'890, Business bei CHF 2'990 / EUR 3'190, grössere Projekte auf Anfrage. Nach einem kurzen Gespräch bestätigen wir einen Fixpreis schriftlich, ohne Überraschungen.",
      sq: "Starter fillon nga CHF 1'790 / EUR 1'890, Business nga CHF 2'990 / EUR 3'190, ndërsa projektet më të mëdha sipas kërkesës. Pas një bisede të shkurtër ju konfirmojmë me shkrim një çmim fiks, pa surpriza.",
    },
  },
  {
    id: "duration",
    q: { en: "How long does it take?", de: "Wie lange dauert es?", sq: "Sa zgjat?" },
    a: {
      en: "It depends on the size of the website and on how quickly texts and photos are ready. You get a schedule with the fixed-price quote.",
      de: "Das hängt von der Grösse der Website ab und davon, wie schnell Texte und Fotos bereit sind. Den Zeitplan erhalten Sie mit der Fixpreis-Offerte.",
      sq: "Varet nga madhësia e uebfaqes dhe nga sa shpejt janë gati tekstet dhe fotot. Planin kohor e merrni bashkë me ofertën me çmim fiks.",
    },
    todo: { en: "Typical duration to follow", de: "Typische Dauer folgt", sq: "Kohëzgjatja tipike do të shtohet" },
  },
  {
    id: "abroad",
    q: { en: "Do you work with businesses in other countries?", de: "Arbeiten Sie mit Unternehmen in anderen Ländern?", sq: "A punoni me biznese në vende të tjera?" },
    a: {
      en: "Yes. We work fully remotely, by video call, phone and e-mail, so it does not matter where your business is. Prices are shown in CHF and EUR.",
      de: "Ja. Wir arbeiten vollständig remote, per Videocall, Telefon und E-Mail. Wo Ihr Unternehmen ist, spielt also keine Rolle. Die Preise sind in CHF und EUR angegeben.",
      sq: "Po. Punojmë plotësisht në distancë, me video-thirrje, telefon dhe e-mail, ndaj nuk ka rëndësi ku ndodhet biznesi juaj. Çmimet janë në CHF dhe EUR.",
    },
  },
  {
    id: "need",
    q: { en: "What do you need from me?", de: "Was brauchen Sie von mir?", sq: "Çfarë ju duhet nga unë?" },
    a: {
      en: "A short call about your business, your services and prices, existing texts or photos if you have them, your feedback on the designs, and access to your domain before launch. We tell you at every step what we need next.",
      de: "Ein kurzes Gespräch über Ihr Unternehmen, Ihre Leistungen und Preise, vorhandene Texte oder Fotos, Ihr Feedback zu den Designs und vor dem Launch den Zugang zu Ihrer Domain. Bei jedem Schritt sagen wir Ihnen, was wir als Nächstes brauchen.",
      sq: "Një bisedë të shkurtër për biznesin tuaj, shërbimet dhe çmimet, tekstet ose fotot ekzistuese nëse i keni, mendimin tuaj për dizajnet dhe, para lansimit, qasje në domenin tuaj. Në çdo hap ju tregojmë çfarë na duhet më tej.",
    },
  },
  {
    id: "languages",
    q: { en: "Can my website be in several languages?", de: "Kann meine Website mehrsprachig sein?", sq: "A mund të jetë uebfaqja ime në disa gjuhë?" },
    a: {
      en: "Yes. Business includes two languages, and more are possible in a custom project.",
      de: "Ja. Business enthält zwei Sprachen, weitere sind in einem individuellen Projekt möglich.",
      sq: "Po. Business përfshin dy gjuhë, dhe më shumë janë të mundshme në një projekt me porosi.",
    },
    todo: { en: "Languages we speak with clients to follow", de: "Sprachen, in denen wir mit Ihnen sprechen, folgen", sq: "Gjuhët në të cilat flasim me klientët do të shtohen" },
  },
  {
    id: "ownership",
    q: { en: "Who owns the website and the domain afterwards?", de: "Wem gehören Website und Domain danach?", sq: "Kujt i përkasin uebfaqja dhe domeni më pas?" },
    a: { en: "", de: "", sq: "" },
    todo: { en: "Answer to follow", de: "Antwort folgt", sq: "Përgjigjja do të shtohet" },
  },
  {
    id: "care",
    q: { en: "Do you look after the website after launch?", de: "Betreuen Sie die Website nach dem Launch?", sq: "A kujdeseni për uebfaqen pas lansimit?" },
    a: {
      en: "If you want. The optional care plan covers hosting, updates and small changes, from CHF 49 / EUR 49 per month.",
      de: "Wenn Sie möchten. Der optionale Betreuungsplan umfasst Hosting, Updates und kleine Änderungen, ab CHF 49 / EUR 49 pro Monat.",
      sq: "Nëse dëshironi. Plani opsional i mirëmbajtjes përfshin hostimin, përditësimet dhe ndryshimet e vogla, nga CHF 49 / EUR 49 në muaj.",
    },
  },
  {
    id: "payment",
    q: { en: "How does payment work?", de: "Wie funktioniert die Zahlung?", sq: "Si funksionon pagesa?" },
    a: { en: "", de: "", sq: "" },
    todo: { en: "Payment terms to follow", de: "Zahlungsbedingungen folgen", sq: "Kushtet e pagesës do të shtohen" },
  },
];
