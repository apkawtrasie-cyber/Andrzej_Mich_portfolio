import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Roomsti – Platforma Wynajmu Pokoi",
  description:
    "Zaawansowana platforma do wynajmu pokoi i mieszkań z systemem rezerwacji online i zarządzaniem ogłoszeniami. Fortschrittliche Zimmer- und Wohnungsvermietungsplattform mit Online-Buchungssystem.",
  keywords: [
    "Roomsti",
    "platforma wynajmu",
    "wynajem pokoi",
    "wynajem mieszkań",
    "system rezerwacji",
    "Andrzej Mich",
    "Next.js aplikacja",
    "React platforma",
    "Supabase",
    "TypeScript",
    "aplikacja webowa",
    "Zimmervermietung",
    "Wohnungsvermietung Schweiz",
    "Buchungssystem",
    "React App Entwicklung",
  ],
  openGraph: {
    title: "Roomsti – Platforma Wynajmu Pokoi | Andrzej Mich",
    description:
      "Zaawansowana platforma do wynajmu pokoi i mieszkań z systemem rezerwacji online.",
    url: "https://andrzejmich.ch/projekty/roomsti",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/roomsti.png",
        width: 1200,
        height: 630,
        alt: "Roomsti – Platforma Wynajmu | Andrzej Mich",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roomsti – Platforma Wynajmu Pokoi | Andrzej Mich",
    description: "Zaawansowana platforma wynajmu pokoi z systemem rezerwacji.",
    images: ["/roomsti.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/roomsti",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/roomsti") };
}

export default function RomstiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
