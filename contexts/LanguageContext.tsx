"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Language, defaultLanguage } from '@/lib/i18n/config';
import { translations } from '@/lib/i18n/translations';

const locales: Language[] = ['pl', 'de', 'en', 'it', 'fr'];
const urlDefaultLocale: Language = 'pl';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations[Language];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: React.ReactNode;
  initialLang?: Language;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [language, setLanguageState] = useState<Language>(initialLang || defaultLanguage);

  // Sync language with URL param on mount and when initialLang changes
  useEffect(() => {
    if (initialLang && translations[initialLang]) {
      setLanguageState(initialLang);
      localStorage.setItem('language', initialLang);
      document.documentElement.lang = initialLang;
    }
  }, [initialLang]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;

    // Navigate to the new locale URL
    const currentLang = initialLang || urlDefaultLocale;

    let pathWithoutLocale: string;
    if (currentLang === urlDefaultLocale) {
      // Currently no prefix in URL
      pathWithoutLocale = pathname;
    } else {
      // Remove current locale prefix
      pathWithoutLocale = pathname.replace(new RegExp(`^/${currentLang}`), '') || '/';
    }

    // Build new path
    const newPath = lang === urlDefaultLocale
      ? pathWithoutLocale
      : `/${lang}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`;

    router.push(newPath || '/');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
