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
  title: "Andrzej Mich – Full-Stack & Mobile Developer",
  description:
    "Buduję nowoczesne aplikacje webowe i mobilne. Next.js, React, Flutter – od koncepcji po wdrożenie. 10+ lat doświadczenia.",
  keywords: [
    "Next.js",
    "React",
    "Flutter",
    "developer",
    "aplikacje mobilne",
    "strony internetowe",
    "PWA",
    "Polska",
  ],
  authors: [{ name: "Andrzej Mich" }],
  openGraph: {
    title: "Andrzej Mich – Full-Stack & Mobile Developer",
    description: "Nowoczesne rozwiązania dla Twojego biznesu.",
    type: "website",
    locale: "pl_PL",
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
