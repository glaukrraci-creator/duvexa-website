/**
 * All studio contact data lives here, in one place (brief §8).
 * `null` means "not supplied yet": the UI hides that item, and it is listed in docs/CONTENT_TODO.md.
 */
export const site = {
  name: "DUVEXA",
  founders: ["Yllka Dedinca", "Glauk Rraci"] as const,
  base: "Kosovo (remote)",
  // [TODO: CONTENT_TODO] e-mail on the DUVEXA domain
  email: null as string | null,
  phone: "+383 44 112 011",
  whatsapp: "https://wa.me/38344112011",
  // [TODO: CONTENT_TODO] Cal.com / Calendly link (optional)
  bookingUrl: null as string | null,
  // [TODO: CONTENT_TODO] production domain; used for canonical URLs, sitemap, OG
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
