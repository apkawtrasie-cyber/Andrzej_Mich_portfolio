import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Santec Group – Sanierung & Gebäudetechnik | Andrzej Mich",
  description:
    "Profesjonalny serwis korporacyjny dla szwajcarskiej firmy Santec Group GmbH – sanacja azbestu, materiałów niebezpiecznych i technika budynkowa. Next.js, pełna optymalizacja SEO, 4 wersje językowe.",
  keywords: [
    "Santec Group",
    "Sanierung Schweiz",
    "Asbestsanierung",
    "Gebäudetechnik",
    "Schadstoffsanierung",
    "strona korporacyjna Next.js",
    "Next.js SEO",
    "wielojęzyczna strona",
    "Andrzej Mich",
    "TypeScript",
    "Tailwind CSS",
    "Lighthouse 100",
    "Schweizer Webdesign",
    "Corporate Website",
    "santecgroup.ch",
  ],
  openGraph: {
    title: "Santec Group – Sanierung & Gebäudetechnik | Andrzej Mich",
    description:
      "Profesjonalny serwis korporacyjny dla szwajcarskiej firmy Santec Group GmbH zbudowany w Next.js z pełną optymalizacją SEO.",
    url: "https://andrzejmich.ch/projekty/santec-group",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/web-andrzej-mich-santec-group.webp",
        width: 1625,
        height: 1000,
        alt: "Santec Group – Sanierung & Gebäudetechnik | Andrzej Mich",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santec Group – Sanierung & Gebäudetechnik | Andrzej Mich",
    description: "Profesjonalny serwis korporacyjny zbudowany w Next.js z pełną optymalizacją SEO.",
    images: ["/web-andrzej-mich-santec-group.webp"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/santec-group",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/santec-group") };
}

export default function SantecGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
