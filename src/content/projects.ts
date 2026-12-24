/**
 * Every project shown on the site (brief §5D). This file is the single source:
 * to replace a concept with a real client project, edit its entry here and add its images
 * under public/work/<slug>/. Texts are written per language: { en, de, sq }.
 *
 * Honesty rules: `type` drives the visible label ("Concept project" / "Live demo" / "Client project" / "Own product")
 * in every language. Never add results, numbers or quotes that did not happen.
 */
import type { Locale } from "@/i18n/routing";

export type L = Record<Locale, string>;
/** product = software we designed and built ourselves and offer as a product (not client work, no live link). */
export type ProjectType = "concept" | "demo" | "client" | "product";

/** A real screenshot (public/…). Width and height are the file's pixel size. */
export type Shot = { src: string; width: number; height: number; alt: L };

/**
 * A static mock-up of a fictional website, drawn in DOM/CSS (no image files).
 * Themes use only the DUVEXA palette: paper (light, serif), night (espresso, sans), workshop (sand, bold sans),
 * shop (matcha, rounded sans).
 */
export type Mockup = {
  theme: "paper" | "night" | "workshop" | "shop";
  domain: string;
  brand: string;
  nav: [L, L, L, L];
  cta: L;
  kicker: L;
  heading: L;
  text: L;
  primary: L;
  secondary: L;
  widget: { title: L; rows: { label: L; value: L }[]; button: L };
  cards: [L, L, L];
  mobileBar: L;
};

export type Project = {
  slug: string;
  title: string;
  type: ProjectType;
  industry: L;
  location: L;
  summary: L;
  /**
   * A concept we really built as a working prototype (not public, shown under a fictional brand).
   * Its page says "Features" / "Technologies" instead of "What the concept shows" / "How we would build it".
   */
  built?: boolean;
  /** Shown as a highlighted note on the detail page (used for honest context). */
  note?: L;
  problem: L;
  approach: L;
  features: L[];
  technologies: string[];
  liveUrl: L | null;
  shots?: { desktop: Shot[]; mobile: Shot[] };
  mockup?: Mockup;
  /** Prices, for a product we sell ourselves. `amount: null` = on request. */
  pricing?: { currency: "CHF"; tiers: { label: L; amount: number | null; unit: L }[]; notes: L[] };
};

const CONCEPT_STACK = ["Next.js", "TypeScript", "Tailwind CSS"];

