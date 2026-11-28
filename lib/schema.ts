import { SITE_URL, localeUrl } from "./seo";
import { home } from "./i18n/home";
import type { Language } from "./i18n/config";

const PERSON_ID = `${SITE_URL}/#person`;
const SERVICE_ID = `${SITE_URL}/#service`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Unterwiesstrasse 41",
  postalCode: "8630",
  addressLocality: "Rüti ZH",
  addressRegion: "ZH",
  addressCountry: "CH",
};

const services = [
  "Webdesign & Website-Entwicklung",
  "Progressive Web Apps (PWA)",
  "Mobile Apps (Flutter, React Native, Kotlin, Swift)",
  "Suchmaschinenoptimierung (SEO)",
  "Google-Unternehmensprofil (Google Business Profile)",
  "SEO-Texte & Blog-Content",
];

/** Graf JSON-LD dla całej witryny: Person + WebSite + ProfessionalService (LocalBusiness). */
export function siteGraph(lang: Language) {
  const c = home[lang].meta;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Andrzej Mich",
        givenName: "Andrzej",
        familyName: "Mich",
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/portrait-v2.webp`,
          width: 1080,
          height: 1500,
          caption: "Andrzej Mich – Full-Stack & Mobile Developer",
        },
        jobTitle: "Full-Stack & Mobile Developer",
        description: c.description,
        email: "mailto:andrzejmich2@gmail.com",
        telephone: "+41782067379",
        address: ADDRESS,
        homeLocation: { "@type": "Place", name: "Rüti ZH, Schweiz" },
        nationality: { "@type": "Country", name: "Poland" },
        knowsLanguage: ["pl", "de", "en"],
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Flutter",
          "Kotlin",
          "Swift",
          "Progressive Web Apps",
          "Supabase",
          "Firebase",
          "SEO",
          "Webentwicklung",
          "Mobile App Development",
        ],
        sameAs: [
          "https://www.linkedin.com/in/andrzej-mich-549b60184/",
          "https://www.facebook.com/profile.php?id=61584211565810",
        ],
        worksFor: { "@id": SERVICE_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Andrzej Mich",
        description: c.description,
        publisher: { "@id": PERSON_ID },
        inLanguage: ["pl", "de", "en", "it", "fr"],
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": SERVICE_ID,
        name: "Andrzej Mich – Webentwicklung & App-Entwicklung",
        alternateName: "Andrzej Mich – Strony internetowe i aplikacje mobilne",
        url: SITE_URL,
        image: `${SITE_URL}/portrait-v2.webp`,
        logo: `${SITE_URL}/logo_andrzej_mich.svg`,
        description: c.description,
        email: "andrzejmich2@gmail.com",
        telephone: "+41782067379",
        address: ADDRESS,
        geo: { "@type": "GeoCoordinates", latitude: 47.2588, longitude: 8.8156 },
        founder: { "@id": PERSON_ID },
        priceRange: "$$",
        availableLanguage: ["pl", "de", "en"],
        areaServed: [
          { "@type": "Country", name: "Switzerland" },
          { "@type": "Country", name: "Poland" },
          { "@type": "State", name: "Zürich" },
          { "@type": "City", name: "Zürich" },
          { "@type": "City", name: "Rapperswil-Jona" },
          { "@type": "City", name: "Winterthur" },
          { "@type": "City", name: "Warszawa" },
          { "@type": "City", name: "Kraków" },
        ],
        knowsAbout: ["Next.js", "React", "Flutter", "PWA", "SEO"],
        sameAs: [
          "https://www.linkedin.com/in/andrzej-mich-549b60184/",
          "https://www.facebook.com/profile.php?id=61584211565810",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name, provider: { "@id": SERVICE_ID } },
          })),
        },
        // Opinie klientów (treść widoczna na stronie)
        review: [
          {
            "@type": "Review",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            author: { "@type": "Organization", name: "SanaBalance", url: "https://sanabalance.ch" },
            reviewBody:
              "Professionelles Webdesign und super Betreuung! Unsere Wünsche wurden perfekt umgesetzt, die Google-Indexierung lief reibungslos und die Website sieht auf allen Geräten top aus. Sehr zu empfehlen!",
          },
          {
            "@type": "Review",
            reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
            author: { "@type": "Organization", name: "Santec Group GmbH", url: "https://santecgroup.ch" },
            reviewBody:
              "Top Service von A bis Z! Wir brauchten dringend einen modernen Webauftritt für die Santec Group und die Umsetzung erfolgte unglaublich schnell. Die neue Homepage sieht nicht nur super aus, sondern ist auch technisch perfekt optimiert (inkl. der neuen Google-Indexierung). Vielen Dank für die schnelle und professionelle Umsetzung!",
          },
        ],
      },
    ],
  };
}

/** FAQPage dla strony głównej — treść identyczna z widoczną sekcją FAQ. */
export function faqSchema(lang: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${localeUrl(lang)}#faq`,
    inLanguage: lang,
    mainEntity: home[lang].faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
