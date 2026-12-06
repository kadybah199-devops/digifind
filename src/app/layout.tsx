import type { Metadata } from "next";
import { Inter, Manrope, Sora } from "next/font/google";
import "./globals.css";
import { DigifindAssistant } from "@/components/assistant/digifind-assistant";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Digifind | La bonne technologie au bon coût",
    template: "%s | Digifind",
  },
  description:
    "Digifind accompagne les PME, ONG et administrations africaines dans leur transformation numérique, avec la bonne technologie au bon coût.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sora.variable} ${manrope.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F7F9F7] text-[#123B35]">{children}<DigifindAssistant /></body>
    </html>
  );
}
