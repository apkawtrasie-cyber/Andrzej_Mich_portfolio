import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Pasieka Złoty Nektar | Andrzej Mich",
  description:
    "Nowoczesna, w pełni responsywna strona Landing Page dla rodzinnej pasieki. Premium design z płynnymi animacjami i maksymalną optymalizacją wydajności.",
  keywords: [
    "Pasieka Złoty Nektar",
    "pasieka",
    "miód naturalny",
    "strona internetowa",
    "Andrzej Mich",
    "Vanilla JavaScript",
    "GSAP",
    "Lenis",
    "Landing Page",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "Pasieka Złoty Nektar | Andrzej Mich",
    description:
      "Nowoczesna, w pełni responsywna strona Landing Page dla rodzinnej pasieki. Premium design z płynnymi animacjami i maksymalną optymalizacją wydajności.",
    url: "https://andrzejmich.ch/projekty/pasieka-zloty-nektar",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/pasieka-andrzej-mich.jpg",
        width: 1200,
        height: 630,
        alt: "Pasieka Złoty Nektar Projekt",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pasieka Złoty Nektar | Andrzej Mich",
    description:
      "Nowoczesna, w pełni responsywna strona Landing Page dla rodzinnej pasieki. Premium design z płynnymi animacjami i maksymalną optymalizacją wydajności.",
    images: ["/pasieka-andrzej-mich.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/pasieka-zloty-nektar",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/pasieka-zloty-nektar") };
}

export default function PasiekaZlotyNektarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
