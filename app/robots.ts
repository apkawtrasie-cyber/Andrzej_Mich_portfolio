import { MetadataRoute } from "next";

// Boty AI wprost dopuszczone — chcemy, aby ChatGPT, Gemini, Claude, Perplexity i inni
// mogły czytać i polecać stronę. Podsumowanie dla LLM: /llms.txt
const aiBots = [
  "GPTBot", // OpenAI – trening / wyszukiwanie
  "OAI-SearchBot", // ChatGPT Search
  "ChatGPT-User", // ChatGPT przeglądający na żądanie użytkownika
  "Google-Extended", // Gemini / Vertex AI
  "GoogleOther",
  "ClaudeBot", // Anthropic
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckDuckBot",
  "YouBot",
  "MistralAI-User",
  "cohere-ai",
  "Meta-ExternalAgent",
  "Bytespider",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiBots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: "https://andrzejmich.ch/sitemap.xml",
    host: "https://andrzejmich.ch",
  };
}
