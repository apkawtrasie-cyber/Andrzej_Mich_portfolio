import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Garage Customs | Andrzej Mich",
  description:
    "Nowoczesna i dynamiczna strona internetowa dla warsztatu samochodowego. Płynne animacje, pełna responsywność i zoptymalizowany interfejs.",
  keywords: [
    "Garage Customs",
    "warsztat samochodowy",
    "strona internetowa",
    "Andrzej Mich",
    "Next.js",
    "React",
    "Framer Motion",
    "TypeScript",
    "aplikacja webowa",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "Garage Customs | Andrzej Mich",
    description:
      "Nowoczesna i dynamiczna strona internetowa dla warsztatu samochodowego. Płynne animacje, pełna responsywność i zoptymalizowany interfejs.",
    url: "https://andrzejmich.ch/projekty/garage-customs",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/garage-customs.jpg",
        width: 1200,
        height: 630,
        alt: "Garage Customs Projekt",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garage Customs | Andrzej Mich",
    description:
      "Nowoczesna i dynamiczna strona internetowa dla warsztatu samochodowego. Płynne animacje, pełna responsywność i zoptymalizowany interfejs.",
    images: ["/garage-customs.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/garage-customs",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/garage-customs") };
}

export default function GarageCustomsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
