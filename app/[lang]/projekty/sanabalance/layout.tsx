import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "SanaBalance.ch – Platforma Masażu Terapeutycznego",
  description:
    "Kompleksowa platforma rezerwacyjna dla praktyki masażu terapeutycznego z architekturą monorepo, panelem administracyjnym i systemem kalendarza. Buchungsplattform für therapeutische Massage mit Monorepo-Architektur.",
  keywords: [
    "SanaBalance",
    "platforma masażu",
    "system rezerwacji masaż",
    "masaż terapeutyczny online",
    "panel administracyjny",
    "monorepo Turborepo",
    "Andrzej Mich",
    "Next.js",
    "Supabase",
    "TypeScript",
    "aplikacja webowa",
    "Massage Buchungsplattform Schweiz",
    "therapeutische Massage App",
    "Monorepo Entwicklung",
    "Supabase App Schweiz",
  ],
  openGraph: {
    title: "SanaBalance.ch – Platforma Masażu Terapeutycznego | Andrzej Mich",
    description:
      "Kompleksowa platforma rezerwacyjna dla praktyki masażu terapeutycznego z architekturą monorepo i panelem administracyjnym.",
    url: "https://andrzejmich.ch/projekty/sanabalance",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/sanbalance.ch.png",
        width: 1200,
        height: 630,
        alt: "SanaBalance.ch – Platforma Masażu | Andrzej Mich",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SanaBalance.ch – Platforma Masażu Terapeutycznego | Andrzej Mich",
    description: "Kompleksowa platforma rezerwacyjna dla masażu terapeutycznego.",
    images: ["/sanbalance.ch.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/sanabalance",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/sanabalance") };
}

export default function SanaBalanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
