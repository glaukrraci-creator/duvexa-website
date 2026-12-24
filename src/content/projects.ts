/**
 * Every project shown on the site (brief §5D). This file is the single source:
 * to replace a concept with a real client project, edit its entry here and add its images
 * under public/work/<slug>/. Texts are written per language: { en, de, sq }.
 *
 * Honesty rules: `type` drives the visible label ("Concept project" / "Live demo" / "Client project")
 * in every language. Never add results, numbers or quotes that did not happen.
 */
import type { Locale } from "@/i18n/routing";

export type L = Record<Locale, string>;
export type ProjectType = "concept" | "demo" | "client";

/** A real screenshot (public/…). Width and height are the file's pixel size. */
export type Shot = { src: string; width: number; height: number; alt: L };

/**
 * A static mock-up of a fictional website, drawn in DOM/CSS (no image files).
 * Themes use only the DUVEXA palette: paper (light, serif), night (espresso, sans), workshop (sand, bold sans).
 */
export type Mockup = {
  theme: "paper" | "night" | "workshop";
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
  /** Shown as a highlighted note on the detail page (used for honest context). */
  note?: L;
  problem: L;
  approach: L;
  features: L[];
  technologies: string[];
  liveUrl: L | null;
  shots?: { desktop: Shot[]; mobile: Shot[] };
  mockup?: Mockup;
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
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
