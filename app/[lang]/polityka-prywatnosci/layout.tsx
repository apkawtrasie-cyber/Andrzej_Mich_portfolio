import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Polityka Prywatności",
  description:
    "Polityka prywatności strony andrzejmich.ch – informacje o przetwarzaniu danych osobowych. Datenschutzerklärung der Website andrzejmich.ch.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/polityka-prywatnosci",
  },
};

export default function PolitykaPrywatnosciLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
