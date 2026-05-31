import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";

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
        url: "https://andrzejmich.ch/portrait-v2.webp",
        width: 1080,
        height: 1500,
        alt: "Andrzej Mich – Full-Stack & Mobile Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu. Projektuję i wdrażam aplikacje webowe oraz mobilne.",
    images: ["https://andrzejmich.ch/portrait-v2.webp"],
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

export default async function RootLayout({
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

  // Person schema – ważne dla Google: wyświetlanie zdjęcia autora obok linków w SERP
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://andrzejmich.ch/#person",
    "name": "Andrzej Mich",
    "givenName": "Andrzej",
    "familyName": "Mich",
    "url": "https://andrzejmich.ch",
    "image": {
      "@type": "ImageObject",
      "url": "https://andrzejmich.ch/portrait-v2.webp",
      "width": 1080,
      "height": 1500,
      "caption": "Andrzej Mich – Full-Stack Developer & Webdesigner"
    },
    "jobTitle": "Full-Stack Developer & Webdesigner",
    "description": "Full-Stack Developer specjalizujący się w Next.js, React, TypeScript. Tworzę nowoczesne, szybkie i zoptymalizowane pod SEO strony internetowe oraz aplikacje webowe.",
    "knowsAbout": ["Next.js", "React", "TypeScript", "Web Development", "SEO", "Tailwind CSS", "Node.js", "Supabase"],
    "sameAs": [
      "https://www.linkedin.com/in/andrzej-mich-549b60184/",
      "https://www.facebook.com/profile.php?id=61584211565810"
    ],
    "worksFor": {
      "@type": "Organization",
      "name": "Andrzej Mich",
      "url": "https://andrzejmich.ch"
    }
  };

  // WebSite schema – pomaga Google rozumieć stronę i zwiększa szansę na sitelinks
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://andrzejmich.ch/#website",
    "url": "https://andrzejmich.ch",
    "name": "Andrzej Mich – Full-Stack Developer Portfolio",
    "description": "Portfolio Andrzeja Micha – Full-Stack Developer specjalizujący się w Next.js, React i TypeScript",
    "publisher": { "@id": "https://andrzejmich.ch/#person" },
    "inLanguage": ["pl", "de", "en", "it", "fr"]
  };

  // ProfessionalService schema z autorem – kompleksowe dane dla Google
  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://andrzejmich.ch/#service",
    "name": "Andrzej Mich – Webdesign & App-Entwicklung",
    "image": "https://andrzejmich.ch/portrait-v2.webp",
    "url": "https://andrzejmich.ch",
    "founder": { "@id": "https://andrzejmich.ch/#person" },
    "areaServed": ["CH", "PL", "DE", "AT"],
    "priceRange": "$$"
  };

  const headersList = await headers();
  const lang = headersList.get('x-lang') || 'pl';

  return (
    <html lang={lang} className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          suppressHydrationWarning
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          suppressHydrationWarning
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
          suppressHydrationWarning
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
          suppressHydrationWarning
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
