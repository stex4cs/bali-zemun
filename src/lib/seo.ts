import type { Metadata } from "next";
import { defaultLocale, hrefLang, locales, ogLocale, type Locale } from "./i18n";
import { photos, type Photo } from "./images";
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
      languages: {
        ...Object.fromEntries(locales.map((l) => [hrefLang[l], url(l)])),
        "x-default": url(defaultLocale),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[lang],
      url: url(lang),
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      images: [{ url: (photo ?? photos.lobby).src, alt: (photo ?? photos.lobby).alt[lang] }],
    },
    twitter: {
      card: "summary_large_image",
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      images: [(photo ?? photos.lobby).src],
    },
    robots: PLACEHOLDER_MODE ? { index: false, follow: false } : undefined,
  };
}
