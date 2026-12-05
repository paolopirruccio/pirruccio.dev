import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import "./globals.css";
import "./hero.css";
import "./contacts.css";
import "./portfolio.css";
import "./footer-glow.css";
import "./squircle-fixes.css";
import "./switch-transition.css";
import "./agency.css";
import "./liquid-glass.css";
import "./dark-mode.css";
import "./gallery.css";
import "./case-study.css";
import "./spacing.css";
import { PageSplash } from "@/components/PageSplash";
import { TouchIconMotion } from "@/components/TouchIconMotion";

export const metadata: Metadata = {
  title: "Paolo Pirruccio · UX Designer",
  description: "Portfolio di Paolo Pirruccio, UX designer. Magistrale in Informatica Umanistica all’Università di Pisa.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeede9" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // React deduplica i preload: un solo <link> per font (prima uscivano doppi).
  preload("/fonts/inter-latin-400-600.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/inter-latin-300.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang="it"><body><PageSplash/><TouchIconMotion/>{children}{process.env.NODE_ENV === "production" && <Script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"2ab35730e3314c2687c22fb5f629a86a"}' strategy="lazyOnload" />}</body></html>;
}
