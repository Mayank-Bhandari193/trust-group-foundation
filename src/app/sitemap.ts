import type { MetadataRoute } from "next";
import { INITIATIVES, SITE_CONFIG } from "@/data/foundation";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/initiatives",
    "/events",
    "/impact",
    "/insights",
    "/media",
    "/governance",
    "/contact",
  ];

  const now = new Date("2026-12-30");

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const initiativeEntries: MetadataRoute.Sitemap = INITIATIVES.map((item) => ({
    url: `${SITE_CONFIG.url}/initiatives/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticEntries, ...initiativeEntries];
}
