"use client";

import { useI18n } from "@/lib/i18n/client";
import { siteConfig, type AppLocale } from "@/config/site";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useI18n();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-card dark:bg-[#0F172A] p-0.5",
        className
      )}
    >
      {siteConfig.locales.map((code: AppLocale) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors",
              active
                ? "bg-primary/15 text-primary dark:text-blue-400"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
