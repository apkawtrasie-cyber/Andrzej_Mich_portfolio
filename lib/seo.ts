import type { Metadata } from "next";

export const SITE_URL = "https://andrzejmich.ch";
export const LOCALES = ["pl", "de", "en", "it", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pl";

/** Pełny URL dla języka + ścieżki (pl bez prefiksu). */
export function localeUrl(lang: string, path = ""): string {
  const seg = lang === DEFAULT_LOCALE ? "" : `/${lang}`;
  const p = path ? `/${path.replace(/^\//, "")}` : "";
  return `${SITE_URL}${seg}${p}` || SITE_URL;
}

/** canonical + hreflang (pl, de, en, it, fr, x-default) dla danej ścieżki. */
export function pageAlternates(lang: string, path = ""): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = localeUrl(l, path);
  languages["x-default"] = localeUrl(DEFAULT_LOCALE, path);
  return { canonical: localeUrl(lang, path), languages };
}
