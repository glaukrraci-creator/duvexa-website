/**
 * Imprint and privacy policy (brief §5J). DRAFTS: the founders must review them; this is not legal advice.
 * Each section has a heading, paragraphs, and optionally a `todo` placeholder for a missing fact
 * (legal name, address, registration number …), listed in docs/CONTENT_TODO.md.
 */
import type { L } from "./projects";

export type LegalSection = { id: string; h: L; p: L[]; todo?: L };

export const imprint: LegalSection[] = [
  {
    id: "operator",
    h: { en: "Operator of this website", de: "Betreiber dieser Website", sq: "Operatori i kësaj uebfaqeje" },
    p: [
      {
        en: "DUVEXA, Yllka Dedinca and Glauk Rraci (co-founders).",
        de: "DUVEXA, Yllka Dedinca und Glauk Rraci (Co-Founder).",
        sq: "DUVEXA, Yllka Dedinca dhe Glauk Rraci (co-founders).",
      },
    ],
    todo: {
      en: "Legal name, legal form, postal address and business registration number",
      de: "Rechtlicher Name, Rechtsform, Postadresse und Handelsregisternummer",
      sq: "Emri ligjor, forma ligjore, adresa postare dhe numri i regjistrimit të biznesit",
    },
  },
  {
    id: "contact",
    h: { en: "Contact", de: "Kontakt", sq: "Kontakti" },
    p: [{ en: "WhatsApp and phone: +383 44 112 011", de: "WhatsApp und Telefon: +383 44 112 011", sq: "WhatsApp dhe telefon: +383 44 112 011" }],
    todo: { en: "E-mail address", de: "E-Mail-Adresse", sq: "Adresa e e-mailit" },
  },
  {
    id: "content",
    h: { en: "Responsible for the content", de: "Verantwortlich für den Inhalt", sq: "Përgjegjës për përmbajtjen" },
    p: [{ en: "Yllka Dedinca and Glauk Rraci.", de: "Yllka Dedinca und Glauk Rraci.", sq: "Yllka Dedinca dhe Glauk Rraci." }],
  },
  {
    id: "projects",
    h: { en: "Projects shown on this website", de: "Projekte auf dieser Website", sq: "Projektet në këtë uebfaqe" },
    p: [
      {
        en: "Concept projects show fictional businesses and are marked as concepts. Brand names and domains inside the concept images are fictional.",
        de: "Konzeptprojekte zeigen fiktive Unternehmen und sind als Konzepte gekennzeichnet. Markennamen und Domains in den Konzeptbildern sind fiktiv.",
        sq: "Projektet koncept tregojnë biznese fiktive dhe janë të shënuara si koncepte. Emrat e markave dhe domenet në imazhet koncept janë fiktive.",
      },
    ],
  },
];

