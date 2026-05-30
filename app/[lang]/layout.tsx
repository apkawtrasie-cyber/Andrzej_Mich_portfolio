import { LanguageProvider } from "@/contexts/LanguageContext";
import { CookieBanner } from "@/components/common/CookieBanner";
import type { Language } from "@/lib/i18n/config";

const locales = ["pl", "de", "en", "it", "fr"];

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const validLang = locales.includes(lang) ? (lang as Language) : ("pl" as Language);

  return (
    <LanguageProvider initialLang={validLang}>
      {children}
      <CookieBanner />
    </LanguageProvider>
  );
}
