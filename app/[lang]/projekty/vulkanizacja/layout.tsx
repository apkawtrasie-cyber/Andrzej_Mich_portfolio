import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Vulkanizacja Precision | Andrzej Mich",
  description:
    "Profesjonalny serwis ogumienia dla wymagających. Nowoczesna wizytówka z zaawansowanym systemem rezerwacji online.",
  keywords: [
    "Vulkanizacja",
    "serwis ogumienia",
    "system rezerwacji online",
    "Andrzej Mich",
    "Next.js",
    "Supabase",
    "TypeScript",
    "aplikacja webowa",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "Vulkanizacja Precision | Andrzej Mich",
    description:
      "Profesjonalny serwis ogumienia dla wymagających. Nowoczesna wizytówka z zaawansowanym systemem rezerwacji online.",
    url: "https://andrzejmich.ch/projekty/vulkanizacja",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/vulkanizacja.png",
        width: 1200,
        height: 630,
        alt: "Vulkanizacja Precision Projekt",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vulkanizacja Precision | Andrzej Mich",
    description:
      "Profesjonalny serwis ogumienia dla wymagających. Nowoczesna wizytówka z zaawansowanym systemem rezerwacji online.",
    images: ["/vulkanizacja.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/vulkanizacja",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/vulkanizacja") };
}

export default function VulkanizacjaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
