import type { MetadataRoute } from "next";
import { INITIATIVES, INSIGHTS, SITE_CONFIG } from "@/data/foundation";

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

  const defaultLastModified = new Date("2026-12-30");

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: defaultLastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const initiativeEntries: MetadataRoute.Sitemap = INITIATIVES.filter((item) => !item.seo.noIndex).map(
    (item) => ({
      url: `${SITE_CONFIG.url}/initiatives/${item.slug}`,
      lastModified: new Date(item.seo.updatedDate),
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  const insightEntries: MetadataRoute.Sitemap = INSIGHTS.filter((item) => !item.seo.noIndex).map(
    (item) => ({
      url: `${SITE_CONFIG.url}/insights/${item.slug}`,
      lastModified: new Date(item.seo.updatedDate),
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  return [...staticEntries, ...initiativeEntries, ...insightEntries];
}
