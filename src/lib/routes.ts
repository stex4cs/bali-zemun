import type { Locale } from "./i18n";

/**
 * Public URLs:
 *   Serbian (default) lives at the root:  /sobe, /restoran, /kontakt ...
 *   English lives under /en:              /en/rooms, /en/dining ...
 *
 * Internally every page is rendered from app/[lang]/<english-slug>.
 * src/proxy.ts rewrites the Serbian public URLs to /sr/<english-slug>.
 */
export type RouteKey =
  | "home"
  | "rooms"
  | "wellness"
  | "dining"
  | "events"
  | "offers"
  | "gallery"
  | "contact";

export const slugs: Record<RouteKey, Record<Locale, string>> = {
  home: { sr: "", en: "" },
  rooms: { sr: "sobe", en: "rooms" },
  wellness: { sr: "wellness-spa", en: "wellness-spa" },
  dining: { sr: "restoran", en: "dining" },
  events: { sr: "dogadjaji", en: "events" },
  offers: { sr: "ponude", en: "offers" },
  gallery: { sr: "galerija", en: "gallery" },
  contact: { sr: "kontakt", en: "contact" },
};

/** Internal folder name under app/[lang] for each route. */
export const internalSlug = (key: RouteKey) => slugs[key].en;

export function href(lang: Locale, key: RouteKey, sub?: string): string {
  const parts = [lang === "en" ? "en" : "", slugs[key][lang], sub].filter(Boolean);
  return "/" + parts.join("/");
}

const keys = Object.keys(slugs) as RouteKey[];

/** Parse a public pathname into locale, route key and optional sub-path. */
export function parsePublicPath(pathname: string): {
  lang: Locale;
  key: RouteKey | null;
  sub?: string;
} {
  const segments = pathname.split("/").filter(Boolean);
  let lang: Locale = "sr";
  if (segments[0] === "en") {
    lang = "en";
    segments.shift();
  }
  const [first, ...rest] = segments;
  if (!first) return { lang, key: "home" };
  const key = keys.find((k) => k !== "home" && slugs[k][lang] === first) ?? null;
  return { lang, key, sub: rest.join("/") || undefined };
}

/** The same page in another language (falls back to that language's home page). */
export function switchLocalePath(pathname: string, to: Locale): string {
  const { key, sub } = parsePublicPath(pathname);
  return key ? href(to, key, sub) : href(to, "home");
}
