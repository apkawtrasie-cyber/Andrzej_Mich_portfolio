import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['pl', 'de', 'en', 'it', 'fr'];
const defaultLocale = 'pl';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, API routes, Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname === '/favicon.ico' ||
    /\.(.*)$/.test(pathname) // any file extension
  ) {
    return NextResponse.next();
  }

  // If URL starts with /pl → redirect to canonical path without /pl (default locale has no prefix)
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const newPath = pathname.replace(new RegExp(`^/${defaultLocale}`), '') || '/';
    const url = request.nextUrl.clone();
    url.pathname = newPath;
    return NextResponse.redirect(url);
  }

  // Check if pathname already starts with a supported locale
  const pathnameLocale = locales.find(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameLocale) {
    // Valid non-default locale in URL — set header and pass through
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-lang', pathnameLocale);
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  }

  // No locale prefix → rewrite internally to /pl/... (default locale)
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-lang', defaultLocale);

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url, {
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
