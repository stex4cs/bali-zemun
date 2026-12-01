import type { Metadata } from "next";
import { ogLocale, type Locale } from "./i18n";
import type { Photo } from "./images";
import { href, type RouteKey } from "./routes";
import { PLACEHOLDER_MODE, site } from "./site";

export function pageMetadata({
  lang,
  route,
  sub,
  title,
  description,
  photo,
}: {
  lang: Locale;
  route: RouteKey;
  sub?: string;
  title?: string;
  description: string;
  photo?: Photo;
}): Metadata {
  const url = (l: Locale) => site.url + href(l, route, sub);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: url(lang),
      languages: { "sr-Latn": url("sr"), en: url("en"), "x-default": url("sr") },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[lang],
      url: url(lang),
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      images: photo ? [{ url: photo.src, alt: photo.alt[lang] }] : undefined,
    },
    robots: PLACEHOLDER_MODE ? { index: false, follow: false } : undefined,
  };
}
