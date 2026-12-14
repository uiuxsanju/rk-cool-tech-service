import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/content";
import { AREA_PAGES } from "@/lib/areas";
import { absoluteUrl, servicePath } from "@/lib/site";

/** Update this date whenever page content changes. A fresh date on every build is a weak signal for Google. */
const SITEMAP_LASTMOD = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITEMAP_LASTMOD);
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    ...["/about/", "/contact/", "/ac-brands-vizag/", "/service-areas/"].map((p) => ({
      url: absoluteUrl(p),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...SERVICES.map((s) => ({
      url: absoluteUrl(servicePath(s.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...AREA_PAGES.map((a) => ({
      url: absoluteUrl(servicePath(a.slug)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
