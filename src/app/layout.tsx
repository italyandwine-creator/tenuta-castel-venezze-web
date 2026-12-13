import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Tenuta Castel Venezze · Agriturismo in villa veneta, Locanda e cottage",
    template: "%s · Tenuta Castel Venezze",
  },
  description:
    "Agriturismo in una villa del Cinquecento a San Martino di Venezze (Rovigo): 12 camere, 3 cottage nel parco con piscina, la Locanda Venezze, matrimoni e corsi di cucina. A un'ora da Venezia.",
  // Anteprima privata: niente motori di ricerca finché il sito non va sul dominio vero.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#2F4134" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
