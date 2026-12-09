import type { Locale, LocalizedText } from "@/types/content";

/** Returns the text for a locale and falls back to English when a translation is still empty. */
export function pick(text: LocalizedText, locale: Locale): string {
  return text[locale]?.trim() || text.en;
}
