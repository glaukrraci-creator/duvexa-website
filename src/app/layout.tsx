import type { ReactNode } from "react";
import "@/styles/globals.css";

// The <html> element is rendered by app/[locale]/layout.tsx so that `lang` is always correct.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
