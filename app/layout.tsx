import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Nunito, Bricolage_Grotesque } from "next/font/google";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { SpriteDefs } from "@/components/sprites/SpriteDefs";
import { LangProvider } from "@/lib/lang-context";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

// Police d'affichage — grotesque à caractère (titres v2 uniquement).
// Chargée en variable pour son axe `opsz` (12–96) : les glyphes s'adaptent
// à la taille du titre (font-optical-sizing vaut `auto` par défaut).
// Bricolage plafonne à 800 — ne jamais lui demander font-black (900),
// le navigateur synthétiserait un faux-gras qui colle les lettres.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wisp.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "Wisp — Transforme ton arrêt du tabac en boss fight",
  description:
    "Wisp gamifie ton sevrage tabagique : chaque envie de fumer devient un boss que tu vaincs par de vraies actions — respirer, boire de l'eau, tenir bon.",
  keywords: [
    "arrêt tabac",
    "sevrage tabagique",
    "application arrêter de fumer",
    "arrêter de vapoter",
    "gamification",
    "Wisp",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Wisp",
    title: "Wisp — Transforme ton arrêt du tabac en boss fight",
    description:
      "Chaque envie de fumer est un combat que tu peux gagner. Deviens le héros de ton arrêt avec Wisp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wisp — Transforme ton arrêt du tabac en boss fight",
    description:
      "Chaque envie de fumer est un combat que tu peux gagner. Deviens le héros de ton arrêt.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Wisp",
  operatingSystem: "iOS, Android",
  applicationCategory: "HealthApplication",
  description:
    "App mobile de sevrage tabagique gamifiée : chaque envie de fumer devient un boss fight que tu peux gagner.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  url: siteUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${nunito.variable} ${bricolage.variable} antialiased`}>
      <body>
        <LangProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <SpriteDefs />
          <GrainOverlay />
          {children}
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
