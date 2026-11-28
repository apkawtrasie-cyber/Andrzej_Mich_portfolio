import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CookieBanner } from "@/components/common/CookieBanner";
import { MotionProvider } from "@/components/common/MotionProvider";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { home } from "@/lib/i18n/home";
import { LOCALES, SITE_URL, localeUrl } from "@/lib/seo";
import { siteGraph } from "@/lib/schema";
import type { Language } from "@/lib/i18n/config";

// Fonty z polskimi znakami (latin-ext) — bez tego ąęłńóśźż spadają na font systemowy.
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
const body = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  weight: ["400", "500"],
});

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export const viewport: Viewport = {
  themeColor: "#F3F0E8",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const l = (LOCALES as readonly string[]).includes(lang) ? (lang as Language) : "pl";
  const c = home[l].meta;
  const ogImage = {
    url: `${SITE_URL}/portrait-v2.webp`,
    width: 1080,
    height: 1500,
    alt: home[l].hero.portraitAlt,
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${c.title} | Andrzej Mich`, template: "%s | Andrzej Mich" },
    description: c.description,
    keywords: c.keywords,
    authors: [{ name: "Andrzej Mich", url: SITE_URL }],
    creator: "Andrzej Mich",
    publisher: "Andrzej Mich",
    applicationName: "Andrzej Mich",
    category: "technology",
    formatDetection: { telephone: true, email: true, address: true },
    icons: {
      icon: "/favicon_andrzej_mich.svg",
      shortcut: "/favicon_andrzej_mich.svg",
      apple: "/favicon_andrzej_mich.svg",
    },
    openGraph: {
      type: "website",
      siteName: "Andrzej Mich",
      locale: c.ogLocale,
      alternateLocale: (LOCALES as readonly string[])
        .filter((x) => x !== l)
        .map((x) => home[x as Language].meta.ogLocale),
      url: localeUrl(l),
      title: `${c.title} | Andrzej Mich`,
      description: c.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${c.title} | Andrzej Mich`,
      description: c.description,
      images: [ogImage.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    // Sygnały lokalne dla wyszukiwarek (rynek szwajcarski: kanton Zurych)
    other: {
      "geo.region": "CH-ZH",
      "geo.placename": "Rüti ZH",
      "geo.position": "47.2588;8.8156",
      ICBM: "47.2588, 8.8156",
    },
    // Wskazówka dla agentów AI (ChatGPT, Gemini, Claude, Perplexity…)
    alternates: {
      types: {
        "text/markdown": [{ url: `${SITE_URL}/llms.txt`, title: "LLM summary" }],
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!(LOCALES as readonly string[]).includes(lang)) notFound();
  const validLang = lang as Language;

  return (
    <html
      lang={validLang}
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph(validLang)) }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <LanguageProvider initialLang={validLang}>
          <MotionProvider>
            <ScrollProgress />
            {children}
            <CookieBanner />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
