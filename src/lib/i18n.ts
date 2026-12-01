export const locales = ["sr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A value translated into every supported locale. */
export type L10n<T = string> = Record<Locale, T>;

export const htmlLang: Record<Locale, string> = { sr: "sr-Latn", en: "en" };
export const ogLocale: Record<Locale, string> = { sr: "sr_RS", en: "en_US" };
