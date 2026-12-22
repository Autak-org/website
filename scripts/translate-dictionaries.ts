/**
 * Machine-translates the English dictionary into every locale listed in
 * `translatedLocales` and writes `src/i18n/dictionaries/generated/<locale>.ts`.
 *
 *   npm run translate            # all translated locales
 *   npm run translate -- fr nl   # only the given ones
 *   npm run translate -- --missing   # only strings that are new in en.ts;
 *                                    # changed English texts need a full run
 *
 * Provider: DeepL when DEEPL_API_KEY is set, otherwise Google's public
 * translate endpoint, which needs no key but is rate limited — the script
 * batches strings and backs off on failure.
 */

import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { en } from "../src/i18n/dictionaries/en";
import { translatedLocales, type Locale } from "../src/i18n/config";

/**
 * Our locale codes are short URL segments; the translation services want
 * their own codes for a few of them.
 */
const GOOGLE_CODES: Partial<Record<Locale, string>> = {
  zh: "zh-CN",
  "zh-hk": "zh-TW",
};

const DEEPL_CODES: Partial<Record<Locale, string>> = {
  pt: "PT-PT",
  zh: "ZH-HANS",
  "zh-hk": "ZH-HANT",
};

/** `zh-hk` is not a valid identifier, so the export is called `zh_hk`. */
function identifier(locale: string) {
  return locale.replace(/-/g, "_");
}

/** Terms that must survive translation untouched. */
const GLOSSARY = [
  "Autak",
  "Autak e.V.",
  "BusBuddy",
  "Connie",
  "Aachen",
  "RWTH",
  "FH Aachen",
  "PayPal",
  "ESP32",
  "CAN",
  "Fusion 360",
  "FreeCAD",
  "CYBATHLON",
  "MDR",
  "ARD",
  "UpdateDeutschland",
  "StädteRegion",
  "Kinova",
  "Jaco",
  "Einfach genial",
  "Inklusiv & divers",
];

type Json = string | Json[] | { [key: string]: Json };

/** Walks the dictionary and returns every string with its path. */
function collect(value: Json, trail: string[] = []): { trail: string[]; text: string }[] {
  if (typeof value === "string") return [{ trail, text: value }];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collect(item, [...trail, String(index)]));
  }
  return Object.entries(value).flatMap(([key, item]) => collect(item, [...trail, key]));
}

function rebuild(value: Json, translations: Map<string, string>, trail: string[] = []): Json {
  if (typeof value === "string") {
    return translations.get(trail.join(".")) ?? value;
  }
  if (Array.isArray(value)) {
    return value.map((item, index) => rebuild(item, translations, [...trail, String(index)]));
  }
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      rebuild(item, translations, [...trail, key]),
    ]),
  );
}

