export const locales = ["sr", "en", "de", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "sr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A value translated into every supported locale. */
export type L10n<T = string> = Record<Locale, T>;

/** Shorthand for building a translated string. */
export const l = (sr: string, en: string, de: string, ru: string): L10n => ({ sr, en, de, ru });

/** Language names, each written in its own language. */
export const localeNames: L10n = { sr: "Srpski", en: "English", de: "Deutsch", ru: "Русский" };

export const htmlLang: L10n = { sr: "sr-Latn", en: "en", de: "de", ru: "ru" };
export const hrefLang: L10n = { sr: "sr-Latn", en: "en", de: "de", ru: "ru" };
export const ogLocale: L10n = { sr: "sr_RS", en: "en_US", de: "de_DE", ru: "ru_RU" };
