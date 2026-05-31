import { MetadataRoute } from "next";

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://andrzejmich.ch";
  const lastModified = new Date();

  // pl jest domyślny — bez prefiksu URL
  const languages = ["pl", "de", "en", "it", "fr"] as const;
  const defaultLang = "pl";

  type Route = {
    path: string; // bez wiodącego slasha dla podstron, "" dla home
    changeFrequency: ChangeFreq;
    priority: number;
  };

  const routes: Route[] = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "projekty", changeFrequency: "weekly", priority: 0.9 },
    { path: "projekty/santec-group", changeFrequency: "monthly", priority: 0.85 },
    { path: "projekty/coiffeur", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/sanabalance", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/vulkanizacja", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/garage-customs", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/pasieka-zloty-nektar", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/icemania", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/portfolio-pwa", changeFrequency: "monthly", priority: 0.8 },
    { path: "projekty/roomsti", changeFrequency: "monthly", priority: 0.8 },
    { path: "polityka-prywatnosci", changeFrequency: "yearly", priority: 0.3 },
    { path: "regulamin", changeFrequency: "yearly", priority: 0.3 },
  ];

  // Buduje pełny URL dla danej kombinacji języka i ścieżki
  const buildUrl = (lang: string, path: string): string => {
    const langSegment = lang === defaultLang ? "" : `/${lang}`;
    const pathSegment = path ? `/${path}` : "";
    const result = `${baseUrl}${langSegment}${pathSegment}`;
    // Strona główna PL: brak ścieżki, brak prefiksu — zwracamy baseUrl bez slasha
    return result || baseUrl;
  };

  // Buduje obiekt alternates.languages dla danej ścieżki
  const buildAlternates = (path: string): Record<string, string> => {
    const alternates: Record<string, string> = {};
    for (const lang of languages) {
      alternates[lang] = buildUrl(lang, path);
    }
    // x-default — wersja domyślna dla nieobsługiwanych języków
    alternates["x-default"] = buildUrl(defaultLang, path);
    return alternates;
  };

  // Generuje 5 wpisów (po jednym na język) dla każdej ścieżki
  const entries: MetadataRoute.Sitemap = [];
  for (const route of routes) {
    for (const lang of languages) {
      entries.push({
        url: buildUrl(lang, route.path),
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: buildAlternates(route.path),
        },
      });
    }
  }

  return entries;
}
