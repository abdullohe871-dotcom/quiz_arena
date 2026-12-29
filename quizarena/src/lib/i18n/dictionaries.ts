import type { AppLocale } from "@/config/site";
import uz from "@/locales/uz.json";
import ru from "@/locales/ru.json";
import en from "@/locales/en.json";

export type Dictionary = typeof uz;

export const dictionaries: Record<AppLocale, Dictionary> = {
  uz,
  ru,
  en,
};

export function getDictionary(locale: AppLocale): Dictionary {
  return dictionaries[locale] ?? dictionaries.uz;
}
