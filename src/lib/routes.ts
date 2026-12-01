import { defaultLocale, locales, type Locale } from "./i18n";

/**
 * Public URLs:
 *   Serbian (default) lives at the root:  /sobe, /restoran, /kontakt ...
 *   Other languages live under a prefix:  /en/rooms, /de/zimmer, /ru/nomera ...
 *
 * Internally every page is rendered from app/[lang]/<english-slug>.
 * src/proxy.ts rewrites the public URLs to /<lang>/<english-slug>.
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
  home: { sr: "", en: "", de: "", ru: "" },
  rooms: { sr: "sobe", en: "rooms", de: "zimmer", ru: "nomera" },
  wellness: { sr: "wellness-spa", en: "wellness-spa", de: "wellness-spa", ru: "wellness-spa" },
  dining: { sr: "restoran", en: "dining", de: "restaurant", ru: "restoran" },
  events: { sr: "dogadjaji", en: "events", de: "veranstaltungen", ru: "meropriyatiya" },
  offers: { sr: "ponude", en: "offers", de: "angebote", ru: "predlozheniya" },
  gallery: { sr: "galerija", en: "gallery", de: "galerie", ru: "galereya" },
  contact: { sr: "kontakt", en: "contact", de: "kontakt", ru: "kontakty" },
};

export const routeKeys = Object.keys(slugs) as RouteKey[];

/** Internal folder name under app/[lang] for each route. */
export const internalSlug = (key: RouteKey) => slugs[key].en;

/** Locales that use a URL prefix (everything except the default). */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

export function href(lang: Locale, key: RouteKey, sub?: string): string {
  const parts = [lang === defaultLocale ? "" : lang, slugs[key][lang], sub].filter(Boolean);
  return "/" + parts.join("/");
}

/** Parse a public pathname into locale, route key and optional sub-path. */
export function parsePublicPath(pathname: string): {
  lang: Locale;
  key: RouteKey | null;
  sub?: string;
} {
  const segments = pathname.split("/").filter(Boolean);
  let lang: Locale = defaultLocale;
  const prefix = prefixedLocales.find((l) => l === segments[0]);
  if (prefix) {
    lang = prefix;
    segments.shift();
  }
  const [first, ...rest] = segments;
  if (!first) return { lang, key: "home" };
  const key = routeKeys.find((k) => k !== "home" && slugs[k][lang] === first) ?? null;
  return { lang, key, sub: rest.join("/") || undefined };
}

/** The same page in another language (falls back to that language's home page). */
export function switchLocalePath(pathname: string, to: Locale): string {
  const { key, sub } = parsePublicPath(pathname);
  return key ? href(to, key, sub) : href(to, "home");
}
