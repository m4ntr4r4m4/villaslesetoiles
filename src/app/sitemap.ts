import type { MetadataRoute } from "next";
import { ESTATES, PROPERTIES } from "@/content/properties";
import { LOCALES, SITE } from "@/content/site";
import { routes } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (p: string) => `${SITE.url}${p}`;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    entries.push({
      url: abs(routes.home(locale)),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    });
    for (const p of [...ESTATES, ...PROPERTIES]) {
      entries.push({
        url: abs(routes.property(locale, p.slug)),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.9,
      });
    }
    entries.push({
      url: abs(routes.reviews(locale)),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    });
    entries.push({
      url: abs(routes.contact(locale)),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    });
  }

  return entries;
}
