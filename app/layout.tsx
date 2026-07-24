import type { Metadata } from "next";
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
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ashhero.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: "AshHero — Transforme ton arrêt du tabac en boss fight",
  description:
    "AshHero gamifie ton sevrage tabagique : chaque envie de fumer devient un boss que tu vaincs par de vraies actions — respirer, boire de l'eau, tenir bon.",
  keywords: [
    "arrêt tabac",
    "sevrage tabagique",
    "application arrêter de fumer",
    "arrêter de vapoter",
    "gamification",
    "AshHero",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "AshHero",
    title: "AshHero — Transforme ton arrêt du tabac en boss fight",
    description:
      "Chaque envie de fumer est un combat que tu peux gagner. Deviens le héros de ton arrêt avec AshHero.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AshHero — Transforme ton arrêt du tabac en boss fight",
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
  name: "AshHero",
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
      </body>
    </html>
  );
}
