import type { MetadataRoute } from "next";
import {
  DISCLOSURES,
  EVENTS,
  INITIATIVES,
  INSIGHTS,
  MEDIA_ITEMS,
  SITE_CONFIG,
  STORIES,
} from "@/data/foundation";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/about/story",
    "/about/vision-mission",
    "/about/leadership",
    "/about/approach",
    "/initiatives",
    "/events",
    "/events/upcoming",
    "/events/highlights",
    "/impact",
    "/impact/at-a-glance",
    "/impact/stories-of-change",
    "/impact/beneficiary-stories",
    "/impact/reports",
    "/insights",
    "/insights/publications",
    "/insights/blogs",
    "/insights/newsletter",
    "/insights/policy",
    "/media",
    "/media/news",
    "/media/coverage",
    "/media/announcements",
    "/media/gallery",
    "/governance",
    "/governance/csr-policy",
    "/governance/trustees",
    "/governance/disclosures",
    "/contact",
    "/contact/enquiries",
    "/contact/career",
    "/contact/location",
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

  const eventEntries: MetadataRoute.Sitemap = EVENTS.filter((item) => !item.seo.noIndex).map(
    (item) => ({
      url: `${SITE_CONFIG.url}/events/${item.slug}`,
      lastModified: new Date(item.seo.updatedDate),
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const storyEntries: MetadataRoute.Sitemap = STORIES.filter((item) => !item.seo.noIndex).map(
    (item) => ({
      url: `${SITE_CONFIG.url}/impact/stories/${item.slug}`,
      lastModified: new Date(item.seo.updatedDate),
      changeFrequency: "monthly",
      priority: 0.75,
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

  const mediaEntries: MetadataRoute.Sitemap = MEDIA_ITEMS.filter((item) => !item.seo.noIndex).map(
    (item) => ({
      url: `${SITE_CONFIG.url}/media/${item.slug}`,
      lastModified: new Date(item.seo.updatedDate),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const disclosureEntries: MetadataRoute.Sitemap = DISCLOSURES.filter((item) => !item.seo.noIndex).map(
    (item) => ({
      url: `${SITE_CONFIG.url}/governance/disclosures/${item.slug}`,
      lastModified: new Date(item.seo.updatedDate),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...staticEntries,
    ...initiativeEntries,
    ...eventEntries,
    ...storyEntries,
    ...insightEntries,
    ...mediaEntries,
    ...disclosureEntries,
  ];
}
