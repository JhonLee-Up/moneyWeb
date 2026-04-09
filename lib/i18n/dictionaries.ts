import type { Locale } from "@/lib/i18n/config";
import { kk } from "@/lib/i18n/messages/kk";
import { ru } from "@/lib/i18n/messages/ru";
import type { Dictionary } from "@/lib/i18n/messages/types";
import { zh } from "@/lib/i18n/messages/zh";

const dictionaries: Record<Locale, Dictionary> = {
  zh,
  ru,
  kk,
};

export type { Dictionary };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
