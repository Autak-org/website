import { de, type Dictionary } from "./dictionaries/de";
import { en } from "./dictionaries/en";
import { einfach } from "./dictionaries/einfach";
import { generated } from "./dictionaries/generated";
import { plainLocale, type Locale } from "./config";

/**
 * Overlays one dictionary on another, key by key. Used for plain German on
 * top of German, and for machine translations on top of English, so a key
 * added to `en.ts` before `npm run translate` has run shows in English
 * instead of breaking the page.
 */
function mergeDeep<T>(base: T, overlay: unknown): T {
  if (overlay === undefined || overlay === null) return base;
  if (typeof base === "string" || typeof overlay === "string") {
    return (typeof overlay === "string" ? overlay : base) as T;
  }
  if (Array.isArray(base)) {
    const items = overlay as unknown[];
    return base.map((item, index) => mergeDeep(item, items[index])) as T;
  }
  const result = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(overlay as Record<string, unknown>)) {
    result[key] = mergeDeep(result[key], value);
  }
  return result as T;
}

const dictionaries: Partial<Record<Locale, Dictionary>> = {
  de,
  en,
  [plainLocale]: mergeDeep(de, einfach),
  ...Object.fromEntries(
    Object.entries(generated).map(([locale, dictionary]) => [
      locale,
      mergeDeep(en, dictionary),
    ]),
  ),
};

/**
 * Falls back to English for any locale whose translation has not been
 * generated yet, so a new entry in `locales` can never break a page.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export type { Dictionary };
export * from "./config";
export * from "./localized";
