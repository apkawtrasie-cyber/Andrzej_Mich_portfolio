import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Icemania | Andrzej Mich",
  description:
    "Nowoczesna, wielojęzyczna aplikacja webowa dla lodziarni rzemieślniczej. Pełne menu, zamówienia online i zaawansowane animacje GSAP.",
  keywords: [
    "Icemania",
    "lodziarnia",
    "aplikacja webowa",
    "e-commerce",
    "Andrzej Mich",
    "Next.js",
    "React",
    "GSAP",
    "TypeScript",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "Icemania | Andrzej Mich",
    description:
      "Nowoczesna, wielojęzyczna aplikacja webowa dla lodziarni rzemieślniczej. Pełne menu, zamówienia online i zaawansowane animacje GSAP.",
    url: "https://andrzejmich.ch/projekty/icemania",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/icemania.andrzejmich.jpg",
        width: 1200,
        height: 630,
        alt: "Icemania Projekt",
      },
    ],
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Icemania | Andrzej Mich",
    description:
      "Nowoczesna, wielojęzyczna aplikacja webowa dla lodziarni rzemieślniczej. Pełne menu, zamówienia online i zaawansowane animacje GSAP.",
    images: ["/icemania.andrzejmich.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/icemania",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/icemania") };
}

export default function IcemaniaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
