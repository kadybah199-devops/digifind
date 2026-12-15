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
      // Ancienne arborescence (avant la refonte du 15 décembre 2026)
      { source: "/solutions", destination: "/logiciels", permanent: true },
      { source: "/expertises", destination: "/conseil", permanent: true },
      { source: "/blog", destination: "/ressources", permanent: true },
      { source: "/blog/:slug", destination: "/ressources/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
