import type { Locale } from "@/config/site";
import type { Dictionary } from "./types";
import { ru } from "./ru";
import { ka } from "./ka";
import { en } from "./en";

const dictionaries: Record<Locale, Dictionary> = { ru, ka, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.ru;
}

export function isValidLocale(value: string): value is Locale {
  return value === "ru" || value === "ka" || value === "en";
}
