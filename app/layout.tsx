import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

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
  authors: [{ name: "Andrzej Mich", url: "https://andrzejmich.ch" }],
  creator: "Andrzej Mich",
  openGraph: {
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu. Projektuję i wdrażam aplikacje webowe oraz mobilne.",
    url: "https://andrzejmich.ch",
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
    index: false,
    follow: false,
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
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
