"""Locale lists for the editorial translation CLI.

Mirrors `src/i18n/config.ts` — keep these in sync when adding a language.
"""

SOURCE_LOCALES = ["de", "en"]
TRANSLATED_LOCALES = [
    "ar", "da", "el", "es", "fi", "fr", "ha", "hi", "it", "ja", "ko", "ms",
    "nl", "pl", "pt", "ru", "sv", "ta", "th", "tr", "uk", "zh", "zh-hk",
]

# Codes the Google Cloud Translation API expects, where they differ from ours.
GOOGLE_CODES = {"zh": "zh-CN", "zh-hk": "zh-TW"}


def field_suffix(locale: str) -> str:
    """Frontmatter keys allow only letters, digits and `_`: `zh-hk` -> `zh_hk`."""
    return locale.replace("-", "_")
ALL_LOCALES = SOURCE_LOCALES + TRANSLATED_LOCALES


def get_target_locales(to_arg: str, source: str) -> list[str]:
    """Expand `--to` into concrete locale codes (excluding the source)."""
    if to_arg == "all":
        return [locale for locale in TRANSLATED_LOCALES if locale != source]
    if to_arg not in ALL_LOCALES:
        raise SystemExit(
            f"[Error] Unknown locale '{to_arg}'. "
            f"Expected one of: {', '.join(ALL_LOCALES)} or 'all'."
        )
    if to_arg == source:
        raise SystemExit("[Error] --to cannot be the same as --from.")
    return [to_arg]


def assert_source_locale(locale: str) -> None:
    if locale not in SOURCE_LOCALES:
        raise SystemExit(
            f"[Error] --from must be a hand-written source locale "
            f"({', '.join(SOURCE_LOCALES)}), got '{locale}'."
        )
