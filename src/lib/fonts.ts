import { Instrument_Serif, Inter } from "next/font/google";

// Self-hosted at build time by next/font (no request to Google at runtime). Both SIL OFL 1.1.
export const inter = Inter({
  subsets: ["latin"], // Latin-1 already covers ë ç ä ö ü; latin-ext would add 3 font preloads for nothing.
  variable: "--font-inter",
  display: "swap",
});

export const instrument = Instrument_Serif({
  subsets: ["latin"], // Latin-1 already covers ë ç ä ö ü; latin-ext would add 3 font preloads for nothing.
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
