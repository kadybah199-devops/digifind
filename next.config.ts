import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Arborescence réduite (16 décembre 2026) : pages nécessaires seulement.
      // Le code des pages retirées reste dans le dépôt, hors navigation.
      { source: "/solutions", destination: "/expertises", permanent: true },
      { source: "/solutions-sur-mesure", destination: "/expertises", permanent: true },
      { source: "/conseil", destination: "/expertises", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug", destination: "/", permanent: true },
      { source: "/ressources", destination: "/", permanent: true },
      { source: "/ressources/:slug", destination: "/", permanent: true },
      { source: "/devis", destination: "/contact?objet=Demande%20de%20devis", permanent: true },
      { source: "/rendez-vous", destination: "/contact?objet=Prise%20de%20rendez-vous", permanent: true },
    ];
  },
};

export default nextConfig;
