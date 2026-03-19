import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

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
  metadataBase: new URL("https://twojadomena.pl"), // Zmień na swoją rzeczywistą domenę
  title: {
    default: "Andrzej Mich – Full-Stack & Mobile Developer",
    template: "%s | Andrzej Mich",
  },
  description:
    "Buduję nowoczesne aplikacje webowe i mobilne. Next.js, React, Flutter – od koncepcji po wdrożenie. 10+ lat doświadczenia.",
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
    "Polska",
  ],
  authors: [{ name: "Andrzej Mich", url: "https://twojadomena.pl" }],
  creator: "Andrzej Mich",
  openGraph: {
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu. Projektuję i wdrażam aplikacje webowe oraz mobilne.",
    url: "https://twojadomena.pl",
    siteName: "Andrzej Mich Portfolio",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu. Projektuję i wdrażam aplikacje webowe oraz mobilne.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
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
  return (
    <html lang="pl" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
