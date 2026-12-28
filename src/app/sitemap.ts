import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-10-25";
  return [
    { url: siteConfig.url, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${siteConfig.url}${siteConfig.support.href}`,
      lastModified: "2026-12-28",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { url: `${siteConfig.url}/termos-de-uso`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/politica-de-privacidade`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
