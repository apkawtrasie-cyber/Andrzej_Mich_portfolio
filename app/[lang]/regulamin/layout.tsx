import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const baseMetadata: Metadata = {
  title: "Regulamin",
  description:
    "Regulamin korzystania ze strony andrzejmich.ch – zasady użytkowania i warunki świadczenia usług. Nutzungsbedingungen der Website andrzejmich.ch.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/regulamin",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return { ...baseMetadata, alternates: pageAlternates(lang, "regulamin") };
}

export default function RegulaminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
