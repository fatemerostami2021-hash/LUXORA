import type { MetadataRoute } from "next";
import { shopCategories, shopProducts } from "@/data/shop";
import { SITE_URL } from "@/lib/seo";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/experience", "/brands", "/about", "/contact"];
  const now = new Date();
  return locales.flatMap((l) => [
    ...pages.map((p) => ({ url: `${SITE_URL}/${l}${p}`, lastModified: now, changeFrequency: (p === "" ? "daily" : "monthly") as "daily" | "monthly", priority: p === "" ? 1 : 0.6, alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}/${x}${p}`])) } })),
    ...shopCategories.map((c) => ({ url: `${SITE_URL}/${l}/category/${c.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8, alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}/${x}/category/${c.id}`])) } })),
    ...shopProducts.map((pr) => ({ url: `${SITE_URL}/${l}/product/${pr.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8, alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}/${x}/product/${pr.id}`])) } })),
  ]);
}
