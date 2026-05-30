import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { CookieBanner } from "@/components/common/CookieBanner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrzejmich.ch"),
  title: {
    default: "Andrzej Mich – Full-Stack & Mobile Developer",
    template: "%s | Andrzej Mich",
  },
  description:
    "Full-Stack & Mobile Developer – tworzę aplikacje webowe i mobilne. Next.js, React, Flutter. Webentwickler – ich erstelle Web- und Mobile-Apps. 10+ lat doświadczenia / 10+ Jahre Erfahrung.",
  keywords: [
    "Andrzej Mich",
    "Full-Stack Developer",
    "Mobile Developer",
    "Next.js",
    "React",
    "Flutter",
    "tworzenie aplikacji",
    "aplikacje mobilne",
    "strony internetowe",
    "PWA",
    "programista Polska",
    "web developer Szwajcaria",
    "tworzenie stron internetowych",
    "aplikacje webowe",
    "Webentwickler",
    "Webentwicklung Schweiz",
    "App Entwicklung",
    "mobile Apps",
    "Schweiz Developer",
    "Full-Stack Entwickler",
    "React Entwickler",
    "Next.js Entwickler",
    "Flutter Entwickler",
  ],
  authors: [{ name: "Andrzej Mich", url: "https://andrzejmich.ch" }],
  creator: "Andrzej Mich",
  icons: {
    icon: "/favicon_andrzej_mich.svg",
    shortcut: "/favicon_andrzej_mich.svg",
    apple: "/favicon_andrzej_mich.svg",
  },
  openGraph: {
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu. Projektuję i wdrażam aplikacje webowe oraz mobilne.",
    url: "https://andrzejmich.ch",
    siteName: "Andrzej Mich Portfolio",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://andrzejmich.ch/portrait-v2.jpg",
        width: 1200,
        height: 630,
        alt: "Andrzej Mich – Full-Stack & Mobile Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu. Projektuję i wdrażam aplikacje webowe oraz mobilne.",
    images: ["https://andrzejmich.ch/portrait-v2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Webdesign & App-Entwicklung Freelance",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5",
      "bestRating": "5",
      "reviewCount": "2"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Organization",
          "name": "SanaBalance",
          "url": "https://sanabalance.ch"
        },
        "reviewBody": "Professionelles Webdesign und super Betreuung! Unsere Wünsche wurden perfekt umgesetzt, die Google-Indexierung lief reibungslos und die Website sieht auf allen Geräten top aus. Sehr zu empfehlen!"
      },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "author": {
          "@type": "Organization",
          "name": "Santec Group GmbH",
          "url": "https://santecgroup.ch"
        },
        "reviewBody": "Top Service von A bis Z! Wir brauchten dringend einen modernen Webauftritt für die Santec Group und die Umsetzung erfolgte unglaublich schnell. Die neue Homepage sieht nicht nur super aus, sondern ist auch technisch perfekt optimiert (inkl. der neuen Google-Indexierung). Vielen Dank für die schnelle und professionelle Umsetzung!"
      }
    ]
  };

  return (
    <html lang="pl" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <LanguageProvider>
          {children}
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
