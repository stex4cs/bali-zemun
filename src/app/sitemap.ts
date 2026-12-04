import type { MetadataRoute } from "next";
import { rooms } from "@/content/rooms";
import { hrefLang, locales } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { href, slugs, type RouteKey } from "@/lib/routes";
import { site } from "@/lib/site";

/** Bump when the content changes noticeably. */
const LAST_MODIFIED = new Date("2026-12-04");

const abs = (src: string) => site.url + src;

/** Key photos per page, listed as image-sitemap entries for Google Images. */
const pageImages: Partial<Record<RouteKey, string[]>> = {
  home: [photos.facade, photos.lobby, photos.pool, photos.restaurant, photos.reception].map((p) => abs(p.src)),
  wellness: [photos.poolWaterfall, photos.pool, photos.pool2, photos.pool3, photos.massage, photos.ring].map((p) => abs(p.src)),
  dining: [photos.restaurant, photos.restaurant2, photos.restaurant3, photos.bar, photos.table].map((p) => abs(p.src)),
  events: [photos.restaurant3, photos.table2, photos.lobby2].map((p) => abs(p.src)),
  contact: [photos.facade].map((p) => abs(p.src)),
};

const priority: Partial<Record<RouteKey, number>> = { home: 1, rooms: 0.9, wellness: 0.9, offers: 0.8, dining: 0.8, contact: 0.8 };

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { key: RouteKey; sub?: string; images?: string[] }[] = [
    ...(Object.keys(slugs) as RouteKey[]).map((key) => ({ key, images: pageImages[key] })),
    ...rooms.map((r) => ({ key: "rooms" as const, sub: r.slug, images: r.photos.slice(0, 8).map((p) => abs(p.src)) })),
  ];
  return entries.flatMap(({ key, sub, images }) =>
    locales.map((lang) => ({
      url: site.url + href(lang, key, sub),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: sub ? 0.7 : (priority[key] ?? 0.6),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [hrefLang[l], site.url + href(l, key, sub)])),
          "x-default": site.url + href("sr", key, sub),
        },
      },
      images,
    })),
  );
}
