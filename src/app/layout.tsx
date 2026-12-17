import type { Metadata } from "next";
import { Sora, Inter, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { DigifindAssistant } from "@/components/assistant/digifind-assistant";

/* Typographies du prompt master : Sora (titres), Inter (corps),
   IBM Plex Sans (interfaces et données). */
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const plex = IBM_Plex_Sans({ variable: "--font-plex", subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://digifind-rouge.vercel.app"),
  title: {
    default: "DigiFind — Transformation numérique en Guinée",
    template: "%s | DigiFind",
  },
  description:
    "DigiFind, cabinet de conseil et d'intégration en Guinée, accompagne les entreprises et organisations dans leur transformation numérique : conseil, automatisation, logiciels métier et intelligence artificielle. La technologie au service de votre métier.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "DigiFind",
    title: "DigiFind — Transformation numérique en Guinée",
    description:
      "Conseil, automatisation, logiciels métier et IA pour les organisations en Guinée et en Afrique de l'Ouest. La technologie au service de votre métier.",
    url: "https://digifind-rouge.vercel.app",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DigiFind",
  slogan: "La technologie au service de votre métier.",
  description:
    "Cabinet de conseil et d'intégration spécialisé dans la transformation numérique des entreprises et des organisations en Guinée.",
  url: "https://digifind-rouge.vercel.app",
  areaServed: ["Guinée", "Afrique de l'Ouest"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+224 610 00 75 61",
    contactType: "customer service",
    availableLanguage: ["fr"],
  },
  sameAs: [
    "https://www.linkedin.com/company/digifind-africa/",
    "https://www.facebook.com/profile.php?id=61560355477728",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable} ${plex.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F8F8F5] text-[#202A26]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <DigifindAssistant />
      </body>
    </html>
  );
}
