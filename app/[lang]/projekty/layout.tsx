import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";

const titles: Record<string, [string, string]> = {
  pl: ["Realizacje – strony internetowe i aplikacje", "Wybrane projekty: strony WWW, PWA i aplikacje mobilne dla firm w Szwajcarii i Polsce. Next.js, React, Flutter, Supabase."],
  de: ["Referenzen – Websites und Apps", "Ausgewählte Projekte: Websites, PWAs und Mobile Apps für Unternehmen in der Schweiz und Polen. Next.js, React, Flutter, Supabase."],
  en: ["Work – websites and apps", "Selected projects: websites, PWAs and mobile apps for businesses in Switzerland and Poland. Next.js, React, Flutter, Supabase."],
  it: ["Progetti – siti web e app", "Progetti selezionati: siti web, PWA e app mobile per aziende in Svizzera e Polonia. Next.js, React, Flutter, Supabase."],
  fr: ["Réalisations – sites web et applications", "Projets sélectionnés : sites web, PWA et applications mobiles pour des entreprises en Suisse et en Pologne. Next.js, React, Flutter, Supabase."],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const [title, description] = titles[lang] ?? titles.pl;
  return { title, description, alternates: pageAlternates(lang, "projekty") };
}

export default function ProjektyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
