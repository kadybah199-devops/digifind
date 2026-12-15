import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { DigifindAssistant } from "@/components/assistant/digifind-assistant";

/* Police de marque : Georgia (police système, voir globals.css).
   DM Sans ne sert qu'aux éléments fonctionnels : boutons, badges, formulaires. */
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Éditeur de logiciel Conakry | DigiFind",
    template: "%s | DigiFind",
  },
  description:
    "DigiFind, éditeur de logiciel à Conakry, conçoit des applications métier pour les entreprises en Guinée. La technologie au service de votre métier.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F4F1E9] text-[#202C29]">{children}<DigifindAssistant /></body>
    </html>
  );
}
