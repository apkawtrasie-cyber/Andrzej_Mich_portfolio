import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Portfolio PWA – Next.js Progressive Web App",
  description:
    "Nowoczesna aplikacja PWA zbudowana w Next.js z pełnym wsparciem offline, responsywnym designem i zaawansowanymi animacjami. Moderne PWA-App mit Next.js, Offline-Support und responsivem Design.",
  keywords: [
    "Portfolio PWA",
    "Progressive Web App",
    "Next.js portfolio",
    "aplikacja PWA",
    "Andrzej Mich",
    "web developer",
    "responsywna strona",
    "Framer Motion",
    "TypeScript",
    "Tailwind CSS",
    "PWA Entwicklung",
    "Next.js App",
    "Progressive Web App Schweiz",
  ],
  openGraph: {
    title: "Portfolio PWA – Next.js Progressive Web App | Andrzej Mich",
    description:
      "Nowoczesna aplikacja PWA zbudowana w Next.js z pełnym wsparciem offline i zaawansowanymi animacjami.",
    url: "https://andrzejmich.ch/projekty/portfolio-pwa",
    siteName: "Andrzej Mich Portfolio",
    images: [
      {
        url: "/andrzej_mich_v1.png",
        width: 1200,
        height: 630,
        alt: "Portfolio PWA – Andrzej Mich",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio PWA – Next.js Progressive Web App | Andrzej Mich",
    description: "Nowoczesna aplikacja PWA w Next.js z pełnym wsparciem offline.",
    images: ["/andrzej_mich_v1.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/projekty/portfolio-pwa",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "projekty/portfolio-pwa") };
}

export default function PortfolioPWALayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
