import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://andrzejmich.ch";
  const lastModified = new Date();

  const projectSlugs = [
    "coiffeur",
    "sanabalance",
    "vulkanizacja",
    "garage-customs",
    "pasieka-zloty-nektar",
    "icemania",
    "portfolio-pwa",
    "roomsti",
  ];

  const sectionAnchors = [
    "o-mnie",
    "projekty",
    "umiejetnosci",
    "opinie",
    "kontakt",
  ];

  return [
    // Strona główna
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Sekcje na stronie głównej (kotwice)
    ...sectionAnchors.map((anchor) => ({
      url: `${baseUrl}/#${anchor}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // Strona z listą projektów
    {
      url: `${baseUrl}/projekty`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    // Strony szczegółów projektów
    ...projectSlugs.map((slug) => ({
      url: `${baseUrl}/projekty/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Strony prawne
    {
      url: `${baseUrl}/polityka-prywatnosci`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/regulamin`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
