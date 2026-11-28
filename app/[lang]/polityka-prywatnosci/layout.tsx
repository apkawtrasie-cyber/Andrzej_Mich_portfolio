import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Polityka Prywatności",
  description:
    "Polityka prywatności strony andrzejmich.ch – informacje o przetwarzaniu danych osobowych. Datenschutzerklärung der Website andrzejmich.ch.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/polityka-prywatnosci",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "polityka-prywatnosci") };
}

export default function PolitykaPrywatnosciLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
