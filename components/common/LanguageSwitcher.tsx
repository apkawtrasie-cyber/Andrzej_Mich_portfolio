"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { languages, Language } from "@/lib/i18n/config";

/** Segmentowy przełącznik języka: PL DE EN IT FR. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-full border border-border bg-surface/70 p-0.5 font-mono text-[11px] ${className}`}
    >
      {(Object.keys(languages) as Language[]).map((lang) => {
        const active = language === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={active}
            aria-label={languages[lang].name}
            lang={lang}
            className={`rounded-full px-2 py-1 uppercase transition-colors ${
              active ? "bg-foreground text-background" : "text-muted hover:text-foreground"
            }`}
          >
            {lang}
          </button>
        );
      })}
    </div>
  );
}
