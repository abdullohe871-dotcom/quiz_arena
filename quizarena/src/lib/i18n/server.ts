import { cookies } from "next/headers";
import { siteConfig, type AppLocale } from "@/config/site";
import { getDictionary, type Dictionary } from "./dictionaries";

export async function getServerLocale(): Promise<AppLocale> {
  const store = await cookies();
  const raw = store.get(siteConfig.localeCookieName)?.value;
  if (raw === "uz" || raw === "ru" || raw === "en") return raw;
  return siteConfig.defaultLocale;
}

export async function getServerI18n(): Promise<{ locale: AppLocale; t: Dictionary }> {
  const locale = await getServerLocale();
  return { locale, t: getDictionary(locale) };
}
