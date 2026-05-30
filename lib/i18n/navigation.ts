'use client';

import { useParams } from 'next/navigation';

const defaultLocale = 'pl';
const locales = ['pl', 'de', 'en', 'it', 'fr'];

/**
 * Returns a function that prefixes paths with the current locale
 * (except for default locale 'pl' which has no prefix).
 */
export function useLocalizedPath() {
  const params = useParams();
  const lang = (params?.lang as string) || defaultLocale;

  return (path: string): string => {
    // Default locale — no prefix
    if (lang === defaultLocale) return path;
    // Hash-only paths (e.g. "#kontakt") — keep relative
    if (path.startsWith('#')) return path;

    // Split path and hash
    const hashIndex = path.indexOf('#');
    const pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
    const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';

    const prefix = `/${lang}`;
    const localizedPath = pathname === '/' ? prefix : `${prefix}${pathname}`;
    return `${localizedPath}${hash}`;
  };
}

/**
 * Check if a pathname represents a home page (with or without locale prefix).
 */
export function isHomePage(pathname: string): boolean {
  if (pathname === '/') return true;
  return locales.some((l) => pathname === `/${l}` || pathname === `/${l}/`);
}

export { locales, defaultLocale };
