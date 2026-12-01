import type { MetadataRoute } from "next";
import { rooms } from "@/content/rooms";
import { hrefLang, locales } from "@/lib/i18n";
import { href, slugs, type RouteKey } from "@/lib/routes";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { key: RouteKey; sub?: string }[] = [
    ...(Object.keys(slugs) as RouteKey[]).map((key) => ({ key })),
    ...rooms.map((r) => ({ key: "rooms" as const, sub: r.slug })),
  ];
  return entries.flatMap(({ key, sub }) =>
    locales.map((lang) => ({
      url: site.url + href(lang, key, sub),
      alternates: { languages: Object.fromEntries(locales.map((l) => [hrefLang[l], site.url + href(l, key, sub)])) },
      priority: key === "home" ? 1 : sub ? 0.6 : 0.8,
    })),
  );
}
