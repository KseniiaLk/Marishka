"use client";

import { locales } from "@/i18n/dictionaries";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role="group"
      aria-label="Language"
    >
      {locales.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLocale(item.code)}
          aria-label={item.label}
          aria-pressed={locale === item.code}
          title={item.label}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold tracking-wide transition-all",
            locale === item.code
              ? "bg-secondary/50 text-white ring-2 ring-secondary/80"
              : "opacity-60 hover:opacity-100 hover:bg-white/50",
          )}
        >
          <span aria-hidden="true">{item.code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
