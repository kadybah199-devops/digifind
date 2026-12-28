import type { MetadataRoute } from "next";

const base = "https://digifind-rouge.vercel.app";

// Arborescence réduite : seules les pages nécessaires sont indexées.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "/expertises", "/logiciels", "/produits/msp", "/produits/siteops", "/produits/schoolia",
    "/produits/yaaden", "/realisations", "/a-propos", "/contact",
    "/mentions-legales", "/confidentialite",
  ];
  return pages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
