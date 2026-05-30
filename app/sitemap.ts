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

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projekty`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...projectSlugs.map((slug) => ({
      url: `${baseUrl}/projekty/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
