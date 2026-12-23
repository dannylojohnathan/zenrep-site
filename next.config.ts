import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Páginas que saíram na nova landing: quem tiver o link antigo cai no início.
  async redirects() {
    return [
      { source: "/treinos", destination: "/", permanent: false },
      { source: "/ranking", destination: "/", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
