import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regulamin",
  description:
    "Regulamin korzystania ze strony andrzejmich.ch – zasady użytkowania i warunki świadczenia usług. Nutzungsbedingungen der Website andrzejmich.ch.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/regulamin",
  },
};

export default function RegulaminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
