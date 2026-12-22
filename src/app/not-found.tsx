import Link from "next/link";

// Reached only for paths outside a locale that the proxy did not redirect. Send people to English.
export default function RootNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#E6D9BF", color: "#1C1F17", padding: "4rem 1.5rem" }}>
        <h1>Page not found</h1>
        <p><Link href="/en">Go to the DUVEXA homepage</Link></p>
      </body>
    </html>
  );
}
