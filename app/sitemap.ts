import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://twojadomena.pl"; // Zmień na swoją rzeczywistą domenę

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // Tutaj możesz dodawać kolejne podstrony w przyszłości, np.:
    // {
    //   url: `${baseUrl}/o-mnie`,
    //   lastModified: new Date(),
    //   changeFrequency: "monthly",
    //   priority: 0.8,
    // },
  ];
}