export const projects: Project[] = [
  {
    slug: "octadent",
    title: "OctaDent",
    type: "demo",
    industry: { en: "Dental laboratory", de: "Dentallabor", sq: "Laborator dentar" },
    location: { en: "Prishtina, Kosovo", de: "Prishtina, Kosovo", sq: "Prishtinë, Kosovë" },
    summary: {
      en: "A demo website we designed and built for a digital dental laboratory: three languages, an interactive 3D crown and a scroll-driven walk through a case.",
      de: "Eine Demo-Website, die wir für ein digitales Dentallabor gestaltet und entwickelt haben: drei Sprachen, eine interaktive 3D-Krone und ein Fallablauf, der sich beim Scrollen aufbaut.",
      sq: "Një uebfaqe demo që e kemi dizajnuar dhe ndërtuar për një laborator dentar digjital: tri gjuhë, një kurorë 3D interaktive dhe rrjedha e një rasti që shpaloset ndërsa lëvizni faqen.",
    },
    note: {
      en: "OctaDent is a demo we built on our own initiative. It was not commissioned, and the laboratory’s official website is not our work.",
      de: "OctaDent ist eine Demo, die wir aus eigener Initiative gebaut haben. Sie war kein Auftrag, und die offizielle Website des Labors stammt nicht von uns.",
      sq: "OctaDent është një demo që e ndërtuam me iniciativën tonë. Nuk ishte porosi, dhe uebfaqja zyrtare e laboratorit nuk është punë jona.",
    },
    problem: {
      en: "A dental laboratory sells to dentists, not to patients. Practices want to see precision, materials and a reliable process before they send their first case, and they want to start without a long sales conversation.",
      de: "Ein Dentallabor verkauft an Zahnarztpraxen, nicht an Patienten. Praxen wollen Präzision, Materialien und einen verlässlichen Ablauf sehen, bevor sie den ersten Fall schicken, und ohne langes Verkaufsgespräch starten können.",
      sq: "Një laborator dentar u shet klinikave dentare, jo pacientëve. Klinikat duan të shohin saktësinë, materialet dhe një proces të besueshëm para se të dërgojnë rastin e parë, dhe duan të fillojnë pa një bisedë të gjatë shitjeje.",
    },
    approach: {
      en: "We put the lab’s digital workflow at the centre. The hero shows an interactive 3D crown that moves between CAD design and finished restoration. A scroll-driven page follows one case through six stages, and every restoration type has its own page. All content is in Albanian, English and German.",
      de: "Wir haben den digitalen Ablauf des Labors ins Zentrum gestellt. Im Hero zeigt eine interaktive 3D-Krone den Weg vom CAD-Design zur fertigen Restauration. Eine Seite begleitet beim Scrollen einen Fall durch sechs Stationen, und jede Art von Restauration hat eine eigene Seite. Alle Inhalte gibt es auf Albanisch, Englisch und Deutsch.",
      sq: "E vumë rrjedhën digjitale të laboratorit në qendër. Në hyrje, një kurorë 3D interaktive kalon nga dizajni CAD te restaurimi i përfunduar. Një faqe e ndjek një rast nëpër gjashtë faza ndërsa lëvizni poshtë, dhe çdo lloj restaurimi ka faqen e vet. E gjithë përmbajtja është në shqip, anglisht dhe gjermanisht.",
    },
    features: [
      {
        en: "Interactive 3D crown in the hero (drag to rotate), with a slider from CAD design to restoration",
        de: "Interaktive 3D-Krone im Hero (zum Drehen ziehen), mit einem Regler vom CAD-Design zur Restauration",
        sq: "Kurorë 3D interaktive në hyrje (tërhiqeni për ta rrotulluar), me rrëshqitës nga dizajni CAD te restaurimi",
      },
      {
        en: "Scroll-driven case workflow in six stages",
        de: "Fallablauf in sechs Stationen, gesteuert durch Scrollen",
        sq: "Rrjedha e një rasti në gjashtë faza, e drejtuar nga lëvizja e faqes",
      },
      {
        en: "Eight service pages, one per restoration type",
        de: "Acht Leistungsseiten, eine pro Restaurationsart",
        sq: "Tetë faqe shërbimesh, një për çdo lloj restaurimi",
      },
      {
        en: "Gallery in four categories, plus technology, about and partnership pages",
        de: "Galerie in vier Kategorien, dazu Seiten zu Technologie, Labor und Partnerschaft",
        sq: "Galeri në katër kategori, si dhe faqe për teknologjinë, laboratorin dhe partneritetin",
      },
      {
        en: "Albanian, English and German, with hreflang for search engines",
        de: "Albanisch, Englisch und Deutsch, mit hreflang für Suchmaschinen",
        sq: "Shqip, anglisht dhe gjermanisht, me hreflang për motorët e kërkimit",
      },
      {
        en: "Direct contact by WhatsApp, phone and e-mail",
        de: "Direkter Kontakt per WhatsApp, Telefon und E-Mail",
        sq: "Kontakt i drejtpërdrejtë me WhatsApp, telefon dhe e-mail",
      },
    ],
    // Verified from what the live demo loads (React/Next.js, Three.js WebGL renderer, Tailwind classes).
    technologies: ["Next.js", "React", "Three.js (WebGL)", "Tailwind CSS"],
    liveUrl: {
      en: "https://octadent-demo.vercel.app/en",
      de: "https://octadent-demo.vercel.app/de",
      sq: "https://octadent-demo.vercel.app/sq",
    },
    shots: {
      desktop: [
        {
          src: "/work/octadent/home-desk.webp",
          width: 1600,
          height: 1000,
          alt: {
            en: "OctaDent home page on a desktop screen: the headline “Precision is not a feature. It is our standard.” next to a 3D dental crown.",
            de: "OctaDent-Startseite auf einem Desktop-Bildschirm: der Titel „Precision is not a feature. It is our standard.“ neben einer 3D-Zahnkrone.",
            sq: "Faqja kryesore e OctaDent në ekran desktopi: titulli “Precision is not a feature. It is our standard.” pranë një kurore dentare 3D.",
          },
        },
        {
          src: "/work/octadent/workflow-desk.webp",
          width: 1600,
          height: 1000,
          alt: {
            en: "OctaDent workflow page: “From your data to the finished restoration”, with the first of six stages, case submission.",
            de: "OctaDent-Ablaufseite: „From your data to the finished restoration“, mit der ersten von sechs Stationen, der Fallübermittlung.",
            sq: "Faqja e rrjedhës së OctaDent: “From your data to the finished restoration”, me fazën e parë nga gjashtë, dërgimin e rastit.",
          },
        },
      ],
      mobile: [
        {
          src: "/work/octadent/home-mob.webp",
          width: 780,
          height: 1688,
          alt: {
            en: "OctaDent home page on a phone, with the 3D crown above the headline.",
            de: "OctaDent-Startseite auf dem Handy, mit der 3D-Krone über dem Titel.",
            sq: "Faqja kryesore e OctaDent në telefon, me kurorën 3D mbi titull.",
          },
        },
      ],
    },
  },
  {
    // Our own product (repo: github.com/glaukrraci-creator/hr-app). Screenshots show demo data only.
    slug: "hr-portal",
    title: "HR Portal",
    type: "product",
    industry: { en: "HR software for small businesses", de: "HR-Software für kleine Unternehmen", sq: "Softuer HR për biznese të vogla" },
    location: { en: "Web app, German interface", de: "Web-App, Oberfläche auf Deutsch", sq: "Aplikacion web, ndërfaqe në gjermanisht" },
    summary: {
      en: "Our own web app for running a small team: staff, tasks, time tracking, leave, payslips and documents in one portal.",
      de: "Unsere eigene Web-App für die Führung eines kleinen Teams: Mitarbeitende, Aufgaben, Zeiterfassung, Urlaub, Lohnabrechnungen und Dokumente in einem Portal.",
      sq: "Aplikacioni ynë web për menaxhimin e një ekipi të vogël: punonjësit, detyrat, orari, pushimet, pagat dhe dokumentet në një portal.",
    },
    note: {
      en: "Our own product: we designed and built it ourselves. It is not client work. The screenshots show demo data; the people and companies in them are fictional.",
      de: "Unser eigenes Produkt: Wir haben es selbst gestaltet und gebaut. Es ist kein Kundenprojekt. Die Screenshots zeigen Demodaten; Personen und Firmen darin sind fiktiv.",
      sq: "Produkti ynë: e kemi dizajnuar dhe ndërtuar vetë. Nuk është projekt për klient. Screenshot-et tregojnë të dhëna demo; personat dhe firmat në to janë fiktive.",
    },
    problem: {
      en: "Many small businesses run their team with spreadsheets, paper and chat messages: who is working today, who is on leave, which tasks are open and where last month's payslip is.",
      de: "Viele kleine Unternehmen führen ihr Team mit Tabellen, Papier und Chatnachrichten: Wer arbeitet heute, wer hat Urlaub, welche Aufgaben sind offen, und wo ist die Lohnabrechnung vom letzten Monat?",
      sq: "Shumë biznese të vogla e menaxhojnë ekipin me tabela, letra dhe mesazhe: kush punon sot, kush është me pushim, cilat detyra janë të hapura dhe ku është paga e muajit të kaluar.",
    },
    approach: {
      en: "One portal with two views. The office sees who is clocked in, what is waiting for approval and which tasks are overdue, and approves leave right from the overview. Employees clock in, accept and finish their tasks, and find their payslips and documents.",
      de: "Ein Portal mit zwei Ansichten. Das Büro sieht, wer eingestempelt ist, was auf Freigabe wartet und welche Aufgaben überfällig sind, und genehmigt Urlaub direkt in der Übersicht. Mitarbeitende stempeln ein, übernehmen und erledigen ihre Aufgaben und finden ihre Abrechnungen und Dokumente.",
      sq: "Një portal me dy pamje. Zyra sheh kush është në punë, çfarë pret miratim dhe cilat detyra janë vonuar, dhe i miraton pushimet direkt nga pasqyra. Punonjësit regjistrojnë hyrjen, pranojnë e përfundojnë detyrat, dhe gjejnë pagat e dokumentet e tyre.",
    },
    features: [
      { en: "Two portals: one for the office, one for employees", de: "Zwei Portale: eines für das Büro, eines für die Mitarbeitenden", sq: "Dy portale: një për zyrën, një për punonjësit" },
      { en: "Employees, departments, clients, projects and tasks; tasks are accepted, started and completed", de: "Mitarbeitende, Abteilungen, Kunden, Projekte und Aufgaben; Aufgaben werden angenommen, gestartet und abgeschlossen", sq: "Punonjës, departamente, klientë, projekte dhe detyra; detyrat pranohen, fillohen dhe përfundohen" },
      { en: "Time tracking with clock-in and clock-out, and attendance", de: "Zeiterfassung mit Ein- und Ausstempeln, und Anwesenheit", sq: "Regjistrim i orarit me hyrje e dalje, dhe prezenca" },
      { en: "Leave requests, approved in one click from the overview", de: "Urlaubsanträge, mit einem Klick in der Übersicht genehmigt", sq: "Kërkesa për pushim, të miratuara me një klikim nga pasqyra" },
      { en: "Payslips with PDF export, and reports", de: "Lohnabrechnungen mit PDF-Export, und Berichte", sq: "Pagat me eksport në PDF, dhe raporte" },
      { en: "Notifications, search, documents and announcements; works on phones too", de: "Benachrichtigungen, Suche, Dokumente und Ankündigungen; funktioniert auch auf dem Handy", sq: "Njoftime, kërkim, dokumente dhe njoftime të përgjithshme; punon edhe në telefon" },
    ],
    technologies: ["Next.js", "TypeScript", "SQLite", "Tailwind CSS", "Recharts", "jsPDF"],
    liveUrl: null,
    shots: {
      desktop: [
        { src: "/work/hr-portal/dashboard.webp", width: 1440, height: 900, alt: { en: "HR Portal office overview: who is clocked in, open tasks and leave requests waiting for approval", de: "HR Portal, Übersicht für das Büro: wer eingestempelt ist, offene Aufgaben und Urlaubsanträge zur Freigabe", sq: "Pasqyra e zyrës në HR Portal: kush është në punë, detyrat e hapura dhe kërkesat për pushim që presin miratim" } },
        { src: "/work/hr-portal/worker.webp", width: 1440, height: 900, alt: { en: "HR Portal employee view: clock in, own tasks and the latest payslip", de: "HR Portal, Ansicht für Mitarbeitende: einstempeln, eigene Aufgaben und letzte Abrechnung", sq: "Pamja e punonjësit në HR Portal: regjistrimi i hyrjes, detyrat e veta dhe paga e fundit" } },
        { src: "/work/hr-portal/tasks.webp", width: 1440, height: 900, alt: { en: "HR Portal task board with pending, accepted, in-progress and completed tasks", de: "HR Portal, Aufgabenboard mit ausstehenden, angenommenen, laufenden und erledigten Aufgaben", sq: "Tabela e detyrave në HR Portal: në pritje, të pranuara, në punë dhe të përfunduara" } },
      ],
      mobile: [
        { src: "/work/hr-portal/worker-mob.webp", width: 780, height: 1688, alt: { en: "HR Portal on a phone: an employee clocks in and accepts tasks", de: "HR Portal auf dem Handy: Mitarbeitende stempeln ein und übernehmen Aufgaben", sq: "HR Portal në telefon: punonjësi regjistron hyrjen dhe pranon detyra" } },
      ],
    },
    // Same prices as the app's own landing page (hr-app lib/site.ts), confirmed by the founders on 2026-12-24.
    pricing: {
      currency: "CHF",
      tiers: [
        { label: { en: "Up to 10 employees", de: "Bis 10 Mitarbeitende", sq: "Deri në 10 punonjës" }, amount: 3900, unit: { en: "one-time", de: "einmalig", sq: "një herë" } },
        { label: { en: "Up to 30 employees", de: "Bis 30 Mitarbeitende", sq: "Deri në 30 punonjës" }, amount: 5900, unit: { en: "one-time", de: "einmalig", sq: "një herë" } },
        { label: { en: "31 employees or more", de: "Ab 31 Mitarbeitenden", sq: "31 punonjës e më shumë" }, amount: null, unit: { en: "on request", de: "auf Anfrage", sq: "sipas kërkesës" } },
        { label: { en: "Operation and support (optional)", de: "Betrieb und Support (optional)", sq: "Mirëmbajtja dhe mbështetja (opsionale)" }, amount: 69, unit: { en: "per month", de: "pro Monat", sq: "në muaj" } },
      ],
      notes: [
        { en: "Included in the one-time price: setup with your company name and logo, accounts for the office and employees, onboarding with a video guide, and 30 days of support after the start.", de: "Im Einmalpreis enthalten: Einrichtung mit Ihrem Firmennamen und Logo, Zugänge für Büro und Mitarbeitende, Einschulung per Video-Anleitung und 30 Tage Support nach dem Start.", sq: "Të përfshira në çmimin një herë: konfigurimi me emrin dhe logon e firmës suaj, qasjet për zyrën dhe punonjësit, trajnimi me video-udhëzues dhe 30 ditë mbështetje pas fillimit." },
        { en: "Operation and support covers hosting, regular backups, bug fixes and updates, and can be cancelled at the end of any month.", de: "Betrieb und Support umfassen Hosting, regelmässige Datensicherung, Fehlerbehebung und Updates und sind jederzeit auf Ende eines Monats kündbar.", sq: "Mirëmbajtja dhe mbështetja përfshijnë hostimin, kopjet rezervë të rregullta, rregullimin e gabimeve dhe përditësimet, dhe mund të anulohen në fund të çdo muaji." },
        { en: "The features are the same for every team size. All prices are net, in CHF.", de: "Der Funktionsumfang ist bei jeder Teamgrösse derselbe. Alle Preise netto in CHF.", sq: "Funksionet janë të njëjta për çdo madhësi ekipi. Të gjitha çmimet janë neto, në CHF." },
      ],
    },
  },
  {
    slug: "zahnpraxis-weidblick",
    title: "Zahnpraxis Weidblick",
    type: "concept",
    industry: { en: "Dental practice", de: "Zahnarztpraxis", sq: "Klinikë dentare" },
    location: { en: "Switzerland (fictional)", de: "Schweiz (fiktiv)", sq: "Zvicër (fiktive)" },
    summary: {
      en: "A concept for a Swiss dental practice where new patients can see treatments and request an appointment within seconds, on any phone.",
      de: "Ein Konzept für eine Schweizer Zahnarztpraxis, bei der neue Patientinnen und Patienten Behandlungen sehen und in Sekunden einen Termin anfragen können, auf jedem Handy.",
      sq: "Një koncept për një klinikë dentare në Zvicër, ku pacientët e rinj i shohin trajtimet dhe kërkojnë termin brenda pak sekondash, nga çdo telefon.",
    },
    problem: {
      en: "A typical situation: appointments are booked by phone only, the reception is busy, and the website is hard to read on a phone. New patients leave before they find out whether the practice takes them, and how.",
      de: "Eine typische Situation: Termine gibt es nur per Telefon, der Empfang ist ausgelastet, und die Website ist auf dem Handy schwer lesbar. Neue Patienten springen ab, bevor sie erfahren, ob und wie die Praxis sie aufnimmt.",
      sq: "Një situatë tipike: terminet caktohen vetëm me telefon, recepsioni është i zënë dhe uebfaqja lexohet vështirë në telefon. Pacientët e rinj largohen para se të kuptojnë nëse klinika i pranon dhe si.",
    },
    approach: {
      en: "An appointment request card sits right in the first view. Treatments are explained in plain words, the team is introduced with the languages they speak, and a call button stays within reach on phones.",
      de: "Eine Karte für Terminanfragen steht direkt im ersten Bildschirm. Behandlungen werden in einfachen Worten erklärt, das Team stellt sich mit seinen Sprachen vor, und auf dem Handy bleibt ein Anruf-Button immer in Reichweite.",
      sq: "Karta për kërkesë termini qëndron që në pamjen e parë. Trajtimet shpjegohen me fjalë të thjeshta, ekipi prezantohet me gjuhët që flet, dhe në telefon butoni për thirrje mbetet gjithmonë afër.",
    },
    features: [
      {
        en: "Appointment request card in the first view (treatment, day, time)",
        de: "Karte für Terminanfragen im ersten Bildschirm (Behandlung, Tag, Zeit)",
        sq: "Kartë për kërkesë termini në pamjen e parë (trajtimi, dita, ora)",
      },
      {
        en: "Treatment overview in plain language",
        de: "Übersicht der Behandlungen in verständlicher Sprache",
        sq: "Pasqyrë e trajtimeve në gjuhë të thjeshtë",
      },
      {
        en: "Call button that stays visible on phones",
        de: "Anruf-Button, der auf dem Handy sichtbar bleibt",
        sq: "Buton thirrjeje që mbetet i dukshëm në telefon",
      },
      {
        en: "Calm colours and serif headlines for a reassuring tone",
        de: "Ruhige Farben und Serifen-Titel für einen vertrauensvollen Ton",
        sq: "Ngjyra të qeta dhe tituj me serif për një ton që qetëson",
      },
    ],
    technologies: CONCEPT_STACK,
    liveUrl: null,
    mockup: {
      theme: "paper",
      domain: "zahnpraxis-weidblick.ch",
      brand: "Zahnpraxis Weidblick",
      nav: [
        { en: "Treatments", de: "Behandlungen", sq: "Trajtimet" },
        { en: "Team", de: "Team", sq: "Ekipi" },
        { en: "Patients", de: "Patienten", sq: "Pacientët" },
        { en: "Contact", de: "Kontakt", sq: "Kontakti" },
      ],
      cta: { en: "Book online", de: "Online buchen", sq: "Rezervo online" },
      kicker: { en: "Family dentistry", de: "Familienzahnmedizin", sq: "Stomatologji familjare" },
      heading: { en: "Good teeth, without the waiting.", de: "Gute Zähne, ohne Wartezeit.", sq: "Dhëmbë të shëndetshëm, pa pritje." },
      text: {
        en: "Appointments this week, clear explanations and a team that speaks your language.",
        de: "Termine noch diese Woche, klare Erklärungen und ein Team, das Ihre Sprache spricht.",
        sq: "Termine këtë javë, shpjegime të qarta dhe një ekip që flet gjuhën tuaj.",
      },
      primary: { en: "Request appointment", de: "Termin anfragen", sq: "Kërkoni termin" },
      secondary: { en: "Call us", de: "Anrufen", sq: "Telefononi" },
      widget: {
        title: { en: "Request an appointment", de: "Termin anfragen", sq: "Kërkoni termin" },
        rows: [
          { label: { en: "Treatment", de: "Behandlung", sq: "Trajtimi" }, value: { en: "Check-up", de: "Kontrolle", sq: "Kontroll" } },
          { label: { en: "Day", de: "Tag", sq: "Dita" }, value: { en: "Thursday", de: "Donnerstag", sq: "E enjte" } },
          { label: { en: "Time", de: "Zeit", sq: "Ora" }, value: { en: "09:30", de: "09.30", sq: "09:30" } },
        ],
        button: { en: "Send request", de: "Anfrage senden", sq: "Dërgo kërkesën" },
      },
      cards: [
        { en: "Check-ups & hygiene", de: "Kontrolle & Dentalhygiene", sq: "Kontroll dhe higjienë" },
        { en: "Implants", de: "Implantate", sq: "Implante" },
        { en: "Children", de: "Kinderzahnmedizin", sq: "Fëmijët" },
      ],
      mobileBar: { en: "Call the practice", de: "Praxis anrufen", sq: "Telefononi klinikën" },
    },
  },
  {
    slug: "flussberg-haustechnik",
    title: "Flussberg Haustechnik",
    type: "concept",
    industry: { en: "Plumbing & heating", de: "Sanitär & Heizung", sq: "Hidraulikë dhe ngrohje" },
    location: { en: "Switzerland (fictional)", de: "Schweiz (fiktiv)", sq: "Zvicër (fiktive)" },
    summary: {
      en: "A concept for a plumbing and heating company with two clear paths: help right now for emergencies, and a short quote request for planned work.",
      de: "Ein Konzept für einen Sanitär- und Heizungsbetrieb mit zwei klaren Wegen: sofortige Hilfe im Notfall und eine kurze Offertanfrage für geplante Arbeiten.",
      sq: "Një koncept për një firmë hidraulike dhe ngrohjeje me dy rrugë të qarta: ndihmë menjëherë në raste urgjente dhe një kërkesë e shkurtër për ofertë për punët e planifikuara.",
    },
    problem: {
      en: "A typical situation: emergencies and planned jobs arrive through the same phone line. Someone with a burst pipe needs the number instantly; someone planning a new heating system wants to describe the job and get a quote without waiting for a call back.",
      de: "Eine typische Situation: Notfälle und geplante Aufträge kommen über dieselbe Telefonnummer. Wer einen Rohrbruch hat, braucht die Nummer sofort; wer eine neue Heizung plant, möchte den Auftrag beschreiben und eine Offerte erhalten, ohne auf einen Rückruf zu warten.",
      sq: "Një situatë tipike: urgjencat dhe punët e planifikuara vijnë nga i njëjti numër telefoni. Kush ka një tub të shpërthyer ka nevojë për numrin menjëherë; kush planifikon një ngrohje të re do ta përshkruajë punën dhe të marrë ofertë pa pritur që ta thërrasin.",
    },
    approach: {
      en: "The first view splits into two paths. On phones, an emergency bar with the phone number stays on screen. Planned work goes through a short quote form: type of job, postcode and preferred timing. Service areas are listed so visitors know at once whether the company comes to them.",
      de: "Der erste Bildschirm teilt sich in zwei Wege. Auf dem Handy bleibt eine Notfall-Leiste mit der Telefonnummer sichtbar. Geplante Arbeiten laufen über ein kurzes Offertformular: Art des Auftrags, Postleitzahl und Wunschtermin. Die Einsatzgebiete sind aufgelistet, damit Besucher sofort sehen, ob der Betrieb zu ihnen kommt.",
      sq: "Pamja e parë ndahet në dy rrugë. Në telefon, një shirit urgjence me numrin e telefonit mbetet gjithmonë në ekran. Punët e planifikuara kalojnë përmes një formulari të shkurtër oferte: lloji i punës, kodi postar dhe koha e dëshiruar. Zonat e shërbimit janë të listuara, që vizitorët ta dinë menjëherë nëse firma vjen te ta.",
    },
    features: [
      {
        en: "Emergency bar with the phone number, always visible on phones",
        de: "Notfall-Leiste mit Telefonnummer, auf dem Handy immer sichtbar",
        sq: "Shirit urgjence me numrin e telefonit, gjithmonë i dukshëm në telefon",
      },
      {
        en: "Short quote form: job type, postcode, timing",
        de: "Kurzes Offertformular: Auftragsart, PLZ, Zeitpunkt",
        sq: "Formular i shkurtër oferte: lloji i punës, kodi postar, koha",
      },
      {
        en: "Service areas listed on the first page",
        de: "Einsatzgebiete direkt auf der Startseite",
        sq: "Zonat e shërbimit që në faqen e parë",
      },
      {
        en: "Dark, high-contrast design that is easy to read on the go",
        de: "Dunkles Design mit starkem Kontrast, unterwegs gut lesbar",
        sq: "Dizajn i errët me kontrast të fortë, i lexueshëm kudo",
      },
    ],
    technologies: CONCEPT_STACK,
    liveUrl: null,
    mockup: {
      theme: "night",
      domain: "flussberg-haustechnik.ch",
      brand: "Flussberg",
      nav: [
        { en: "Heating", de: "Heizung", sq: "Ngrohja" },
        { en: "Bathrooms", de: "Bäder", sq: "Banjot" },
        { en: "Service area", de: "Einsatzgebiet", sq: "Zonat" },
        { en: "Contact", de: "Kontakt", sq: "Kontakti" },
      ],
      cta: { en: "Emergency", de: "Notfall", sq: "Urgjenca" },
      kicker: { en: "Plumbing & heating", de: "Sanitär & Heizung", sq: "Hidraulikë dhe ngrohje" },
      heading: { en: "Warm water, working heat. Today.", de: "Warmes Wasser, warme Räume. Noch heute.", sq: "Ujë i ngrohtë, shtëpi e ngrohtë. Sot." },
      text: {
        en: "Emergency help in the region, and fixed quotes for new heating systems and bathrooms.",
        de: "Notfallhilfe in der Region und feste Offerten für neue Heizungen und Bäder.",
        sq: "Ndihmë urgjente në rajon dhe oferta fikse për ngrohje dhe banjo të reja.",
      },
      primary: { en: "Request a quote", de: "Offerte anfragen", sq: "Kërkoni ofertë" },
      secondary: { en: "Emergency call", de: "Notfall anrufen", sq: "Thirrje urgjente" },
      widget: {
        title: { en: "Request a quote", de: "Offerte anfragen", sq: "Kërkoni ofertë" },
        rows: [
          { label: { en: "Job", de: "Auftrag", sq: "Puna" }, value: { en: "New heating", de: "Neue Heizung", sq: "Ngrohje e re" } },
          { label: { en: "Postcode", de: "PLZ", sq: "Kodi postar" }, value: { en: "8400", de: "8400", sq: "8400" } },
          { label: { en: "When", de: "Wann", sq: "Kur" }, value: { en: "Next month", de: "Nächsten Monat", sq: "Muajin tjetër" } },
        ],
        button: { en: "Get a quote", de: "Offerte erhalten", sq: "Merrni ofertën" },
      },
      cards: [
        { en: "Heating", de: "Heizung", sq: "Ngrohje" },
        { en: "Bathrooms", de: "Badsanierung", sq: "Banjo" },
        { en: "Leaks & repairs", de: "Lecks & Reparaturen", sq: "Rrjedhje dhe riparime" },
      ],
      mobileBar: { en: "Emergency? Call now", de: "Notfall? Jetzt anrufen", sq: "Urgjencë? Telefononi tani" },
    },
  },
  {
    slug: "garage-talgrund",
    title: "Garage Talgrund",
    type: "concept",
    industry: { en: "Car garage", de: "Autogarage", sq: "Servis automjetesh" },
    location: { en: "Switzerland (fictional)", de: "Schweiz (fiktiv)", sq: "Zvicër (fiktive)" },
    summary: {
      en: "A concept for an independent car garage: book a service online, see what each service includes, and find opening hours at a glance.",
      de: "Ein Konzept für eine unabhängige Autogarage: Service online buchen, sehen, was jeder Service umfasst, und die Öffnungszeiten auf einen Blick finden.",
      sq: "Një koncept për një servis të pavarur automjetesh: rezervoni servisin online, shihni çfarë përfshin çdo shërbim dhe gjeni orarin me një shikim.",
    },
    problem: {
      en: "A typical situation: customers call during working hours to ask about prices and free slots while the mechanics are under a car. Opening hours and services are hidden in a PDF or missing on mobile.",
      de: "Eine typische Situation: Kundinnen und Kunden rufen während der Arbeitszeit an, um nach Preisen und freien Terminen zu fragen, während die Mechaniker unter einem Auto liegen. Öffnungszeiten und Leistungen stecken in einem PDF oder fehlen auf dem Handy.",
      sq: "Një situatë tipike: klientët telefonojnë gjatë orarit të punës për të pyetur për çmime dhe termine të lira, ndërsa mekanikët janë nën makinë. Orari dhe shërbimet janë të fshehura në një PDF ose mungojnë në telefon.",
    },
    approach: {
      en: "A service booking form with vehicle, service and preferred time sits next to the headline. Each service is described with what it includes. Opening hours and the address stay at the top, and bold, workshop-style type makes everything quick to scan.",
      de: "Ein Buchungsformular mit Fahrzeug, Service und Wunschzeit steht neben dem Titel. Jeder Service wird mit seinem Umfang beschrieben. Öffnungszeiten und Adresse bleiben oben, und die kräftige Schrift im Werkstatt-Stil lässt sich schnell erfassen.",
      sq: "Formulari i rezervimit me automjetin, shërbimin dhe kohën e dëshiruar qëndron pranë titullit. Çdo shërbim përshkruhet me atë që përfshin. Orari dhe adresa mbeten lart, dhe shkronjat e forta, në stilin e punëtorisë, lexohen shpejt.",
    },
    features: [
      {
        en: "Service booking in the first view: vehicle, service, time",
        de: "Servicebuchung im ersten Bildschirm: Fahrzeug, Service, Zeit",
        sq: "Rezervim servisi në pamjen e parë: automjeti, shërbimi, ora",
      },
      {
        en: "Service list with what each service includes",
        de: "Leistungsliste mit dem Umfang jedes Services",
        sq: "Lista e shërbimeve me atë që përfshin secili",
      },
      {
        en: "Opening hours and address always at the top",
        de: "Öffnungszeiten und Adresse immer oben",
        sq: "Orari dhe adresa gjithmonë lart",
      },
      {
        en: "Bold sans-serif type that is quick to scan",
        de: "Kräftige serifenlose Schrift, schnell erfassbar",
        sq: "Shkronja të forta pa serif, që lexohen shpejt",
      },
    ],
    technologies: CONCEPT_STACK,
    liveUrl: null,
    mockup: {
      theme: "workshop",
      domain: "garage-talgrund.ch",
      brand: "Garage Talgrund",
      nav: [
        { en: "Services", de: "Leistungen", sq: "Shërbimet" },
        { en: "Tyres", de: "Reifen", sq: "Gomat" },
        { en: "Opening hours", de: "Öffnungszeiten", sq: "Orari" },
        { en: "Contact", de: "Kontakt", sq: "Kontakti" },
      ],
      cta: { en: "Book a service", de: "Service buchen", sq: "Rezervo servisin" },
      kicker: { en: "Mon–Fri 7:30–18:00", de: "Mo–Fr 7.30–18.00", sq: "Hën–Pre 7:30–18:00" },
      heading: { en: "Your car, back on the road this week.", de: "Ihr Auto, diese Woche wieder unterwegs.", sq: "Makina juaj, sërish në rrugë këtë javë." },
      text: {
        en: "Service, tyres and inspection preparation for all brands. Book online in one minute.",
        de: "Service, Reifen und MFK-Vorbereitung für alle Marken. Online buchen in einer Minute.",
        sq: "Servis, goma dhe përgatitje për kontrollin teknik për të gjitha markat. Rezervoni online për një minutë.",
      },
      primary: { en: "Book a service", de: "Service buchen", sq: "Rezervoni servisin" },
      secondary: { en: "Opening hours", de: "Öffnungszeiten", sq: "Orari" },
      widget: {
        title: { en: "Book a service", de: "Service buchen", sq: "Rezervoni servisin" },
        rows: [
          { label: { en: "Vehicle", de: "Fahrzeug", sq: "Automjeti" }, value: { en: "VW Golf, 2019", de: "VW Golf, 2019", sq: "VW Golf, 2019" } },
          { label: { en: "Service", de: "Service", sq: "Shërbimi" }, value: { en: "Annual service", de: "Jahresservice", sq: "Servisi vjetor" } },
          { label: { en: "Time", de: "Zeit", sq: "Ora" }, value: { en: "Thu, 07:30", de: "Do, 7.30", sq: "E enjte, 07:30" } },
        ],
        button: { en: "Book", de: "Buchen", sq: "Rezervo" },
      },
      cards: [
        { en: "Annual service", de: "Jahresservice", sq: "Servisi vjetor" },
        { en: "Tyre change", de: "Reifenwechsel", sq: "Ndërrimi i gomave" },
        { en: "Inspection prep", de: "MFK-Vorbereitung", sq: "Përgatitje për kontroll" },
      ],
      mobileBar: { en: "Call the garage", de: "Garage anrufen", sq: "Telefononi servisin" },
    },
  },
  {
    // Built by us as a working prototype. Shown ONLY under a fictional brand with drawn visuals:
    // nothing of the business it was prepared for (name, logo, photos, products, contacts) may appear here.
    slug: "volthalde",
    title: "Volthalde",
    type: "concept",
    built: true,
    industry: { en: "Online shop for e-bikes and e-scooters", de: "Onlineshop für E-Bikes und E-Scooter", sq: "Dyqan online për biçikleta dhe trotineta elektrike" },
    location: { en: "Switzerland (fictional)", de: "Schweiz (fiktiv)", sq: "Zvicër (fiktive)" },
    summary: {
      en: "A working online shop we built as an example: browse the catalogue, check availability and order on WhatsApp with the product already filled in.",
      de: "Ein funktionierender Onlineshop, den wir als Beispiel gebaut haben: Katalog durchsuchen, Verfügbarkeit prüfen und per WhatsApp bestellen, das Produkt ist schon ausgefüllt.",
      sq: "Një dyqan online funksional që e ndërtuam si shembull: shfletoni katalogun, shihni disponueshmërinë dhe porositni në WhatsApp me produktin të plotësuar paraprakisht.",
    },
    note: {
      en: "This is a concept project. We built it as a working prototype; it is shown here under a fictional brand, and the products and prices in the images are fictional. There is no client and there are no results to report.",
      de: "Dies ist ein Konzeptprojekt. Wir haben es als funktionierenden Prototyp gebaut; hier wird es unter einer fiktiven Marke gezeigt, und Produkte und Preise auf den Bildern sind fiktiv. Es gibt keine Kundschaft und keine Ergebnisse zu berichten.",
      sq: "Ky është një projekt koncept. E ndërtuam si prototip funksional; këtu shfaqet me një markë fiktive, dhe produktet e çmimet në imazhe janë fiktive. Nuk ka klient dhe nuk ka rezultate për të raportuar.",
    },
    problem: {
      en: "A typical situation: a shop sells mostly through social media. Customers ask the same questions in messages (price, is it in stock, how do I order), and products disappear in the feed after a few days.",
      de: "Eine typische Situation: Ein Geschäft verkauft vor allem über Social Media. Kundinnen und Kunden stellen in Nachrichten immer dieselben Fragen (Preis, an Lager?, wie bestellen?), und Produkte verschwinden nach wenigen Tagen im Feed.",
      sq: "Një situatë tipike: një dyqan shet kryesisht përmes rrjeteve sociale. Klientët bëjnë të njëjtat pyetje në mesazhe (çmimi, a është në stok, si porositet), dhe produktet humbin në feed pas pak ditësh.",
    },
    approach: {
      en: "A real catalogue with categories, search and sorting, where every product has its own page, price and availability. Ordering stays where customers already are: one tap opens WhatsApp with the product, price and link written in. Phones get a quick-action bar to call or write.",
      de: "Ein echter Katalog mit Kategorien, Suche und Sortierung, in dem jedes Produkt eine eigene Seite mit Preis und Verfügbarkeit hat. Bestellt wird dort, wo die Kundschaft schon ist: Ein Tippen öffnet WhatsApp mit Produkt, Preis und Link im Text. Auf dem Handy gibt es eine Leiste, um direkt anzurufen oder zu schreiben.",
      sq: "Një katalog i vërtetë me kategori, kërkim dhe renditje, ku çdo produkt ka faqen e vet, çmimin dhe disponueshmërinë. Porosia mbetet aty ku klientët janë tashmë: një prekje hap WhatsApp-in me produktin, çmimin dhe linkun të shkruar. Në telefon ka një shirit për të telefonuar ose shkruar menjëherë.",
    },
    features: [
      {
        en: "Catalogue with categories, search and sorting; a filtered view can be shared as a link",
        de: "Katalog mit Kategorien, Suche und Sortierung; eine gefilterte Ansicht lässt sich als Link teilen",
        sq: "Katalog me kategori, kërkim dhe renditje; një pamje e filtruar mund të ndahet si link",
      },
      {
        en: "Product pages with a photo gallery and availability: in stock, pre-order, out of stock",
        de: "Produktseiten mit Bildergalerie und Verfügbarkeit: an Lager, vorbestellbar, ausverkauft",
        sq: "Faqe produkti me galeri fotosh dhe disponueshmëri: në stok, porosi paraprake, e shitur",
      },
      {
        en: "Order on WhatsApp with product, price and link already in the message",
        de: "Bestellung per WhatsApp, Produkt, Preis und Link stehen schon in der Nachricht",
        sq: "Porosi në WhatsApp me produktin, çmimin dhe linkun tashmë në mesazh",
      },
      {
        en: "Offers with a countdown to the end of the offer",
        de: "Angebote mit Countdown bis zum Ende der Aktion",
        sq: "Oferta me numërim mbrapsht deri në fund të ofertës",
      },
      {
        en: "Interactive 3D hero, with a light static version for older phones and data-saver mode",
        de: "Interaktiver 3D-Einstieg, mit einer leichten statischen Version für ältere Handys und den Datensparmodus",
        sq: "Hyrje interaktive 3D, me një version të lehtë statik për telefona më të vjetër dhe për kursimin e të dhënave",
      },
      {
        en: "Quick-action bar on phones: call or write on WhatsApp",
        de: "Schnellleiste auf dem Handy: anrufen oder per WhatsApp schreiben",
        sq: "Shirit veprimesh të shpejta në telefon: telefononi ose shkruani në WhatsApp",
      },
    ],
    technologies: ["React", "Vite", "Three.js (React Three Fiber)", "Framer Motion", "Lenis"],
    liveUrl: null,
    mockup: {
      theme: "shop",
      domain: "volthalde.ch",
      brand: "Volthalde",
      nav: [
        { en: "Shop", de: "Shop", sq: "Dyqani" },
        { en: "Offers", de: "Angebote", sq: "Ofertat" },
        { en: "Service", de: "Service", sq: "Servisi" },
        { en: "Contact", de: "Kontakt", sq: "Kontakti" },
      ],
      cta: { en: "Order on WhatsApp", de: "Per WhatsApp bestellen", sq: "Porosit në WhatsApp" },
      kicker: { en: "E-bikes · E-scooters · Accessories", de: "E-Bikes · E-Scooter · Zubehör", sq: "Biçikleta · Trotineta · Aksesorë" },
      heading: { en: "Ride electric. Order in one message.", de: "Elektrisch unterwegs. Bestellt mit einer Nachricht.", sq: "Lëvizni me energji elektrike. Porositni me një mesazh." },
      text: {
        en: "Browse the catalogue, check what is in stock and send your order on WhatsApp.",
        de: "Katalog durchsuchen, Verfügbarkeit prüfen und per WhatsApp bestellen.",
        sq: "Shfletoni katalogun, shihni çfarë ka në stok dhe dërgoni porosinë në WhatsApp.",
      },
      primary: { en: "Browse the shop", de: "Zum Shop", sq: "Shfletoni dyqanin" },
      secondary: { en: "Offers", de: "Angebote", sq: "Ofertat" },
      widget: {
        title: { en: "City e-bike C2", de: "City-E-Bike C2", sq: "Biçikleta elektrike C2" },
        rows: [
          { label: { en: "Price", de: "Preis", sq: "Çmimi" }, value: { en: "CHF 1,290", de: "CHF 1290", sq: "1290 CHF" } },
          { label: { en: "Availability", de: "Verfügbarkeit", sq: "Disponueshmëria" }, value: { en: "In stock", de: "An Lager", sq: "Në stok" } },
          { label: { en: "Range", de: "Reichweite", sq: "Autonomia" }, value: { en: "up to 60 km", de: "bis 60 km", sq: "deri në 60 km" } },
        ],
        button: { en: "Order on WhatsApp", de: "Per WhatsApp bestellen", sq: "Porosit në WhatsApp" },
      },
      cards: [
        { en: "E-bikes", de: "E-Bikes", sq: "Biçikleta elektrike" },
        { en: "E-scooters", de: "E-Scooter", sq: "Trotineta elektrike" },
        { en: "Accessories", de: "Zubehör", sq: "Aksesorë" },
      ],
      mobileBar: { en: "Order on WhatsApp", de: "Per WhatsApp bestellen", sq: "Porosit në WhatsApp" },
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
