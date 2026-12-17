import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-content";

const base = "https://digifind-rouge.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "/expertises", "/logiciels", "/produits/msp", "/produits/siteops",
    "/produits/yaaden", "/realisations", "/ressources", "/a-propos",
    "/conseil", "/solutions-sur-mesure", "/contact", "/devis", "/rendez-vous",
    "/mentions-legales", "/confidentialite",
  ];
  return [
    ...pages.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${base}/ressources/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