async function translateWithDeepl(texts: string[], target: Locale, key: string) {
  const host = key.endsWith(":fx") ? "api-free.deepl.com" : "api.deepl.com";
  const response = await fetch(`https://${host}/v2/translate`, {
    method: "POST",
    headers: {
      Authorization: `DeepL-Auth-Key ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: texts,
      source_lang: "EN",
      target_lang: DEEPL_CODES[target] ?? target.toUpperCase(),
    }),
  });

  if (!response.ok) {
    throw new Error(`DeepL ${response.status}: ${await response.text()}`);
  }

  const data = (await response.json()) as { translations: { text: string }[] };
  return data.translations.map((item) => item.text);
}

/**
 * One request to Google's public endpoint (no key needed) with several
 * strings at once; returns one translation per string, or null if it keeps
 * failing.
 */
async function requestGoogle(texts: string[], target: Locale): Promise<string[] | null> {
  const url =
    "https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en" +
    `&tl=${GOOGLE_CODES[target] ?? target}`;
  const body = new URLSearchParams();
  for (const text of texts) body.append("q", text);

  for (let attempt = 0; attempt < 6; attempt += 1) {
    try {
      // POST, so long batches do not hit URL length limits.
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (response.ok) {
        const data = (await response.json()) as string[] | string;
        const list = Array.isArray(data) ? data : [data];
        // Under load the endpoint sometimes answers with empty strings.
        const complete = list.every((item, index) => item?.trim() || !texts[index].trim());
        if (list.length === texts.length && complete) return list;
      }
    } catch {
      // retried below
    }
    // The endpoint answers 429 when called too often: back off generously.
    await new Promise((resolve) => setTimeout(resolve, 2000 * 2 ** attempt));
  }
  return null;
}

/**
 * The public endpoint is rate limited, so a whole chunk goes out as one
 * request. If that fails, the strings are retried one by one and any that
 * still fail stay English (with a warning).
 */
async function translateWithGoogle(texts: string[], target: Locale) {
  const batch = await requestGoogle(texts, target);
  if (batch) return batch;

  const result: string[] = [];
  for (const text of texts) {
    const [translated] = (await requestGoogle([text], target)) ?? [null];
    if (translated === null) {
      console.warn(`\n  kept English for: ${text.slice(0, 60)}…`);
    }
    result.push(translated ?? text);
  }
  return result;
}

/**
 * Swaps brand names for neutral tokens before translation, so they are not
 * transliterated (e.g. "Autak" → "オータク"). Same idea as
 * `protect_glossary` in scripts/translate/parse/editorial.py.
 */
function protectGlossary(text: string) {
  let result = text;
  const terms = [...GLOSSARY].sort((a, b) => b.length - a.length);
  terms.forEach((term, index) => {
    if (result.includes(term)) result = result.split(term).join(` ZZGL${index}ZZ `);
  });
  return result === text ? text : result.replace(/ {2,}/g, " ").trim();
}

/** Machine translation likes to "fix" brand names; put them back. */
function restoreGlossary(source: string, translated: string) {
  let result = translated;

  if (/ZZGL\d+ZZ/i.test(result)) {
    const terms = [...GLOSSARY].sort((a, b) => b.length - a.length);
    terms.forEach((term, index) => {
      result = result.replace(new RegExp(`\\s*ZZGL${index}ZZ\\s*`, "gi"), ` ${term} `);
    });
    // No stray space before punctuation or at the ends.
    result = result.replace(/ {2,}/g, " ").replace(/ ([.,;:!?)。、，])/g, "$1").trim();
  }

  for (const term of GLOSSARY) {
    if (!source.includes(term)) continue;
    const pattern = new RegExp(
      term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"),
      "gi",
    );
    result = result.replace(pattern, term);
  }

  return result;
}

/** Strings already translated in an earlier run, by path. */
async function loadExisting(target: Locale) {
  const { generated } = await import("../src/i18n/dictionaries/generated");
  const dictionary = generated[target];
  return new Map(
    dictionary
      ? collect(dictionary as unknown as Json).map((entry) => [entry.trail.join("."), entry.text])
      : [],
  );
}

async function build(target: Locale, onlyMissing: boolean) {
  const existing = onlyMissing ? await loadExisting(target) : new Map<string, string>();
  const entries = collect(en as unknown as Json).filter(
    (entry) => !existing.has(entry.trail.join(".")),
  );
  const texts = entries.map((entry) => protectGlossary(entry.text));
  const key = process.env.DEEPL_API_KEY;

  console.log(`${target}: translating ${texts.length} strings…`);

  const translated: string[] = [];
  const chunkSize = key ? 45 : 40;

  for (let index = 0; index < texts.length; index += chunkSize) {
    const chunk = texts.slice(index, index + chunkSize);
    const result = key
      ? await translateWithDeepl(chunk, target, key)
      : await translateWithGoogle(chunk, target);
    translated.push(...result);
    process.stdout.write(`\r  ${Math.min(index + chunkSize, texts.length)}/${texts.length}`);
  }
  process.stdout.write("\n");

  const map = new Map<string, string>(existing);
  entries.forEach((entry, index) => {
    map.set(entry.trail.join("."), restoreGlossary(entry.text, translated[index]));
  });

  const dictionary = rebuild(en as unknown as Json, map);
  const outDir = path.join(process.cwd(), "src", "i18n", "dictionaries", "generated");
  await mkdir(outDir, { recursive: true });

  await writeFile(
    path.join(outDir, `${target}.ts`),
    [
      "// Generated by scripts/translate-dictionaries.ts — do not edit by hand.",
      "// Re-run with: npm run translate",
      "",
      'import type { Dictionary } from "../de";',
      "",
      `export const ${identifier(target)}: Dictionary = ${JSON.stringify(dictionary, null, 2)};`,
      "",
    ].join("\n"),
    "utf8",
  );

  console.log(`  written to src/i18n/dictionaries/generated/${target}.ts`);
  await writeBarrel(outDir);
}

/** Rewrites the barrel so `getDictionary` picks up whatever exists on disk. */
async function writeBarrel(outDir: string) {
  const files = await readdir(outDir);
  const found = files
    .filter((file) => file.endsWith(".ts") && file !== "index.ts")
    .map((file) => file.replace(/\.ts$/, ""))
    .sort();

  await writeFile(
    path.join(outDir, "index.ts"),
    [
      "// Generated by scripts/translate-dictionaries.ts — do not edit by hand.",
      "",
      'import type { Dictionary } from "../de";',
      'import type { Locale } from "../../config";',
      ...found.map(
        (locale) => `import { ${identifier(locale)} } from "./${locale}";`,
      ),
      "",
      "/**",
      " * Barrel for the machine-translated dictionaries. Each entry is added by",
      " * `npm run translate`; locales missing here fall back to English.",
      " */",
      "export const generated: Partial<Record<Locale, Dictionary>> = {",
      ...found.map((locale) =>
        locale === identifier(locale)
          ? `  ${locale},`
          : `  "${locale}": ${identifier(locale)},`,
      ),
      "};",
      "",
    ].join("\n"),
    "utf8",
  );
}

async function main() {
  const args = process.argv.slice(2);
  const onlyMissing = args.includes("--missing");
  const requested = args.filter((arg) => !arg.startsWith("--"));
  const targets = (
    requested.length > 0 ? requested : [...translatedLocales]
  ) as Locale[];

  for (const target of targets) {
    if (!(translatedLocales as readonly string[]).includes(target)) {
      console.warn(`skipping ${target}: not in translatedLocales`);
      continue;
    }
    await build(target, onlyMissing);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
