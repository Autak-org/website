import {
  fieldSuffix,
  plainLocale,
  translatedLocales,
  type Locale,
  type PlainLocale,
  type TranslatedLocale,
} from "./config";

/**
 * Editorial content is written by hand in German and English, optionally also
 * in plain German (`einfach`). Machine-translated locales are filled by
 * `npm run translate:editorial`. Missing ones fall back to English; missing
 * plain German falls back to standard German.
 */
export type Localized<T> = { de: T; en: T } & Partial<
  Record<TranslatedLocale | PlainLocale, T>
>;

export function t<T>(value: Localized<T>, locale: Locale): T {
  if (locale === plainLocale) return value.einfach ?? value.de;
  return (value as Partial<Record<Locale, T>>)[locale] ?? value.en;
}

/**
 * Attach optional strings from frontmatter: plain German from `key_einfach`
 * and machine-translated ones from `key_fr`, `key_zh_hk` etc.
 */
export function withTranslatedLocales(
  data: Record<string, string>,
  key: string,
  base: { de: string; en: string },
): Localized<string> {
  const result: Localized<string> = { ...base };
  for (const locale of [plainLocale, ...translatedLocales]) {
    const value = data[`${key}_${fieldSuffix(locale)}`]?.trim();
    if (value) result[locale] = value;
  }
  return result;
}
