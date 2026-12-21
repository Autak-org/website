/**
 * German and English are written by hand. Remaining UI locales are produced
 * by `npm run translate`. Editorial copy for those locales is filled by
 * `npm run translate:editorial` (optional `*_fr` / `*_nl` / … fields).
 *
 * "Einfache Sprache" (plain German) is not a language of its own but a German
 * variant. It is written by hand too, lives under `/einfach/…` and falls back
 * to standard German wherever a plain text is missing.
 */
export const sourceLocales = ["de", "en"] as const;

/** Plain German. Editorial fields use the suffix `_einfach`. */
export const plainLocale = "einfach" as const;

export const translatedLocales = [
  "ar",
  "da",
  "el",
  "es",
  "fi",
  "fr",
  "ha",
  "hi",
  "it",
  "ja",
  "ko",
  "ms",
  "nl",
  "pl",
  "pt",
  "ru",
  "sv",
  "ta",
  "th",
  "tr",
  "uk",
  "zh",
  "zh-hk",
] as const;

export const locales = [
  ...sourceLocales,
  plainLocale,
  ...translatedLocales,
] as const;

export type Locale = (typeof locales)[number];
export type SourceLocale = (typeof sourceLocales)[number];
export type PlainLocale = typeof plainLocale;
export type TranslatedLocale = (typeof translatedLocales)[number];

export const defaultLocale: Locale = "de";

/** Languages offered in the language menu (plain German has its own switch). */
export const languageLocales: readonly Locale[] = locales.filter(
  (locale) => locale !== plainLocale,
);

/** Each language's name in that language, as shown in the language menu. */
export const localeNames: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
  einfach: "Einfache Sprache",
  ar: "العربية",
  da: "Dansk",
  el: "Ελληνικά",
  es: "Español",
  fi: "Suomi",
  fr: "Français",
  ha: "Hausa",
  hi: "हिन्दी",
  it: "Italiano",
  ja: "日本語",
  ko: "한국어",
  ms: "Bahasa Melayu",
  nl: "Nederlands",
  pl: "Polski",
  pt: "Português",
  ru: "Русский",
  sv: "Svenska",
  ta: "தமிழ்",
  th: "ไทย",
  tr: "Türkçe",
  uk: "Українська",
  zh: "简体中文",
  "zh-hk": "繁體中文（香港）",
};

/**
 * BCP 47 tag for `lang` / `hreflang` and for `Intl` formatting. The URL
 * segment stays short and lower case; this is what browsers and screen
 * readers need to pick the right voice and font.
 */
export const htmlLang: Record<Locale, string> = {
  de: "de",
  en: "en",
  einfach: "de",
  ar: "ar",
  da: "da",
  el: "el",
  es: "es",
  fi: "fi",
  fr: "fr",
  ha: "ha-Latn-NG",
  hi: "hi",
  it: "it",
  ja: "ja",
  ko: "ko",
  ms: "ms",
  nl: "nl",
  pl: "pl",
  pt: "pt",
  ru: "ru",
  sv: "sv",
  ta: "ta",
  th: "th",
  tr: "tr",
  uk: "uk",
  zh: "zh-Hans",
  "zh-hk": "zh-Hant-HK",
};

/** Locales written right to left. */
export const rtlLocales = new Set<Locale>(["ar"]);

/** Shown next to machine-translated locales in the language menu. */
export const machineTranslated = new Set<Locale>(translatedLocales);

/**
 * Frontmatter keys only allow letters, digits and `_`, so `zh-hk` is stored
 * as `title_zh_hk`.
 */
export function fieldSuffix(locale: Locale): string {
  return locale.replace(/-/g, "_");
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
