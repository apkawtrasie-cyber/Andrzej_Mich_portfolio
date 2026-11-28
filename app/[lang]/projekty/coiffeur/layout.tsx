import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Coiffeur – Strona Salonu Fryzjerskiego",
  description:
    "Elegancka strona internetowa dla salonu fryzjerskiego z zaawansowanym systemem rezerwacji opartym na Supabase. Elegante Website für einen Friseursalon mit fortschrittlichem Buchungssystem.",
  keywords: [
    "Coiffeur",
    "salon fryzjerski strona",
    "strona dla salonu",
    "system rezerwacji online",
    "Supabase rezerwacje",
    "Andrzej Mich",
    "Next.js",
    "React",
    "tworzenie stron dla firm",
    "strona internetowa salon",
    "Friseursalon Website",
    "Coiffeur Webseite Schweiz",
    "Online-Buchungssystem Friseur",
    "Webentwicklung Salon",
  ],
  openGraph: {
    title: "Coiffeur – Strona Salonu Fryzjerskiego | Andrzej Mich",
    description:
      "Elegancka strona dla salonu fryzjerskiego z zaawansowanym systemem rezerwacji opartym na Supabase.",
    url: "https://andrzejmich.ch/projekty/coiffeur",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/coiffeur.png",
        width: 1200,
        height: 630,
        alt: "Coiffeur – Salon Fryzjerski | Andrzej Mich",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coiffeur – Strona Salonu Fryzjerskiego | Andrzej Mich",
    description: "Elegancka strona salonu fryzjerskiego z systemem rezerwacji.",
    images: ["/coiffeur.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/coiffeur",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/coiffeur") };
}

export default function CoiffeurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