export const privacy: LegalSection[] = [
  {
    id: "controller",
    h: { en: "Who is responsible", de: "Verantwortliche Stelle", sq: "Kush është përgjegjës" },
    p: [
      {
        en: "DUVEXA, Yllka Dedinca and Glauk Rraci, is responsible for the processing of personal data on this website. Contact details are in the imprint.",
        de: "Verantwortlich für die Bearbeitung von Personendaten auf dieser Website ist DUVEXA, Yllka Dedinca und Glauk Rraci. Die Kontaktdaten finden Sie im Impressum.",
        sq: "Përgjegjës për përpunimin e të dhënave personale në këtë uebfaqe është DUVEXA, Yllka Dedinca dhe Glauk Rraci. Të dhënat e kontaktit gjenden te të dhënat ligjore.",
      },
    ],
  },
  {
    id: "forms",
    h: { en: "Contact form and free website review", de: "Kontaktformular und kostenlose Website-Analyse", sq: "Formulari i kontaktit dhe analiza falas e uebfaqes" },
    p: [
      {
        en: "When you send a form, we receive what you enter: name, e-mail address, and depending on the form your company, website address, the service and budget you selected, and your message. We use this only to answer your enquiry or to send you the review you asked for.",
        de: "Wenn Sie ein Formular senden, erhalten wir Ihre Angaben: Name, E-Mail-Adresse und je nach Formular Firma, Website-Adresse, gewählte Leistung und Budget sowie Ihre Nachricht. Wir verwenden sie nur, um Ihre Anfrage zu beantworten oder Ihnen die gewünschte Analyse zu senden.",
        sq: "Kur dërgoni një formular, marrim atë që shkruani: emrin, adresën e e-mailit dhe, sipas formularit, firmën, adresën e uebfaqes, shërbimin dhe buxhetin që zgjodhët, si dhe mesazhin tuaj. I përdorim vetëm për t’iu përgjigjur kërkesës ose për t’ju dërguar analizën që kërkuat.",
      },
      {
        en: "The form is sent through Resend (Resend, Inc., USA), an e-mail delivery service, to our inbox. We keep enquiries as long as needed to handle them and any project that follows.",
        de: "Das Formular wird über Resend (Resend, Inc., USA), einen E-Mail-Versanddienst, an unser Postfach gesendet. Wir bewahren Anfragen so lange auf, wie es für ihre Bearbeitung und ein allfälliges Projekt nötig ist.",
        sq: "Formulari dërgohet në kutinë tonë postare përmes Resend (Resend, Inc., SHBA), një shërbimi për dërgimin e e-mailave. Kërkesat i ruajmë për aq kohë sa duhet për t’i trajtuar ato dhe një projekt të mundshëm që vijon.",
      },
    ],
    todo: { en: "Exact retention period", de: "Genaue Aufbewahrungsdauer", sq: "Afati i saktë i ruajtjes" },
  },
  {
    id: "whatsapp",
    h: { en: "WhatsApp", de: "WhatsApp", sq: "WhatsApp" },
    p: [
      {
        en: "If you write to us on WhatsApp, your message is processed by WhatsApp (Meta Platforms) under its own privacy policy. Use e-mail or the form if you prefer not to.",
        de: "Wenn Sie uns über WhatsApp schreiben, wird Ihre Nachricht von WhatsApp (Meta Platforms) nach dessen eigener Datenschutzerklärung bearbeitet. Nutzen Sie E-Mail oder das Formular, wenn Sie das nicht möchten.",
        sq: "Nëse na shkruani në WhatsApp, mesazhi juaj përpunohet nga WhatsApp (Meta Platforms) sipas politikës së vet të privatësisë. Përdorni e-mailin ose formularin nëse nuk e dëshironi këtë.",
      },
    ],
  },
  {
    id: "hosting",
    h: { en: "Hosting and server logs", de: "Hosting und Server-Logs", sq: "Hostimi dhe regjistrat e serverit" },
    p: [
      {
        en: "This website is hosted by Vercel (Vercel Inc., USA). When you visit it, the server briefly processes technical data such as your IP address and browser type, which is needed to deliver the pages and keep them secure.",
        de: "Diese Website wird von Vercel (Vercel Inc., USA) gehostet. Beim Besuch bearbeitet der Server kurzzeitig technische Daten wie Ihre IP-Adresse und den Browsertyp. Das ist nötig, um die Seiten auszuliefern und sicher zu betreiben.",
        sq: "Kjo uebfaqe hostohet nga Vercel (Vercel Inc., SHBA). Kur e vizitoni, serveri përpunon për pak kohë të dhëna teknike si adresa juaj IP dhe lloji i shfletuesit, gjë që nevojitet për t’i shfaqur faqet dhe për t’i mbajtur të sigurta.",
      },
    ],
  },
  {
    id: "cookies",
    h: { en: "No tracking, no cookies", de: "Kein Tracking, keine Cookies", sq: "Pa ndjekje, pa cookies" },
    p: [
      {
        en: "We do not use analytics, advertising or tracking cookies. Fonts are served from our own server, so no data goes to font providers.",
        de: "Wir verwenden keine Analyse-, Werbe- oder Tracking-Cookies. Schriften werden von unserem eigenen Server geladen, es gehen also keine Daten an Schriftanbieter.",
        sq: "Nuk përdorim analitikë, reklama apo cookies ndjekëse. Shkronjat ngarkohen nga serveri ynë, ndaj asnjë e dhënë nuk shkon te ofruesit e shkronjave.",
      },
    ],
  },
  {
    id: "rights",
    h: { en: "Your rights", de: "Ihre Rechte", sq: "Të drejtat tuaja" },
    p: [
      {
        en: "You can ask us at any time what data we hold about you, and ask us to correct or delete it. You can also complain to a data protection authority. Send requests to the contact in the imprint.",
        de: "Sie können jederzeit Auskunft darüber verlangen, welche Daten wir über Sie haben, und deren Berichtigung oder Löschung verlangen. Sie können sich auch bei einer Datenschutzbehörde beschweren. Anfragen richten Sie an den Kontakt im Impressum.",
        sq: "Mund të na pyesni në çdo kohë se cilat të dhëna kemi për ju, dhe të kërkoni t’i korrigjojmë ose t’i fshijmë. Mund të ankoheni edhe te një autoritet për mbrojtjen e të dhënave. Kërkesat dërgojini te kontakti në të dhënat ligjore.",
      },
    ],
  },
];
