import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";
import { prefixedLocales, routeKeys, slugs } from "@/lib/routes";

// public slug -> internal (english) slug, per locale
const toInternal = Object.fromEntries(
  locales.map((lang) => [
    lang,
    new Map(routeKeys.filter((k) => k !== "home").map((k) => [slugs[k][lang], slugs[k].en])),
  ]),
) as Record<Locale, Map<string, string>>;

const internalToDefault = new Map(
  routeKeys.filter((k) => k !== "home").map((k) => [slugs[k].en, slugs[k][defaultLocale]]),
);

export function proxy(request: NextRequest) {
  const segments = request.nextUrl.pathname.split("/").filter(Boolean);
  const url = request.nextUrl.clone();

  // Someone typed an internal default-locale URL (/sr/rooms) -> public one (/sobe).
  if (segments[0] === defaultLocale) {
    const [, first, ...rest] = segments;
    url.pathname =
      "/" + [first ? (internalToDefault.get(first) ?? first) : "", ...rest].filter(Boolean).join("/");
    return NextResponse.redirect(url, 308);
  }

  const prefix = prefixedLocales.find((l) => l === segments[0]);
  const lang: Locale = prefix ?? defaultLocale;
  const [first, ...rest] = prefix ? segments.slice(1) : segments;

  // Unknown slugs get a "__" marker so they 404 instead of exposing internal paths.
  const internal = first ? (toInternal[lang].get(first) ?? `__${first}`) : "";
  url.pathname = "/" + [lang, internal, ...rest].filter(Boolean).join("/");
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and anything that looks like a file (has a dot).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
