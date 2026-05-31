import { Language } from './config';

export const translations = {
  pl: {
    nav: {
      home: 'Start',
      about: 'O mnie',
      skills: 'Umiejętności',
      projects: 'Projekty',
      testimonials: 'Opinie',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Full-Stack & Mobile Developer',
      heading1: 'Nowoczesne',
      heading2: 'rozwiązania',
      heading3: 'dla Twojego',
      heading4: 'biznesu.',
      description: 'Projektuję i wdrażam aplikacje webowe oraz mobilne, które realnie napędzają Twój biznes. Od startupu po enterprise – zawsze na czas i zgodnie z budżetem.',
      cta: 'Zobacz projekty',
      ctaContact: 'Skontaktuj się',
      stats: {
        experience: 'Lat doświadczenia',
        projects: 'Ukończonych projektów',
        clients: 'Zadowolonych klientów',
      },
      techBars: {
        webApps: 'Web Apps',
        mobileNative: 'Mobile Native',
        uiuxDesign: 'UI/UX Design',
        backendApi: 'Backend API',
      }
    },
    about: {
      label: 'O mnie',
      title: 'Doświadczenie budowane przez dekadę.',
      description: 'Specjalizuję się w tworzeniu zaawansowanych ekosystemów cyfrowych. Moje podejście łączy rygor inżynierski z elastycznością nowoczesnych frameworków. Każdy projekt traktuję jako unikalną architekturę, która musi być skalowalna, szybka i przede wszystkim użyteczna.',
      features: {
        timeliness: {
          title: 'Terminowość',
          description: 'Pracuję w oparciu o jasne kamienie milowe, gwarantując dostarczenie produktu na czas.',
        },
        professionalism: {
          title: 'Profesjonalizm',
          description: 'Czysty kod i dokumentacja to standard, nie opcja. Twoja aplikacja będzie łatwa w utrzymaniu.',
        },
        communication: {
          title: 'Komunikacja',
          description: 'Regularne raporty i szybki kontakt przez cały czas trwania projektu.',
        },
        scalability: {
          title: 'Skalowalność',
          description: 'Architektury gotowe na wzrost. Twój produkt będzie działać na każdą skalę.',
        },
      },
    },
    skills: {
      label: 'Co oferuję',
      title: 'Możliwości.',
      description: 'Kompleksowe wsparcie od koncepcji po wdrożenie na rynki globalne.',
      services: {
        websites: {
          title: 'Strony Internetowe',
          description: 'Od landing page po rozbudowane portale korporacyjne. Optymalizacja SEO i szybkość ładowania to mój priorytet.',
        },
        pwa: {
          title: 'Progressive Web Apps',
          description: 'Rozwiązania Progressive Web Apps, które działają offline i dają uczucie natywnej aplikacji w przeglądarce.',
        },
        hybrid: {
          title: 'Aplikacje Hybrydowe',
          description: 'Jeden kod dla iOS i Android przy użyciu Flutter lub React Native. Oszczędność czasu i budżetu.',
        },
        native: {
          title: 'Aplikacje Natywne',
          description: 'Najwyższa wydajność i pełne wykorzystanie możliwości sprzętowych urządzenia. Android (Kotlin) & iOS (Swift).',
        },
        googleBusiness: {
          title: 'Wizytówka Google',
          description: 'Profesjonalne zakładanie i optymalizacja Profilu Firmy w Google Maps. Zwiększ widoczność lokalną i zdobywaj klientów z wyszukiwania.',
        },
        content: {
          title: 'Treści i Blogi',
          description: 'Pisanie artykułów blogowych i treści SEO. Buduj autorytet w branży i ściągaj ruch organiczny z wyszukiwarek.',
        },
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'Moje Projekty.',
      description: 'Wybrane realizacje, które przyniosły klientom wymierny wzrost sprzedaży i efektywności operacyjnej.',
      viewDemo: 'Zobacz Live Demo',
      demoSoon: 'Demo dostępne wkrótce',
      backToProjects: 'Powrót do projektów',
      keyFeatures: 'Kluczowe Funkcjonalności',
      techStack: 'Stack Technologiczny',
      aboutProject: 'O Projekcie',
      seeMore: 'Zobacz więcej projektów',
      allProjectsTitle: 'Wszystkie Projekty',
      allProjectsDescription: 'Poznaj pełne portfolio moich realizacji i projektów.',
      cards: {
        santecGroup: {
          title: 'Santec Group – Sanierung & Gebäudetechnik',
          description: 'Profesjonalny serwis korporacyjny dla szwajcarskiej firmy z branży sanacji i techniki budynkowej. Next.js, maksymalna optymalizacja SEO i błyskawiczna aktualizacja treści.',
          detailPage: {
            fullDescription: 'Profesjonalny serwis korporacyjny dla Santec Group GmbH – szwajcarskiej firmy specjalizującej się w sanacji azbestu, materiałów niebezpiecznych oraz technice budynkowej. Strona zbudowana w Next.js z pełną optymalizacją SEO, błyskawicznym ładowaniem i 4 wersjami językowymi (DE/FR/IT/EN).',
            features: [
              { title: 'Next.js 16 & TypeScript', description: 'Najnowszy stack technologiczny zapewniający maksymalną wydajność, bezpieczeństwo typów i łatwe utrzymanie kodu' },
              { title: 'Optymalizacja SEO', description: 'Pełna optymalizacja techniczna: hreflang, sitemap.xml, structured data, semantyczny HTML – wysokie pozycje w Google' },
              { title: 'Błyskawiczne Aktualizacje', description: 'Architektura umożliwiająca aktualizację treści w kilka sekund – zmiany na produkcji w czasie rzeczywistym' },
              { title: 'Wielojęzyczność', description: '4 języki (DE, FR, IT, EN) z dedykowanymi URL-ami i pełnym hreflang dla SEO międzynarodowego' },
              { title: 'Responsywny Design', description: 'Pixel-perfect na wszystkich urządzeniach: desktop, tablet, mobile – z naciskiem na UX' },
              { title: 'Performance 100/100', description: 'Lighthouse score 100/100 – Core Web Vitals, lazy loading obrazów, optymalizacja fontów i CSS' }
            ],
            aboutProject: [
              'Santec Group to profesjonalna strona korporacyjna dla szwajcarskiej firmy z branży sanacji azbestu i techniki budynkowej. Projekt wymagał stworzenia nowoczesnego, godnego zaufania serwisu, który prezentuje firmę jako lidera w swojej branży.',
              'Strona została zbudowana w Next.js 16 z wykorzystaniem App Router i Server Components, co zapewnia błyskawiczne ładowanie i doskonałe SEO. TypeScript gwarantuje bezpieczeństwo typów, a Tailwind CSS pozwala na szybkie i spójne stylowanie.',
              'Pełna optymalizacja SEO obejmuje: hreflang dla 4 języków, dynamiczną sitemap.xml, structured data (JSON-LD), semantyczny HTML, optymalizację Core Web Vitals oraz zaawansowane meta tagi. Architektura umożliwia błyskawiczne aktualizacje treści.',
              'Strona uzyskuje 100/100 punktów w Lighthouse i zapewnia natychmiastowe ładowanie dzięki optymalizacji obrazów (WebP), lazy loading i wykorzystaniu Vercel Edge Network. Pełna responsywność i pixel-perfect design na wszystkich urządzeniach.'
            ]
          }
        },
        portfolioPwa: {
          title: 'Portfolio PWA',
          description: 'Nowoczesna aplikacja Progressive Web App z pełnym wsparciem offline, responsywnym designem i zaawansowanymi animacjami.',
          detailPage: {
            fullDescription: 'Nowoczesna aplikacja Progressive Web App stworzona z wykorzystaniem najnowszych technologii webowych. Projekt charakteryzuje się pełnym wsparciem offline, responsywnym designem dostosowanym do wszystkich urządzeń oraz zaawansowanymi animacjami zapewniającymi płynne doświadczenie użytkownika.',
            features: [
              {
                title: 'Progressive Web App',
                description: 'Pełne wsparcie dla PWA z możliwością instalacji na urządzeniach mobilnych i desktopowych'
              },
              {
                title: 'Wysoka Wydajność',
                description: 'Optymalizacja pod kątem Core Web Vitals i szybkiego ładowania strony'
              },
              {
                title: 'Nowoczesny Stack',
                description: 'Wykorzystanie najnowszych technologii Next.js 16 i TypeScript dla maksymalnej wydajności'
              },
              {
                title: 'SEO Optimized',
                description: 'Pełna optymalizacja SEO z metadanymi, sitemap i robots.txt'
              }
            ],
            aboutProject: [
              'Portfolio PWA to nowoczesna aplikacja webowa zaprojektowana z myślą o maksymalnej wydajności i doskonałym doświadczeniu użytkownika. Wykorzystując najnowsze możliwości Progressive Web Apps, aplikacja oferuje natywne doświadczenie na wszystkich platformach.',
              'Projekt został zbudowany w oparciu o Next.js 16 z wykorzystaniem App Router, co zapewnia server-side rendering, optymalizację obrazów i automatyczne code splitting. TypeScript gwarantuje bezpieczeństwo typów i lepszą jakość kodu.',
              'Interfejs użytkownika został zaprojektowany z wykorzystaniem Tailwind CSS i Framer Motion, co pozwoliło na stworzenie responsywnego designu z płynnymi animacjami. Aplikacja jest w pełni zoptymalizowana pod kątem SEO z kompletnymi metadanymi, sitemap i robots.txt.',
              'Projekt jest hostowany na platformie Vercel, co zapewnia błyskawiczne wdrożenia, globalny CDN i automatyczne skalowanie. Całość jest zarządzana przez Git, co umożliwia pełną kontrolę wersji i łatwą współpracę.'
            ]
          }
        },
        roomsti: {
          title: 'Roomsti – Platforma Edukacyjna',
          description: 'Kompleksowa platforma do nauki języków obcych z interaktywnym systemem quizów, zarządzaniem postępami i zaawansowaną gamifikacją.',
          detailPage: {
            fullDescription: 'Kompleksowa platforma edukacyjna do nauki języków obcych, oferująca interaktywny system quizów, zaawansowane zarządzanie postępami i motywującą gamifikację. Projekt łączy nowoczesne technologie webowe z intuicyjnym interfejsem użytkownika.',
            features: [
              {
                title: 'Interaktywne Quizy',
                description: 'System quizów z różnymi typami pytań, natychmiastowym feedbackiem i szczegółowymi wyjaśnieniami'
              },
              {
                title: 'Gamifikacja',
                description: 'System punktów, osiągnięć i rankingów motywujący do regularnej nauki'
              },
              {
                title: 'Śledzenie Postępów',
                description: 'Zaawansowane statystyki i wykresy pokazujące postępy w nauce'
              },
              {
                title: 'Zarządzanie Użytkownikami',
                description: 'Pełny system autentykacji i zarządzania profilami użytkowników'
              },
              {
                title: 'Progressive Web App',
                description: 'Możliwość instalacji jako aplikacja mobilna z pełnym wsparciem offline'
              },
              {
                title: 'Wielojęzyczność',
                description: 'Wsparcie dla nauki różnych języków obcych z elastycznym systemem kategorii'
              }
            ],
            aboutProject: [
              'Roomsti to zaawansowana platforma edukacyjna zaprojektowana specjalnie do nauki języków obcych. Aplikacja wykorzystuje nowoczesne podejście do edukacji, łącząc interaktywne quizy z elementami gamifikacji, co znacząco zwiększa motywację i efektywność nauki.',
              'Platforma została zbudowana w oparciu o React i Firebase, co zapewnia responsywny interfejs użytkownika i niezawodne przechowywanie danych w czasie rzeczywistym. Material-UI dostarcza spójny i profesjonalny design system, a Firebase Authentication zapewnia bezpieczne zarządzanie użytkownikami.',
              'System quizów oferuje różnorodne typy pytań, natychmiastowy feedback i szczegółowe wyjaśnienia błędnych odpowiedzi. Zaawansowane statystyki pozwalają użytkownikom śledzić swoje postępy, identyfikować obszary wymagające poprawy i mierzyć efektywność nauki.',
              'Jako Progressive Web App, Roomsti może być zainstalowana na urządzeniach mobilnych i desktopowych, oferując natywne doświadczenie z pełnym wsparciem offline. Projekt jest hostowany na Firebase Hosting, co gwarantuje wysoką dostępność i szybkie ładowanie na całym świecie.'
            ]
          }
        },
        coiffeur: {
          title: 'Coiffeur – Salon Fryzjerski',
          description: 'Elegancka strona dla salonu fryzjerskiego z zaawansowanym systemem rezerwacji opartym na bazie danych Supabase, stworzonym na specjalne zamówienie.',
          detailPage: {
            fullDescription: 'Elegancka i nowoczesna strona internetowa dla salonu fryzjerskiego obsługującego zarówno klientów damskich jak i męskich. Projekt łączy profesjonalny design z funkcjonalnością, oferując system rezerwacji online i pełną prezentację usług.',
            features: [
              { title: 'Prezentacja Usług', description: 'Profesjonalna galeria usług fryzjerskich dla klientów damskich i męskich z cenami i opisami' },
              { title: 'System Rezerwacji', description: 'Intuicyjny system rezerwacji wizyt online z kalendarzem dostępności' },
              { title: 'Obsługa Klientów', description: 'Dedykowane sekcje dla klientów damskich i męskich z dostosowaną ofertą' },
              { title: 'Elegancki Design', description: 'Nowoczesny i elegancki interfejs użytkownika odzwierciedlający charakter salonu' },
              { title: 'Responsywność', description: 'Pełna responsywność zapewniająca doskonałe doświadczenie na wszystkich urządzeniach' },
              { title: 'Optymalizacja SEO', description: 'Zaawansowana optymalizacja SEO dla lepszej widoczności w wyszukiwarkach' }
            ],
            aboutProject: [
              'Projekt Coiffeur to kompleksowa strona internetowa stworzona dla profesjonalnego salonu fryzjerskiego. Aplikacja została zaprojektowana z myślą o eleganckiej prezentacji usług i ułatwieniu procesu rezerwacji wizyt dla klientów.',
              'Strona została zbudowana w oparciu o Next.js i React, co zapewnia szybkie ładowanie i płynną nawigację. System rezerwacji został zintegrowany z bazą danych Supabase, umożliwiając zarządzanie dostępnością terminów w czasie rzeczywistym i automatyczne potwierdzenia rezerwacji.',
              'Design strony został starannie dopracowany z wykorzystaniem Tailwind CSS, tworząc elegancki i profesjonalny wygląd odpowiadający charakterowi salonu. Responsywny layout zapewnia doskonałe doświadczenie użytkownika zarówno na urządzeniach mobilnych, jak i desktopowych.',
              'Projekt zawiera dedykowane sekcje dla usług damskich i męskich, galerię prac, cennik oraz formularz kontaktowy. Zaawansowana optymalizacja SEO pomaga w zwiększeniu widoczności salonu w lokalnych wynikach wyszukiwania.'
            ]
          }
        },
        sanabalance: {
          title: 'SanaBalance.ch – Platforma Masażu',
          description: 'Nowoczesna platforma rezerwacyjna dla praktyki masażu terapeutycznego z architekturą monorepo, panelem administracyjnym i zaawansowanym systemem kalendarza.',
          detailPage: {
            fullDescription: 'Kompleksowa platforma rezerwacyjna stworzona dla praktyki masażu terapeutycznego SanaBalance.ch. Projekt wykorzystuje architekturę monorepo z Turborepo, oferując oddzielne aplikacje dla klientów i administratorów oraz zaawansowany system zarządzania rezerwacjami.',
            features: [
              { title: 'Zaawansowany System Rezerwacji', description: 'Pełny flow rezerwacji z wyborem usługi, daty, czasu i automatyczną autentykacją użytkownika' },
              { title: 'Panel Administracyjny', description: 'Chroniony panel do zarządzania terminami, dostępnością, usługami i profilami użytkowników' },
              { title: 'Architektura Monorepo', description: 'Turborepo z oddzielnymi aplikacjami (web, admin) i współdzielonymi pakietami (UI, core)' },
              { title: 'Zarządzanie Użytkownikami', description: 'System autentykacji użytkowników z bezpiecznym zarządzaniem dostępem' },
              { title: 'Responsywny Design', description: 'Elegancki design system z paletą Sana Balance (Cream, Beige, Brown, Gold)' },
              { title: 'Wysoka Wydajność', description: 'Server-Side Rendering, optymalizacja obrazów i współdzielone komponenty UI' }
            ],
            aboutProject: [
              'SanaBalance.ch to zaawansowana platforma rezerwacyjna zaprojektowana specjalnie dla praktyki masażu terapeutycznego. Projekt wykorzystuje nowoczesną architekturę monorepo z Turborepo, co pozwala na efektywne zarządzanie wieloma aplikacjami i współdzielonymi pakietami w jednym repozytorium.',
              'Platforma składa się z dwóch głównych aplikacji: aplikacji webowej dla klientów oraz panelu administracyjnego dla właściciela praktyki. Obie aplikacje współdzielą wspólne komponenty UI i logikę biznesową, co zapewnia spójność i ułatwia rozwój. System rezerwacji został zintegrowany z Supabase, oferując zarządzanie terminami w czasie rzeczywistym.',
              'Design platformy został starannie dopracowany z wykorzystaniem dedykowanej palety kolorów Sana Balance (Cream, Beige, Brown, Gold), tworząc elegancki i kojący wygląd odpowiadający charakterowi praktyki masażu. Wykorzystanie Tailwind CSS i Radix UI zapewnia responsywność i dostępność na wszystkich urządzeniach.',
              'Projekt wykorzystuje najnowsze technologie: Next.js 16 z App Router, TypeScript dla bezpieczeństwa typów, TanStack Query dla zarządzania stanem serwera oraz Supabase jako backend. Architektura monorepo z Turborepo umożliwia szybkie buildy i efektywne współdzielenie kodu między aplikacjami.'
            ]
          }
        },
        vulkanizacja: {
          title: 'Vulkanizacja Precision',
          description: 'Profesjonalny serwis ogumienia dla wymagających. Nowoczesna wizytówka z zaawansowanym systemem rezerwacji online.',
          detailPage: {
            fullDescription: 'Profesjonalna strona internetowa dla serwisu ogumienia "Vulkanizacja Precision". Projekt został stworzony z myślą o klientach wymagających najwyższej jakości usług. Serwis oferuje intuicyjny system rezerwacji online, ułatwiający umawianie wizyt na usługi takie jak kalibracja, wyważanie i dobór opon na poziomie inżynieryjnym.',
            features: [
              { title: 'System Rezerwacji', description: 'Zintegrowany system rezerwacji online pozwalający na łatwe i szybkie umawianie wizyt' },
              { title: 'Prezentacja Oferty', description: 'Szczegółowy opis usług w tym kalibracji, wyważania i doboru opon' },
              { title: 'Cennik Usług', description: 'Przejrzysty i łatwy w nawigacji cennik oferowanych usług wulkanizacyjnych' },
              { title: 'Responsywność', description: 'Pełne dostosowanie do urządzeń mobilnych dla wygody klientów w trasie' },
              { title: 'Tryb Ciemny/Jasny', description: 'Wbudowana obsługa motywów light/dark dostosowująca się do preferencji użytkownika' },
              { title: 'Nowoczesny Design', description: 'Minimalistyczny, inżynieryjny interfejs budujący zaufanie i profesjonalny wizerunek' }
            ],
            aboutProject: [
              'Vulkanizacja Precision to projekt nowoczesnej wizytówki internetowej dla profesjonalnego serwisu ogumienia. Głównym celem było stworzenie platformy, która odzwierciedla inżynieryjne i precyzyjne podejście firmy do oferowanych usług.',
              'Kluczowym elementem strony jest zintegrowany system rezerwacji, który automatyzuje proces umawiania wizyt i pozwala klientom na wygodne wybranie dogodnego terminu z dowolnego urządzenia.',
              'Projekt wyróżnia się nowoczesnym, minimalistycznym designem z obsługą trybu ciemnego i jasnego. Interfejs został zaprojektowany tak, aby był maksymalnie czytelny i intuicyjny, co jest kluczowe dla klientów poszukujących szybkiej pomocy lub informacji o usługach.',
              'Technologicznie strona została zbudowana w oparciu o najnowsze standardy webowe, zapewniając błyskawiczne ładowanie i doskonałe wyniki w testach wydajnościowych (Core Web Vitals), co przekłada się na lepsze pozycjonowanie w wyszukiwarkach.'
            ]
          }
        },
        garageCustoms: {
          title: 'Garage Customs',
          description: 'Nowoczesna i dynamiczna strona internetowa dla warsztatu samochodowego. Płynne animacje, pełna responsywność i zoptymalizowany interfejs.',
          detailPage: {
            fullDescription: 'Profesjonalna wizytówka dla warsztatu "Garage Customs". Projekt wyróżnia się dynamicznym interfejsem stworzonym w oparciu o najnowsze standardy webowe. Zastosowano w nim zaawansowane animacje, nowoczesną typografię i w pełni responsywny układ dla każdego urządzenia.',
            features: [
              { title: 'Zaawansowane Animacje', description: 'Płynne efekty FadeUp, SlideLeft i ScaleIn reagujące na przewijanie (Framer Motion)' },
              { title: 'Responsywny Design', description: 'Pełne dostosowanie układu do smartfonów, tabletów i komputerów stacjonarnych' },
              { title: 'Optymalizacja Obrazów', description: 'Wykorzystanie Next.js Image do leniwego ładowania wysokiej jakości zdjęć stockowych' },
              { title: 'Interaktywny Kontakt', description: 'Modal z formularzem kontaktowym i zintegrowana mapa Google ułatwiająca dojazd' },
              { title: 'Nowoczesna Typografia', description: 'Stylowe połączenie fontów Google (Oswald dla nagłówków i Inter dla czytelnej treści)' },
              { title: 'Szybki Deployment', description: 'Bezproblemowy hosting na platformie Vercel z integracją CI/CD przez repozytorium GitHub' }
            ],
            aboutProject: [
              'Garage Customs to nowoczesna strona internetowa typu wizytówka, zaprojektowana z myślą o profesjonalnym warsztacie samochodowym. Głównym założeniem było zaprezentowanie oferty i portfolio w dynamiczny oraz niezwykle angażujący sposób przy użyciu najnowszych technologii.',
              'Interfejs użytkownika w pełni wykorzystuje potencjał biblioteki Framer Motion do tworzenia zaawansowanych animacji przy przewijaniu. Dzięki różnorodnym efektom wejścia strona "ożywa", zachęcając użytkownika do dalszej eksploracji i budując wizerunek nowoczesnej marki.',
              'Projekt oparto na solidnym fundamencie technologicznym – połączeniu Next.js 16, React 19, JavaScriptu i TypeScriptu. Wydajność została zmaksymalizowana m.in. poprzez system leniwego ładowania i optymalizację obrazów z pomocą wbudowanych mechanizmów frameworka.',
              'Sekcja kontaktowa oferuje interaktywny modal oraz zintegrowaną mapę Google, która bezpośrednio kieruje klientów do warsztatu. Szybki, responsywny design gwarantuje bezbłędne działanie na urządzeniach mobilnych, a cały proces wdrożenia (CI/CD) zarządzany jest za pośrednictwem Vercel i GitHuba.'
            ]
          }
        },
        pasiekaZlotyNektar: {
          title: 'Pasieka Złoty Nektar',
          description: 'Nowoczesna, w pełni responsywna strona Landing Page dla rodzinnej pasieki. Premium design z płynnymi animacjami i maksymalną optymalizacją wydajności.',
          detailPage: {
            fullDescription: 'Profesjonalna strona One-Page dla rodzinnej pasieki z Kazimierza Dolnego. Projekt wyróżnia się nowoczesnym Premium/Dark Mode designem, płynnymi animacjami oraz ekstremalną optymalizacją wydajności opartą na Vanilla JS bez ciężkich frameworków.',
            features: [
              { title: 'Wielojęzyczność (i18n)', description: 'Autorski moduł tłumaczeń wspierający 5 języków (PL, EN, DE, IT, FR) z zapisem preferencji w localStorage' },
              { title: 'Maksymalna Wydajność', description: 'Critical CSS inline, asynchroniczne ładowanie, format WebP, Google Maps Facade Pattern dla błyskawicznego FCP' },
              { title: 'Płynne Animacje', description: 'Lenis Smooth Scrolling, GSAP Parallax (spadające krople miodu), IntersectionObserver API dla efektów slide-in' },
              { title: 'Asymetryczny Grid Produktów', description: 'Elegancka struktura magazynowa z Glassmorphism panelami i dedykowanymi proporcjami aspect-ratio' },
              { title: 'Vanilla JavaScript', description: 'Lekki stos bez React/Vue - czysty ES6+ dla maksymalnej szybkości i minimalnego bundle size' },
              { title: 'Sticky Mobile CTA', description: 'Pływający przycisk "Zadzwoń" dla użytkowników mobilnych z inteligentnym pojawianiem się po scrollu' }
            ],
            aboutProject: [
              'Pasieka Złoty Nektar to nowoczesna strona Landing Page stworzona dla rodzinnej pasieki oferującej 100% naturalne, surowe i niepasteryzowane miody. Głównym celem było zaprezentowanie oferty w sposób premium z zachowaniem maksymalnej wydajności.',
              'Projekt został zbudowany w oparciu o lekki stos technologiczny z Vanilla JavaScript, eliminując ciężkie frameworki jak React czy Vue. Dzięki temu strona osiąga błyskawiczne czasy ładowania i doskonałe wyniki w PageSpeed Insights.',
              'Interfejs wykorzystuje zaawansowane techniki optymalizacji: Critical CSS inline, asynchroniczne ładowanie zasobów, format WebP dla wszystkich grafik oraz Google Maps Facade Pattern. Animacje oparte na GSAP i IntersectionObserver API zapewniają płynność bez obciążania GPU na urządzeniach mobilnych.',
              'Strona oferuje pełne wsparcie wielojęzyczne dzięki autorskiemu modułowi i18n, asymetryczny grid produktów z efektami Glassmorphism oraz unikalne efekty parallax (spadające krople miodu). Deployment na Vercel z Edge Caching gwarantuje globalną dostępność i szybkość.'
            ]
          }
        },
        icemania: {
          title: 'Icemania',
          description: 'Nowoczesna, wielojęzyczna aplikacja webowa dla lodziarni rzemieślniczej. Pełne menu, zamówienia online i zaawansowane animacje GSAP.',
          detailPage: {
            fullDescription: 'Kompleksowa aplikacja webowa dla lodziarni rzemieślniczej Icemania. Projekt oferuje pełne menu produktów, system zamówień, panel konta użytkownika oraz wsparcie dla 3 języków (PL, EN, DE) z profesjonalnymi animacjami scroll-based.',
            features: [
              { title: 'System Wielojęzyczny', description: 'Własny system i18n wspierający 3 języki (Polski, Angielski, Niemiecki) z ~300 kluczami tłumaczeń i persystencją w localStorage' },
              { title: 'Zaawansowane Animacje', description: 'GSAP 3.14 z ScrollTrigger dla scroll-based animations, parallax effects i staggered card animations' },
              { title: 'Menu & Zamówienia', description: 'Pełne menu produktów z filtrowaniem, szczegóły produktów, koszyk zakupowy i system składania zamówień' },
              { title: 'Panel Użytkownika', description: 'Autentykacja z AuthContext, panel zamówień (aktywne/archiwum), profil użytkownika i historia zakupów' },
              { title: 'Responsywny Design', description: 'Mobile-first approach z dedykowanym MobileBottomNav, adaptacyjnymi layoutami i custom design system' },
              { title: 'Optymalizacja Wydajności', description: 'Next.js 16 z Turbopack, React Compiler, automatyczna optymalizacja obrazów i code splitting' }
            ],
            aboutProject: [
              'Icemania to nowoczesna aplikacja webowa stworzona dla lodziarni rzemieślniczej, oferującej naturalne lody. Głównym celem było stworzenie intuicyjnej platformy do przeglądania menu, składania zamówień online oraz zarządzania kontem użytkownika.',
              'Aplikacja została zbudowana w oparciu o najnowsze technologie: Next.js 16 z App Router, React 19 i TypeScript. Wykorzystuje własny system wielojęzyczny wspierający 3 języki, z pełną persystencją wyboru użytkownika. Design system opiera się na custom palecie kolorów (#5C1A1B, #B4CFB0, #F9F5E7) i Tailwind CSS.',
              'Kluczowym elementem UX są zaawansowane animacje GSAP z ScrollTrigger, które tworzą płynne, profesjonalne przejścia i efekty parallax. Aplikacja oferuje pełną funkcjonalność e-commerce: przeglądanie menu, filtrowanie produktów, dodawanie do koszyka, zarządzanie zamówieniami i panel użytkownika z historią zakupów.',
              'Projekt wyróżnia się architekturą opartą na React Context API (LanguageContext, AuthContext), custom hooks dla reusable logic oraz Server/Client Components pattern. Deployment na Vercel z automatyczną optymalizacją obrazów i code splitting gwarantuje błyskawiczne ładowanie i doskonałą wydajność.'
            ]
          }
        },
      },
    },
    testimonials: {
      label: 'Referencje',
      title: 'Głosy zaufania.',
      description: 'Opinie zadowolonych klientów, z którymi miałem przyjemność współpracować.',
      readMore: 'Rozwiń',
      close: 'Zamknij',
      visitWebsite: 'Odwiedź stronę',
    },
    contact: {
      label: 'Kontakt',
      title: 'Zacznijmy projekt.',
      description: 'Masz pomysł na produkt cyfrowy? Chętnie pogadam. Opisz swój projekt, a odpiszę w ciągu 24 godzin z propozycją współpracy.',
      info: {
        email: 'Email',
        phone: 'Telefon',
        location: 'Lokalizacja',
      },
      emailValue: 'andrzejmich2@gmail.com',
      phoneValue: '+41 78 206 73 79',
      locationValue: 'Rüti, Szwajcaria',
      availability: 'Dostępny do nowych projektów',
      availabilityDesc: 'Aktualnie przyjmuję zlecenia. Czas odpowiedzi: do 24h.',
    },
    footer: {
      description: 'Tworzę nowoczesne aplikacje i strony internetowe, które łączą funkcjonalność z pięknym designem. Każdy projekt to nowa przygoda w świecie technologii.',
      menu: 'Menu',
      contactTitle: 'Kontakt',
      rights: 'Wszelkie prawa zastrzeżone.',
      privacy: 'Polityka Prywatności',
      terms: 'Regulamin',
      legal: 'Informacje prawne',
    },
    cookies: {
      title: 'Używamy plików cookies',
      description: 'Ta strona korzysta z plików cookies, aby zapewnić najlepszą jakość korzystania z naszej witryny. Używamy ich w celach analitycznych oraz do personalizacji treści. Dalsze korzystanie ze strony oznacza wyrażenie zgody na ich użycie zgodnie z naszą',
      policyLink: 'Polityką Prywatności',
      accept: 'Rozumiem i akceptuję',
    },
    privacyPage: {
      backToHome: 'Wróć na stronę główną',
      title: 'Polityka Prywatności',
      lastUpdated: 'Ostatnia aktualizacja',
      sections: {
        general: {
          title: 'I. Postanowienia ogólne i Administrator Danych',
          content: [
            'Administratorem Państwa danych osobowych jest Andrzej Mich.',
            'Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych przekazanych przez użytkowników w związku z korzystaniem ze strony internetowej dostępnej pod adresem https://andrzejmich.ch.',
            'Administrator oświadcza, że przetwarza dane osobowe zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (ogólne rozporządzenie o ochronie danych, RODO).'
          ]
        },
        purpose: {
          title: 'II. Cel i zakres zbierania danych',
          intro: 'Dane osobowe użytkowników zbierane są wyłącznie w celu:',
          items: [
            'odpowiedzi na zapytania przesłane za pośrednictwem formularza kontaktowego,',
            'przedstawienia oferty i ewentualnego zawarcia umowy o świadczenie usług,',
            'zapewnienia prawidłowego działania strony internetowej.'
          ],
          outro: 'Zakres zbieranych danych może obejmować: imię i nazwisko, adres e-mail, numer telefonu oraz inne informacje dobrowolnie podane w treści wiadomości.'
        },
        rights: {
          title: 'III. Prawa użytkowników',
          intro: 'Każdy użytkownik ma prawo do:',
          items: [
            'dostępu do treści swoich danych oraz ich sprostowania, usunięcia lub ograniczenia przetwarzania,',
            'wniesienia sprzeciwu wobec przetwarzania,',
            'przenoszenia danych,',
            'cofnięcia zgody na przetwarzanie w dowolnym momencie bez wpływu na zgodność z prawem przetwarzania.'
          ],
          outro: 'W celu realizacji swoich praw, prosimy o kontakt pod adresem: andrzejmich2@gmail.com.'
        },
        cookies: {
          title: 'IV. Pliki cookies (ciasteczka)',
          content: [
            'Strona internetowa wykorzystuje pliki cookies do poprawnego działania, a także do celów analitycznych i statystycznych (np. określenie liczby odwiedzin strony).',
            'Użytkownik może samodzielnie i w każdym czasie zmienić ustawienia dotyczące plików cookies, określając warunki ich przechowywania i uzyskiwania dostępu przez pliki cookies do Urządzenia Użytkownika. Zmiany ustawień można dokonać za pomocą ustawień przeglądarki internetowej.'
          ]
        }
      }
    },
    termsPage: {
      backToHome: 'Wróć na stronę główną',
      title: 'Regulamin',
      lastUpdated: 'Ostatnia aktualizacja',
      sections: {
        general: {
          title: '1. Postanowienia ogólne',
          content: 'Niniejszy regulamin określa zasady korzystania ze strony internetowej portfolio Andrzeja Micha. Korzystając z serwisu, akceptujesz wszystkie postanowienia regulaminu.'
        },
        definitions: {
          title: '2. Definicje',
          content: 'Serwis - strona internetowa portfolio dostępna pod adresem andrzejmich.ch.\nUżytkownik - osoba fizyczna korzystająca z serwisu.\nAdministrator - Andrzej Mich, właściciel serwisu.'
        },
        usage: {
          title: '3. Zasady korzystania',
          content: [
            'Użytkownik zobowiązany jest do korzystania z Serwisu w sposób zgodny z obowiązującym prawem, zasadami współżycia społecznego oraz dobrymi obyczajami.',
            'Zakazane jest dostarczanie przez Użytkownika treści o charakterze bezprawnym, w tym rozsylanie spamu przez formularz kontaktowy.'
          ]
        },
        ip: {
          title: '4. Własność intelektualna',
          content: 'Wszystkie materiały udostępniane w Serwisie, w tym tekst, grafiki, logo i kod źródłowy, stanowią własność Administratora lub zostały użyte na podstawie odpowiednich licencji i podlegają ochronie prawnej.'
        }
      }
    },
  },
  de: {
    nav: {
      home: 'Start',
      about: 'Über mich',
      skills: 'Fähigkeiten',
      projects: 'Projekte',
      testimonials: 'Referenzen',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Full-Stack & Mobile Entwickler',
      heading1: 'Moderne',
      heading2: 'Lösungen',
      heading3: 'für Ihr',
      heading4: 'Geschäft.',
      description: 'Ich entwerfe und implementiere Web- und Mobile-Anwendungen, die Ihr Geschäft wirklich voranbringen. Vom Startup bis zum Enterprise – immer pünktlich und im Budget.',
      cta: 'Projekte ansehen',
      ctaContact: 'Kontakt aufnehmen',
      stats: {
        experience: 'Jahre Erfahrung',
        projects: 'Abgeschlossene Projekte',
        clients: 'Zufriedene Kunden',
      },
      techBars: {
        webApps: 'Web Apps',
        mobileNative: 'Mobile Native',
        uiuxDesign: 'UI/UX Design',
        backendApi: 'Backend API',
      }
    },
    about: {
      label: 'Über mich',
      title: 'Erfahrung über ein Jahrzehnt aufgebaut.',
      description: 'Ich spezialisiere mich auf die Entwicklung fortschrittlicher digitaler Ökosysteme. Mein Ansatz verbindet technische Präzision mit der Flexibilität moderner Frameworks. Jedes Projekt behandle ich als einzigartige Architektur, die skalierbar, schnell und vor allem nützlich sein muss.',
      features: {
        timeliness: {
          title: 'Pünktlichkeit',
          description: 'Ich arbeite mit klaren Meilensteinen und garantiere die termingerechte Lieferung des Produkts.',
        },
        professionalism: {
          title: 'Professionalität',
          description: 'Sauberer Code und Dokumentation sind Standard, keine Option. Ihre Anwendung wird leicht zu warten sein.',
        },
        communication: {
          title: 'Kommunikation',
          description: 'Regelmäßige Berichte und schneller Kontakt während der gesamten Projektdauer.',
        },
        scalability: {
          title: 'Skalierbarkeit',
          description: 'Architekturen bereit für Wachstum. Ihr Produkt wird in jeder Größenordnung funktionieren.',
        },
      },
    },
    skills: {
      label: 'Was ich anbiete',
      title: 'Möglichkeiten.',
      description: 'Umfassende Unterstützung von der Konzeption bis zur Einführung auf globalen Märkten.',
      services: {
        websites: {
          title: 'Webseiten',
          description: 'Von Landing Pages bis zu umfangreichen Unternehmensportalen. SEO-Optimierung und Ladegeschwindigkeit sind meine Priorität.',
        },
        pwa: {
          title: 'Progressive Web Apps',
          description: 'Progressive Web Apps-Lösungen, die offline funktionieren und das Gefühl einer nativen App im Browser vermitteln.',
        },
        hybrid: {
          title: 'Hybride Apps',
          description: 'Ein Code für iOS und Android mit Flutter oder React Native. Zeit- und Budgetersparnis.',
        },
        native: {
          title: 'Native Apps',
          description: 'Höchste Leistung und volle Nutzung der Hardware-Möglichkeiten des Geräts. Android (Kotlin) & iOS (Swift).',
        },
        googleBusiness: {
          title: 'Google Unternehmensprofil',
          description: 'Professionelle Einrichtung und Optimierung Ihres Google-Unternehmensprofils in Google Maps. Steigern Sie Ihre lokale Sichtbarkeit und gewinnen Sie Kunden aus der Suche.',
        },
        content: {
          title: 'Inhalte & Blogs',
          description: 'Schreiben von Blogartikeln und SEO-Inhalten. Bauen Sie Branchenautorität auf und ziehen Sie organischen Traffic aus Suchmaschinen an.',
        },
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'Meine Projekte.',
      description: 'Ausgewählte Realisierungen, die den Kunden messbares Umsatzwachstum und operative Effizienz gebracht haben.',
      viewDemo: 'Live-Demo ansehen',
      demoSoon: 'Demo bald verfügbar',
      backToProjects: 'Zurück zu Projekten',
      keyFeatures: 'Hauptfunktionen',
      techStack: 'Technologie-Stack',
      aboutProject: 'Über das Projekt',
      seeMore: 'Weitere Projekte ansehen',
      allProjectsTitle: 'Alle Projekte',
      allProjectsDescription: 'Entdecken Sie mein vollständiges Portfolio an Realisierungen und Projekten.',
      cards: {
        santecGroup: {
          title: 'Santec Group – Sanierung & Gebäudetechnik',
          description: 'Professionelle Unternehmenswebsite für ein Schweizer Unternehmen im Bereich Sanierung und Gebäudetechnik. Next.js, maximale SEO-Optimierung und blitzschnelle Content-Updates.',
          detailPage: {
            fullDescription: 'Professionelle Unternehmenswebsite für die Santec Group GmbH – ein Schweizer Unternehmen spezialisiert auf Asbest- und Schadstoffsanierung sowie Gebäudetechnik. Mit Next.js entwickelt, vollständig SEO-optimiert, blitzschnell ladend und in 4 Sprachen (DE/FR/IT/EN) verfügbar.',
            features: [
              { title: 'Next.js 16 & TypeScript', description: 'Modernster Tech-Stack für maximale Leistung, Typsicherheit und einfache Wartung' },
              { title: 'SEO-Optimierung', description: 'Vollständige technische Optimierung: hreflang, sitemap.xml, Structured Data, semantisches HTML – Top-Platzierungen bei Google' },
              { title: 'Blitzschnelle Updates', description: 'Architektur für Content-Updates in Sekunden – Änderungen sind sofort live' },
              { title: 'Mehrsprachigkeit', description: '4 Sprachen (DE, FR, IT, EN) mit dedizierten URLs und vollständigem hreflang für internationales SEO' },
              { title: 'Responsive Design', description: 'Pixel-Perfect auf allen Geräten: Desktop, Tablet, Mobile – mit Fokus auf UX' },
              { title: 'Performance 100/100', description: 'Lighthouse-Score 100/100 – Core Web Vitals, Lazy Loading von Bildern, Schrift- und CSS-Optimierung' }
            ],
            aboutProject: [
              'Santec Group ist eine professionelle Unternehmenswebsite für ein Schweizer Unternehmen im Bereich Asbestsanierung und Gebäudetechnik. Das Projekt erforderte eine moderne, vertrauenswürdige Präsenz, die das Unternehmen als Branchenführer präsentiert.',
              'Die Website wurde mit Next.js 16 unter Verwendung von App Router und Server Components erstellt, was blitzschnelles Laden und hervorragendes SEO gewährleistet. TypeScript garantiert Typsicherheit, während Tailwind CSS schnelles und konsistentes Styling ermöglicht.',
              'Die vollständige SEO-Optimierung umfasst: hreflang für 4 Sprachen, dynamische sitemap.xml, Structured Data (JSON-LD), semantisches HTML, Core Web Vitals-Optimierung und erweiterte Meta-Tags. Die Architektur ermöglicht blitzschnelle Content-Updates.',
              'Die Website erreicht 100/100 Punkte in Lighthouse und bietet sofortiges Laden dank Bildoptimierung (WebP), Lazy Loading und Nutzung des Vercel Edge Network. Vollständig responsive mit Pixel-Perfect-Design auf allen Geräten.'
            ]
          }
        },
        portfolioPwa: {
          title: 'Portfolio PWA',
          description: 'Moderne Progressive Web App mit vollständiger Offline-Unterstützung, responsivem Design und fortgeschrittenen Animationen.',
          detailPage: {
            fullDescription: 'Moderne Progressive Web App, die mit den neuesten Webtechnologien erstellt wurde. Das Projekt zeichnet sich durch vollständige Offline-Unterstützung, responsives Design für alle Geräte und fortgeschrittene Animationen aus, die ein flüssiges Benutzererlebnis gewährleisten.',
            features: [
              {
                title: 'Progressive Web App',
                description: 'Vollständige PWA-Unterstützung mit Installationsmöglichkeit auf mobilen und Desktop-Geräten'
              },
              {
                title: 'Hohe Leistung',
                description: 'Optimierung für Core Web Vitals und schnelles Laden der Seite'
              },
              {
                title: 'Moderner Stack',
                description: 'Nutzung der neuesten Next.js 16 und TypeScript-Technologien für maximale Leistung'
              },
              {
                title: 'SEO Optimiert',
                description: 'Vollständige SEO-Optimierung mit Metadaten, Sitemap und robots.txt'
              }
            ],
            aboutProject: [
              'Portfolio PWA ist eine moderne Webanwendung, die für maximale Leistung und hervorragende Benutzererfahrung entwickelt wurde. Durch die Nutzung der neuesten Progressive Web App-Funktionen bietet die Anwendung ein natives Erlebnis auf allen Plattformen.',
              'Das Projekt wurde auf Basis von Next.js 16 mit App Router erstellt, was Server-Side Rendering, Bildoptimierung und automatisches Code Splitting gewährleistet. TypeScript garantiert Typsicherheit und bessere Codequalität.',
              'Die Benutzeroberfläche wurde mit Tailwind CSS und Framer Motion gestaltet, was die Erstellung eines responsiven Designs mit flüssigen Animationen ermöglichte. Die Anwendung ist vollständig für SEO mit vollständigen Metadaten, Sitemap und robots.txt optimiert.',
              'Das Projekt wird auf der Vercel-Plattform gehostet, was blitzschnelle Bereitstellungen, globales CDN und automatische Skalierung gewährleistet. Alles wird über Git verwaltet, was vollständige Versionskontrolle und einfache Zusammenarbeit ermöglicht.'
            ]
          }
        },
        roomsti: {
          title: 'Roomsti – Bildungsplattform',
          description: 'Umfassende Plattform zum Erlernen von Fremdsprachen mit interaktivem Quiz-System, Fortschrittsverwaltung und fortgeschrittener Gamification.',
          detailPage: {
            fullDescription: 'Umfassende Bildungsplattform zum Erlernen von Fremdsprachen, die ein interaktives Quiz-System, fortgeschrittene Fortschrittsverwaltung und motivierende Gamification bietet. Das Projekt kombiniert moderne Webtechnologien mit einer intuitiven Benutzeroberfläche.',
            features: [
              { title: 'Interaktive Quizze', description: 'Quiz-System mit verschiedenen Fragetypen, sofortigem Feedback und detaillierten Erklärungen' },
              { title: 'Gamification', description: 'Punktesystem, Erfolge und Ranglisten, die zu regelmäßigem Lernen motivieren' },
              { title: 'Fortschrittsverfolgung', description: 'Erweiterte Statistiken und Diagramme, die Lernfortschritte zeigen' },
              { title: 'Benutzerverwaltung', description: 'Vollständiges Authentifizierungs- und Benutzerprofilverwaltungssystem' },
              { title: 'Progressive Web App', description: 'Installationsmöglichkeit als mobile App mit vollständiger Offline-Unterstützung' },
              { title: 'Mehrsprachigkeit', description: 'Unterstützung für das Lernen verschiedener Fremdsprachen mit flexiblem Kategoriesystem' }
            ],
            aboutProject: [
              'Roomsti ist eine fortgeschrittene Bildungsplattform, die speziell für das Erlernen von Fremdsprachen entwickelt wurde. Die Anwendung nutzt einen modernen Bildungsansatz, der interaktive Quizze mit Gamification-Elementen kombiniert, was die Motivation und Lerneffizienz erheblich steigert.',
              'Die Plattform wurde auf Basis von React und Firebase erstellt, was eine responsive Benutzeroberfläche und zuverlässige Echtzeit-Datenspeicherung gewährleistet. Material-UI bietet ein konsistentes und professionelles Design-System, und Firebase Authentication sorgt für sichere Benutzerverwaltung.',
              'Das Quiz-System bietet verschiedene Fragetypen, sofortiges Feedback und detaillierte Erklärungen falscher Antworten. Erweiterte Statistiken ermöglichen es Benutzern, ihre Fortschritte zu verfolgen, Verbesserungsbereiche zu identifizieren und die Lerneffizienz zu messen.',
              'Als Progressive Web App kann Roomsti auf mobilen und Desktop-Geräten installiert werden und bietet ein natives Erlebnis mit vollständiger Offline-Unterstützung. Das Projekt wird auf Firebase Hosting gehostet, was hohe Verfügbarkeit und schnelles Laden weltweit garantiert.'
            ]
          }
        },
        coiffeur: {
          title: 'Coiffeur – Friseursalon',
          description: 'Elegante Website für einen Friseursalon mit fortgeschrittenem Buchungssystem basierend auf Supabase-Datenbank, maßgeschneidert erstellt.',
          detailPage: {
            fullDescription: 'Elegante und moderne Website für einen Friseursalon, der sowohl Damen- als auch Herrenkunden bedient. Das Projekt kombiniert professionelles Design mit Funktionalität und bietet ein Online-Buchungssystem und vollständige Dienstleistungspräsentation.',
            features: [
              { title: 'Dienstleistungspräsentation', description: 'Professionelle Galerie von Friseurdienstleistungen für Damen und Herren mit Preisen und Beschreibungen' },
              { title: 'Buchungssystem', description: 'Intuitives Online-Terminbuchungssystem mit Verfügbarkeitskalender' },
              { title: 'Kundenbetreuung', description: 'Dedizierte Bereiche für Damen- und Herrenkunden mit angepasstem Angebot' },
              { title: 'Elegantes Design', description: 'Modernes und elegantes Benutzerinterface, das den Charakter des Salons widerspiegelt' },
              { title: 'Responsivität', description: 'Vollständige Responsivität für hervorragende Erfahrung auf allen Geräten' },
              { title: 'SEO-Optimierung', description: 'Erweiterte SEO-Optimierung für bessere Sichtbarkeit in Suchmaschinen' }
            ],
            aboutProject: [
              'Das Coiffeur-Projekt ist eine umfassende Website für einen professionellen Friseursalon. Die Anwendung wurde entwickelt, um Dienstleistungen elegant zu präsentieren und den Terminbuchungsprozess für Kunden zu erleichtern.',
              'Die Website wurde mit Next.js und React erstellt, was schnelles Laden und flüssige Navigation gewährleistet. Das Buchungssystem wurde mit der Supabase-Datenbank integriert, was Echtzeit-Terminverfügbarkeitsverwaltung und automatische Buchungsbestätigungen ermöglicht.',
              'Das Design der Website wurde sorgfältig mit Tailwind CSS ausgearbeitet und schafft ein elegantes und professionelles Erscheinungsbild, das dem Charakter des Salons entspricht. Das responsive Layout gewährleistet eine hervorragende Benutzererfahrung sowohl auf mobilen als auch auf Desktop-Geräten.',
              'Das Projekt umfasst dedizierte Bereiche für Damen- und Herrendienstleistungen, eine Arbeitsgalerie, Preisliste und Kontaktformular. Erweiterte SEO-Optimierung hilft, die Sichtbarkeit des Salons in lokalen Suchergebnissen zu erhöhen.'
            ]
          }
        },
        sanabalance: {
          title: 'SanaBalance.ch – Massage-Plattform',
          description: 'Moderne Buchungsplattform für therapeutische Massagepraxis mit Monorepo-Architektur, Admin-Panel und fortgeschrittenem Kalendersystem.',
          detailPage: {
            fullDescription: 'Umfassende Buchungsplattform für die therapeutische Massagepraxis SanaBalance.ch. Das Projekt nutzt Monorepo-Architektur mit Turborepo und bietet separate Anwendungen für Kunden und Administratoren sowie ein fortgeschrittenes Buchungsverwaltungssystem.',
            features: [
              { title: 'Fortgeschrittenes Buchungssystem', description: 'Vollständiger Buchungsablauf mit Auswahl von Service, Datum, Zeit und automatischer Benutzerauthentifizierung' },
              { title: 'Admin-Panel', description: 'Geschütztes Panel zur Verwaltung von Terminen, Verfügbarkeit, Dienstleistungen und Benutzerprofilen' },
              { title: 'Monorepo-Architektur', description: 'Turborepo mit separaten Anwendungen (Web, Admin) und gemeinsam genutzten Paketen (UI, Core)' },
              { title: 'Benutzerverwaltung', description: 'Benutzerauthentifizierungssystem mit sicherer Zugriffsverwaltung' },
              { title: 'Responsives Design', description: 'Elegantes Design-System mit Sana Balance-Palette (Cream, Beige, Brown, Gold)' },
              { title: 'Hohe Leistung', description: 'Server-Side Rendering, Bildoptimierung und gemeinsam genutzte UI-Komponenten' }
            ],
            aboutProject: [
              'SanaBalance.ch ist eine fortgeschrittene Buchungsplattform, die speziell für eine therapeutische Massagepraxis entwickelt wurde. Das Projekt nutzt moderne Monorepo-Architektur mit Turborepo, was effizientes Management mehrerer Anwendungen und gemeinsam genutzter Pakete in einem Repository ermöglicht.',
              'Die Plattform besteht aus zwei Hauptanwendungen: einer Webanwendung für Kunden und einem Admin-Panel für den Praxisinhaber. Beide Anwendungen teilen gemeinsame UI-Komponenten und Geschäftslogik, was Konsistenz gewährleistet und die Entwicklung erleichtert. Das Buchungssystem wurde mit Supabase integriert und bietet Echtzeit-Terminverwaltung.',
              'Das Design der Plattform wurde sorgfältig mit der dedizierten Sana Balance-Farbpalette (Cream, Beige, Brown, Gold) ausgearbeitet und schafft ein elegantes und beruhigendes Erscheinungsbild, das dem Charakter der Massagepraxis entspricht. Die Verwendung von Tailwind CSS und Radix UI gewährleistet Responsivität und Zugänglichkeit auf allen Geräten.',
              'Das Projekt nutzt die neuesten Technologien: Next.js 16 mit App Router, TypeScript für Typsicherheit, TanStack Query für Server-State-Management und Supabase als Backend. Die Monorepo-Architektur mit Turborepo ermöglicht schnelle Builds und effizientes Code-Sharing zwischen Anwendungen.'
            ]
          }
        },
        vulkanizacja: {
          title: 'Vulkanizacja Precision',
          description: 'Professioneller Reifenservice für Anspruchsvolle. Moderne Website mit einem fortschrittlichen Online-Buchungssystem.',
          detailPage: {
            fullDescription: 'Professionelle Website für den Reifenservice "Vulkanizacja Precision". Das Projekt wurde für Kunden entwickelt, die höchste Servicequalität erwarten. Die Website bietet ein intuitives Online-Buchungssystem, das die Terminvereinbarung für Dienstleistungen wie Kalibrierung, Auswuchten und Reifenauswahl auf technischem Niveau erleichtert.',
            features: [
              { title: 'Buchungssystem', description: 'Integriertes Online-Buchungssystem für einfache und schnelle Terminvereinbarungen' },
              { title: 'Angebotspräsentation', description: 'Detaillierte Beschreibung der Dienstleistungen einschließlich Kalibrierung, Auswuchten und Reifenauswahl' },
              { title: 'Preisliste', description: 'Transparente und leicht zu navigierende Preisliste der angebotenen Vulkanisierungsdienste' },
              { title: 'Responsivität', description: 'Vollständige Anpassung an mobile Geräte für den Komfort der Kunden unterwegs' },
              { title: 'Dark/Light Mode', description: 'Eingebaute Unterstützung für helle und dunkle Themes, die sich an die Benutzerpräferenzen anpassen' },
              { title: 'Modernes Design', description: 'Minimalistisches, technisches Interface, das Vertrauen und ein professionelles Image aufbaut' }
            ],
            aboutProject: [
              'Vulkanizacja Precision ist ein modernes Website-Projekt für einen professionellen Reifenservice. Das Hauptziel war es, eine Plattform zu schaffen, die den technischen und präzisen Ansatz des Unternehmens bei den angebotenen Dienstleistungen widerspiegelt.',
              'Ein Schlüsselelement der Website ist das integrierte Buchungssystem, das den Terminvereinbarungsprozess automatisiert und es Kunden ermöglicht, bequem von jedem Gerät aus einen passenden Termin zu wählen.',
              'Das Projekt zeichnet sich durch ein modernes, minimalistisches Design mit Unterstützung für den Dark- und Light-Mode aus. Die Benutzeroberfläche wurde so gestaltet, dass sie maximal lesbar und intuitiv ist, was für Kunden, die schnelle Hilfe oder Informationen zu Dienstleistungen suchen, entscheidend ist.',
              'Technologisch wurde die Website auf Basis der neuesten Web-Standards erstellt, was ein blitzschnelles Laden und hervorragende Ergebnisse in Leistungstests (Core Web Vitals) gewährleistet, was sich in einer besseren Suchmaschinenoptimierung niederschlägt.'
            ]
          }
        },
        garageCustoms: {
          title: 'Garage Customs',
          description: 'Eine moderne und dynamische Website für eine Autowerkstatt. Reibungslose Animationen, volle Reaktionsfähigkeit und eine optimierte Benutzeroberfläche.',
          detailPage: {
            fullDescription: 'Eine professionelle Website für die Autowerkstatt "Garage Customs". Das Projekt zeichnet sich durch eine dynamische Benutzeroberfläche basierend auf modernsten Webstandards aus. Es verfügt über fortschrittliche Animationen, moderne Typografie und ein voll responsives Layout für jedes Gerät.',
            features: [
              { title: 'Erweiterte Animationen', description: 'Reibungslose FadeUp-, SlideLeft- und ScaleIn-Effekte, die auf das Scrollen reagieren (Framer Motion)' },
              { title: 'Responsives Design', description: 'Vollständige Anpassung des Layouts an Smartphones, Tablets und Desktop-Computer' },
              { title: 'Bildoptimierung', description: 'Verwendung von Next.js Image zum Lazy Loading von hochwertigen Stockfotos' },
              { title: 'Interaktiver Kontakt', description: 'Ein Modal mit Kontaktformular und integrierter Google-Karte zur einfachen Anreise' },
              { title: 'Moderne Typografie', description: 'Stilvolle Kombination von Google-Schriftarten (Oswald für Überschriften und Inter für Inhalte)' },
              { title: 'Schnelles Deployment', description: 'Nahtloses Hosting auf der Vercel-Plattform mit CI/CD-Integration über GitHub' }
            ],
            aboutProject: [
              'Garage Customs ist eine moderne Website, die speziell für eine professionelle Autowerkstatt entwickelt wurde. Das Hauptziel bestand darin, die Dienstleistungen und das Portfolio mithilfe modernster Technologien dynamisch und äußerst ansprechend zu präsentieren.',
              'Die Benutzeroberfläche nutzt das Potenzial der Framer Motion-Bibliothek zur Erstellung fortschrittlicher Scroll-Animationen voll aus. Durch verschiedene Eintrittseffekte "erwacht" die Seite zum Leben, ermutigt den Benutzer zu weiterer Erkundung und baut ein modernes Markenimage auf.',
              'Das Projekt basiert auf einem soliden technologischen Fundament – einer Kombination aus Next.js 16, React 19, JavaScript und TypeScript. Die Leistung wurde durch Lazy Loading und Bildoptimierung mittels Framework-Mechanismen maximiert.',
              'Der Kontaktbereich bietet ein interaktives Modal sowie eine integrierte Google-Karte, die Kunden direkt zur Werkstatt leitet. Das schnelle, responsive Design garantiert eine einwandfreie Funktion auf mobilen Geräten, während der gesamte Bereitstellungsprozess (CI/CD) über Vercel und GitHub verwaltet wird.'
            ]
          }
        },
        pasiekaZlotyNektar: {
          title: 'Imkerei Goldener Nektar',
          description: 'Moderne, vollständig responsive Landing Page für eine Familienimkerei. Premium-Design mit flüssigen Animationen und maximaler Leistungsoptimierung.',
          detailPage: {
            fullDescription: 'Professionelle One-Page-Website für eine Familienimkerei aus Kazimierz Dolny. Das Projekt zeichnet sich durch modernes Premium/Dark Mode-Design, flüssige Animationen und extreme Leistungsoptimierung basierend auf Vanilla JS ohne schwere Frameworks aus.',
            features: [
              { title: 'Mehrsprachigkeit (i18n)', description: 'Eigenes Übersetzungsmodul mit Unterstützung für 5 Sprachen (PL, EN, DE, IT, FR) und Speicherung der Präferenzen in localStorage' },
              { title: 'Maximale Leistung', description: 'Critical CSS inline, asynchrones Laden, WebP-Format, Google Maps Facade Pattern für blitzschnellen FCP' },
              { title: 'Flüssige Animationen', description: 'Lenis Smooth Scrolling, GSAP Parallax (fallende Honigtropfen), IntersectionObserver API für Slide-in-Effekte' },
              { title: 'Asymmetrisches Produktraster', description: 'Elegante Magazinstruktur mit Glassmorphism-Panels und dedizierten Seitenverhältnissen' },
              { title: 'Vanilla JavaScript', description: 'Leichter Stack ohne React/Vue - reines ES6+ für maximale Geschwindigkeit und minimale Bundle-Größe' },
              { title: 'Sticky Mobile CTA', description: 'Schwebende "Anrufen"-Schaltfläche für mobile Benutzer mit intelligentem Erscheinen nach dem Scrollen' }
            ],
            aboutProject: [
              'Imkerei Goldener Nektar ist eine moderne Landing Page für eine Familienimkerei, die 100% natürlichen, rohen und unpasteurisierten Honig anbietet. Das Hauptziel war es, das Angebot auf Premium-Weise mit maximaler Leistung zu präsentieren.',
              'Das Projekt wurde auf einem leichten Tech-Stack mit Vanilla JavaScript aufgebaut, wodurch schwere Frameworks wie React oder Vue eliminiert wurden. Dadurch erreicht die Website blitzschnelle Ladezeiten und hervorragende Ergebnisse in PageSpeed Insights.',
              'Die Benutzeroberfläche nutzt fortschrittliche Optimierungstechniken: Critical CSS inline, asynchrones Laden von Ressourcen, WebP-Format für alle Grafiken und Google Maps Facade Pattern. Animationen basierend auf GSAP und IntersectionObserver API gewährleisten Flüssigkeit ohne GPU-Belastung auf mobilen Geräten.',
              'Die Website bietet volle mehrsprachige Unterstützung dank eigenem i18n-Modul, asymmetrisches Produktraster mit Glassmorphism-Effekten und einzigartige Parallax-Effekte (fallende Honigtropfen). Deployment auf Vercel mit Edge Caching garantiert globale Verfügbarkeit und Geschwindigkeit.'
            ]
          }
        },
        icemania: {
          title: 'Icemania',
          description: 'Moderne, mehrsprachige Webanwendung für eine handwerkliche Eisdiele. Vollständiges Menü, Online-Bestellungen und fortschrittliche GSAP-Animationen.',
          detailPage: {
            fullDescription: 'Umfassende Webanwendung für die handwerkliche Eisdiele Icemania. Das Projekt bietet ein vollständiges Produktmenü, Bestellsystem, Benutzerkonto-Panel und Unterstützung für 3 Sprachen (PL, EN, DE) mit professionellen scroll-basierten Animationen.',
            features: [
              { title: 'Mehrsprachiges System', description: 'Eigenes i18n-System mit Unterstützung für 3 Sprachen (Polnisch, Englisch, Deutsch) mit ~300 Übersetzungsschlüsseln und Persistenz in localStorage' },
              { title: 'Fortschrittliche Animationen', description: 'GSAP 3.14 mit ScrollTrigger für scroll-basierte Animationen, Parallax-Effekte und gestaffelte Kartenanimationen' },
              { title: 'Menü & Bestellungen', description: 'Vollständiges Produktmenü mit Filterung, Produktdetails, Warenkorb und Bestellsystem' },
              { title: 'Benutzer-Panel', description: 'Authentifizierung mit AuthContext, Bestellpanel (aktiv/archiviert), Benutzerprofil und Kaufhistorie' },
              { title: 'Responsives Design', description: 'Mobile-first-Ansatz mit dediziertem MobileBottomNav, adaptiven Layouts und benutzerdefiniertem Design-System' },
              { title: 'Leistungsoptimierung', description: 'Next.js 16 mit Turbopack, React Compiler, automatische Bildoptimierung und Code-Splitting' }
            ],
            aboutProject: [
              'Icemania ist eine moderne Webanwendung für eine handwerkliche Eisdiele, die natürliches Eis anbietet. Das Hauptziel war die Schaffung einer intuitiven Plattform zum Durchsuchen des Menüs, Online-Bestellungen und Verwaltung des Benutzerkontos.',
              'Die Anwendung wurde auf Basis der neuesten Technologien entwickelt: Next.js 16 mit App Router, React 19 und TypeScript. Sie nutzt ein eigenes mehrsprachiges System mit Unterstützung für 3 Sprachen und vollständiger Persistenz der Benutzerwahl. Das Design-System basiert auf einer benutzerdefinierten Farbpalette (#5C1A1B, #B4CFB0, #F9F5E7) und Tailwind CSS.',
              'Ein Schlüsselelement der UX sind fortschrittliche GSAP-Animationen mit ScrollTrigger, die flüssige, professionelle Übergänge und Parallax-Effekte schaffen. Die Anwendung bietet vollständige E-Commerce-Funktionalität: Menü durchsuchen, Produkte filtern, zum Warenkorb hinzufügen, Bestellungen verwalten und Benutzer-Panel mit Kaufhistorie.',
              'Das Projekt zeichnet sich durch eine auf React Context API basierende Architektur (LanguageContext, AuthContext), Custom Hooks für wiederverwendbare Logik und Server/Client Components Pattern aus. Deployment auf Vercel mit automatischer Bildoptimierung und Code-Splitting garantiert blitzschnelles Laden und hervorragende Leistung.'
            ]
          }
        },
      },
    },
    testimonials: {
      label: 'Referenzen',
      title: 'Stimmen des Vertrauens.',
      description: 'Meinungen zufriedener Kunden, mit denen ich zusammenarbeiten durfte.',
      readMore: 'Mehr lesen',
      close: 'Schließen',
      visitWebsite: 'Website besuchen',
    },
    contact: {
      label: 'Kontakt',
      title: 'Lassen Sie uns starten.',
      description: 'Haben Sie eine Idee für ein digitales Produkt? Ich spreche gerne mit Ihnen. Beschreiben Sie Ihr Projekt und ich antworte innerhalb von 24 Stunden mit einem Kooperationsvorschlag.',
      info: {
        email: 'E-Mail',
        phone: 'Telefon',
        location: 'Standort',
      },
      emailValue: 'andrzejmich2@gmail.com',
      phoneValue: '+41 78 206 73 79',
      locationValue: 'Rüti, Schweiz',
      availability: 'Verfügbar für neue Projekte',
      availabilityDesc: 'Derzeit nehme ich Aufträge an. Antwortzeit: bis zu 24h.',
    },
    footer: {
      description: 'Ich erstelle moderne Anwendungen und Websites, die Funktionalität mit schönem Design verbinden. Jedes Projekt ist ein neues Abenteuer in der Welt der Technologie.',
      menu: 'Menü',
      contactTitle: 'Kontakt',
      rights: 'Alle Rechte vorbehalten.',
      privacy: 'Datenschutz',
      terms: 'AGB',
      legal: 'Rechtliche Informationen',
    },
    cookies: {
      title: 'Wir verwenden Cookies',
      description: 'Diese Website verwendet Cookies, um Ihnen die bestmögliche Nutzererfahrung zu bieten. Wir verwenden sie zu Analysezwecken und zur Personalisierung von Inhalten. Durch die weitere Nutzung der Website stimmen Sie der Verwendung von Cookies gemäß unserer',
      policyLink: 'Datenschutzerklärung zu',
      accept: 'Ich verstehe und akzeptiere',
    },
    privacyPage: {
      backToHome: 'Zurück zur Startseite',
      title: 'Datenschutzerklärung',
      lastUpdated: 'Letzte Aktualisierung',
      sections: {
        general: {
          title: 'I. Allgemeine Bestimmungen und Datenverantwortlicher',
          content: [
            'Der Verantwortliche für Ihre personenbezogenen Daten ist Andrzej Mich.',
            'Diese Datenschutzerklärung legt die Grundlagen für die Verarbeitung und den Schutz personenbezogener Daten fest, die von Nutzern im Zusammenhang mit der Nutzung der unter https://andrzejmich.ch verfügbaren Website übermittelt werden.',
            'Der Verantwortliche erklärt, dass er personenbezogene Daten gemäß der Verordnung (EU) 2016/679 des Europäischen Parlaments und des Rates vom 27. April 2016 zum Schutz natürlicher Personen bei der Verarbeitung personenbezogener Daten und zum freien Datenverkehr (Datenschutz-Grundverordnung, DSGVO) verarbeitet.'
          ]
        },
        purpose: {
          title: 'II. Zweck und Umfang der Datenerhebung',
          intro: 'Personenbezogene Daten der Nutzer werden ausschließlich zu folgenden Zwecken erhoben:',
          items: [
            'Beantwortung von über das Kontaktformular gesendeten Anfragen,',
            'Unterbreitung von Angeboten und eventuellem Abschluss eines Dienstleistungsvertrags,',
            'Gewährleistung des ordnungsgemäßen Betriebs der Website.'
          ],
          outro: 'Der Umfang der erhobenen Daten kann umfassen: Name, E-Mail-Adresse, Telefonnummer sowie weitere freiwillig im Nachrichtentext angegebene Informationen.'
        },
        rights: {
          title: 'III. Nutzerrechte',
          intro: 'Jeder Nutzer hat das Recht auf:',
          items: [
            'Zugang zu seinen Daten sowie deren Berichtigung, Löschung oder Einschränkung der Verarbeitung,',
            'Widerspruch gegen die Verarbeitung,',
            'Datenübertragbarkeit,',
            'Widerruf der Einwilligung zur Verarbeitung jederzeit ohne Auswirkung auf die Rechtmäßigkeit der Verarbeitung.'
          ],
          outro: 'Zur Ausübung Ihrer Rechte kontaktieren Sie uns bitte unter: andrzejmich2@gmail.com.'
        },
        cookies: {
          title: 'IV. Cookies',
          content: [
            'Die Website verwendet Cookies für den ordnungsgemäßen Betrieb sowie für analytische und statistische Zwecke (z.B. Ermittlung der Anzahl der Seitenbesuche).',
            'Der Nutzer kann die Cookie-Einstellungen jederzeit selbstständig ändern und die Bedingungen für deren Speicherung und Zugriff auf das Gerät des Nutzers festlegen. Änderungen der Einstellungen können über die Browsereinstellungen vorgenommen werden.'
          ]
        }
      }
    },
    termsPage: {
      backToHome: 'Zurück zur Startseite',
      title: 'Allgemeine Geschäftsbedingungen',
      lastUpdated: 'Letzte Aktualisierung',
      sections: {
        general: {
          title: '1. Allgemeine Bestimmungen',
          content: 'Diese Geschäftsbedingungen regeln die Nutzung der Portfolio-Website von Andrzej Mich. Durch die Nutzung der Website akzeptieren Sie alle Bestimmungen dieser Geschäftsbedingungen.'
        },
        definitions: {
          title: '2. Definitionen',
          content: 'Website - Portfolio-Website verfügbar unter andrzejmich.ch.\nNutzer - natürliche Person, die die Website nutzt.\nAdministrator - Andrzej Mich, Eigentümer der Website.'
        },
        usage: {
          title: '3. Nutzungsbedingungen',
          content: [
            'Der Nutzer ist verpflichtet, die Website in Übereinstimmung mit geltendem Recht, gesellschaftlichen Normen und guten Sitten zu nutzen.',
            'Es ist verboten, dass der Nutzer rechtswidrige Inhalte bereitstellt, einschließlich des Versendens von Spam über das Kontaktformular.'
          ]
        },
        ip: {
          title: '4. Geistiges Eigentum',
          content: 'Alle auf der Website bereitgestellten Materialien, einschließlich Text, Grafiken, Logos und Quellcode, sind Eigentum des Administrators oder werden auf Grundlage entsprechender Lizenzen verwendet und unterliegen dem rechtlichen Schutz.'
        }
      }
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      testimonials: 'Testimonials',
      contact: 'Contact',
    },
    hero: {
      badge: 'Full-Stack & Mobile Developer',
      heading1: 'Modern',
      heading2: 'solutions',
      heading3: 'for your',
      heading4: 'business.',
      description: 'I design and implement web and mobile applications that truly drive your business forward. From startup to enterprise – always on time and within budget.',
      cta: 'View projects',
      ctaContact: 'Get in touch',
      stats: {
        experience: 'Years of experience',
        projects: 'Completed projects',
        clients: 'Satisfied clients',
      },
      techBars: {
        webApps: 'Web Apps',
        mobileNative: 'Mobile Native',
        uiuxDesign: 'UI/UX Design',
        backendApi: 'Backend API',
      }
    },
    about: {
      label: 'About me',
      title: 'Experience built over a decade.',
      description: 'I specialize in creating advanced digital ecosystems. My approach combines engineering rigor with the flexibility of modern frameworks. I treat each project as a unique architecture that must be scalable, fast, and above all useful.',
      features: {
        timeliness: {
          title: 'Timeliness',
          description: 'I work based on clear milestones, guaranteeing on-time product delivery.',
        },
        professionalism: {
          title: 'Professionalism',
          description: 'Clean code and documentation are standard, not optional. Your application will be easy to maintain.',
        },
        communication: {
          title: 'Communication',
          description: 'Regular reports and quick contact throughout the entire project duration.',
        },
        scalability: {
          title: 'Scalability',
          description: 'Architectures ready for growth. Your product will work at any scale.',
        },
      },
    },
    skills: {
      label: 'What I offer',
      title: 'Capabilities.',
      description: 'Comprehensive support from concept to deployment in global markets.',
      services: {
        websites: {
          title: 'Websites',
          description: 'From landing pages to extensive corporate portals. SEO optimization and loading speed are my priority.',
        },
        pwa: {
          title: 'Progressive Web Apps',
          description: 'Progressive Web Apps solutions that work offline and provide the feel of a native app in the browser.',
        },
        hybrid: {
          title: 'Hybrid Apps',
          description: 'One code for iOS and Android using Flutter or React Native. Time and budget savings.',
        },
        native: {
          title: 'Native Apps',
          description: 'Highest performance and full utilization of device hardware capabilities. Android (Kotlin) & iOS (Swift).',
        },
        googleBusiness: {
          title: 'Google Business Profile',
          description: 'Professional setup and optimization of your Google Business Profile in Google Maps. Boost local visibility and acquire customers from search.',
        },
        content: {
          title: 'Content & Blogs',
          description: 'Writing blog articles and SEO content. Build industry authority and attract organic traffic from search engines.',
        },
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'My Projects.',
      description: 'Selected implementations that brought clients measurable sales growth and operational efficiency.',
      viewDemo: 'View Live Demo',
      demoSoon: 'Demo available soon',
      backToProjects: 'Back to projects',
      keyFeatures: 'Key Features',
      techStack: 'Tech Stack',
      aboutProject: 'About the Project',
      seeMore: 'See more projects',
      allProjectsTitle: 'All Projects',
      allProjectsDescription: 'Explore the full portfolio of my realizations and projects.',
      cards: {
        santecGroup: {
          title: 'Santec Group – Renovation & Building Technology',
          description: 'Professional corporate website for a Swiss company in the renovation and building technology sector. Built with Next.js, maximum SEO optimization and lightning-fast content updates.',
          detailPage: {
            fullDescription: 'Professional corporate website for Santec Group GmbH – a Swiss company specializing in asbestos and hazardous material remediation and building technology. Built with Next.js, fully SEO-optimized, lightning fast, and available in 4 languages (DE/FR/IT/EN).',
            features: [
              { title: 'Next.js 16 & TypeScript', description: 'Latest tech stack ensuring maximum performance, type safety and easy maintenance' },
              { title: 'SEO Optimization', description: 'Complete technical optimization: hreflang, sitemap.xml, structured data, semantic HTML – top Google rankings' },
              { title: 'Lightning-Fast Updates', description: 'Architecture enabling content updates in seconds – changes go live in real time' },
              { title: 'Multilingual', description: '4 languages (DE, FR, IT, EN) with dedicated URLs and full hreflang for international SEO' },
              { title: 'Responsive Design', description: 'Pixel-perfect on all devices: desktop, tablet, mobile – with focus on UX' },
              { title: 'Performance 100/100', description: 'Lighthouse score 100/100 – Core Web Vitals, image lazy loading, font and CSS optimization' }
            ],
            aboutProject: [
              'Santec Group is a professional corporate website for a Swiss company in the asbestos remediation and building technology industry. The project required a modern, trustworthy presence that positions the company as an industry leader.',
              'The site was built with Next.js 16 using App Router and Server Components, ensuring blazing-fast load times and excellent SEO. TypeScript guarantees type safety, while Tailwind CSS enables rapid and consistent styling.',
              'Full SEO optimization includes: hreflang for 4 languages, dynamic sitemap.xml, structured data (JSON-LD), semantic HTML, Core Web Vitals optimization and advanced meta tags. The architecture enables lightning-fast content updates.',
              'The site achieves 100/100 in Lighthouse and provides instant loading thanks to image optimization (WebP), lazy loading and Vercel Edge Network. Fully responsive with pixel-perfect design across all devices.'
            ]
          }
        },
        portfolioPwa: {
          title: 'Portfolio PWA',
          description: 'Modern Progressive Web App with full offline support, responsive design and advanced animations.',
          detailPage: {
            fullDescription: 'Modern Progressive Web App built using the latest web technologies. The project features full offline support, responsive design adapted to all devices, and advanced animations ensuring a smooth user experience.',
            features: [
              {
                title: 'Progressive Web App',
                description: 'Full PWA support with installation capability on mobile and desktop devices'
              },
              {
                title: 'High Performance',
                description: 'Optimization for Core Web Vitals and fast page loading'
              },
              {
                title: 'Modern Stack',
                description: 'Using the latest Next.js 16 and TypeScript technologies for maximum performance'
              },
              {
                title: 'SEO Optimized',
                description: 'Full SEO optimization with metadata, sitemap and robots.txt'
              }
            ],
            aboutProject: [
              'Portfolio PWA is a modern web application designed for maximum performance and excellent user experience. Utilizing the latest Progressive Web App capabilities, the application offers a native experience across all platforms.',
              'The project was built using Next.js 16 with App Router, which provides server-side rendering, image optimization, and automatic code splitting. TypeScript ensures type safety and better code quality.',
              'The user interface was designed using Tailwind CSS and Framer Motion, which allowed for creating a responsive design with smooth animations. The application is fully optimized for SEO with complete metadata, sitemap, and robots.txt.',
              'The project is hosted on the Vercel platform, which ensures lightning-fast deployments, global CDN, and automatic scaling. Everything is managed through Git, enabling full version control and easy collaboration.'
            ]
          }
        },
        roomsti: {
          title: 'Roomsti – Educational Platform',
          description: 'Comprehensive platform for learning foreign languages with interactive quiz system, progress management and advanced gamification.',
          detailPage: {
            fullDescription: 'Comprehensive educational platform for learning foreign languages, offering an interactive quiz system, advanced progress management, and motivating gamification. The project combines modern web technologies with an intuitive user interface.',
            features: [
              { title: 'Interactive Quizzes', description: 'Quiz system with various question types, instant feedback, and detailed explanations' },
              { title: 'Gamification', description: 'Points system, achievements, and leaderboards motivating regular learning' },
              { title: 'Progress Tracking', description: 'Advanced statistics and charts showing learning progress' },
              { title: 'User Management', description: 'Complete authentication and user profile management system' },
              { title: 'Progressive Web App', description: 'Installation capability as mobile app with full offline support' },
              { title: 'Multilingual', description: 'Support for learning various foreign languages with flexible category system' }
            ],
            aboutProject: [
              'Roomsti is an advanced educational platform designed specifically for learning foreign languages. The application uses a modern approach to education, combining interactive quizzes with gamification elements, which significantly increases motivation and learning efficiency.',
              'The platform was built using React and Firebase, ensuring a responsive user interface and reliable real-time data storage. Material-UI provides a consistent and professional design system, and Firebase Authentication ensures secure user management.',
              'The quiz system offers various question types, instant feedback, and detailed explanations of incorrect answers. Advanced statistics allow users to track their progress, identify areas for improvement, and measure learning effectiveness.',
              'As a Progressive Web App, Roomsti can be installed on mobile and desktop devices, offering a native experience with full offline support. The project is hosted on Firebase Hosting, guaranteeing high availability and fast loading worldwide.'
            ]
          }
        },
        coiffeur: {
          title: 'Coiffeur – Hair Salon',
          description: 'Elegant website for a hair salon with advanced booking system based on Supabase database, custom-built.',
          detailPage: {
            fullDescription: 'Elegant and modern website for a hair salon serving both female and male clients. The project combines professional design with functionality, offering an online booking system and complete service presentation.',
            features: [
              { title: 'Service Presentation', description: 'Professional gallery of hair services for female and male clients with prices and descriptions' },
              { title: 'Booking System', description: 'Intuitive online appointment booking system with availability calendar' },
              { title: 'Customer Service', description: 'Dedicated sections for female and male clients with customized offerings' },
              { title: 'Elegant Design', description: 'Modern and elegant user interface reflecting the salon\'s character' },
              { title: 'Responsiveness', description: 'Full responsiveness ensuring excellent experience on all devices' },
              { title: 'SEO Optimization', description: 'Advanced SEO optimization for better visibility in search engines' }
            ],
            aboutProject: [
              'The Coiffeur project is a comprehensive website created for a professional hair salon. The application was designed to elegantly present services and facilitate the appointment booking process for clients.',
              'The website was built using Next.js and React, ensuring fast loading and smooth navigation. The booking system was integrated with Supabase database, enabling real-time appointment availability management and automatic booking confirmations.',
              'The website design was carefully crafted using Tailwind CSS, creating an elegant and professional look matching the salon\'s character. The responsive layout ensures excellent user experience on both mobile and desktop devices.',
              'The project includes dedicated sections for women\'s and men\'s services, work gallery, price list, and contact form. Advanced SEO optimization helps increase the salon\'s visibility in local search results.'
            ]
          }
        },
        sanabalance: {
          title: 'SanaBalance.ch – Massage Platform',
          description: 'Modern booking platform for therapeutic massage practice with monorepo architecture, admin panel and advanced calendar system.',
          detailPage: {
            fullDescription: 'Comprehensive booking platform created for SanaBalance.ch therapeutic massage practice. The project uses monorepo architecture with Turborepo, offering separate applications for clients and administrators, and an advanced booking management system.',
            features: [
              { title: 'Advanced Booking System', description: 'Complete booking flow with service, date, time selection and automatic user authentication' },
              { title: 'Admin Panel', description: 'Protected panel for managing appointments, availability, services and user profiles' },
              { title: 'Monorepo Architecture', description: 'Turborepo with separate applications (web, admin) and shared packages (UI, core)' },
              { title: 'User Management', description: 'User authentication system with secure access management' },
              { title: 'Responsive Design', description: 'Elegant design system with Sana Balance palette (Cream, Beige, Brown, Gold)' },
              { title: 'High Performance', description: 'Server-Side Rendering, image optimization and shared UI components' }
            ],
            aboutProject: [
              'SanaBalance.ch is an advanced booking platform designed specifically for a therapeutic massage practice. The project uses modern monorepo architecture with Turborepo, enabling efficient management of multiple applications and shared packages in one repository.',
              'The platform consists of two main applications: a web application for clients and an admin panel for the practice owner. Both applications share common UI components and business logic, ensuring consistency and facilitating development. The booking system was integrated with Supabase, offering real-time appointment management.',
              'The platform design was carefully crafted using the dedicated Sana Balance color palette (Cream, Beige, Brown, Gold), creating an elegant and soothing look matching the massage practice character. Using Tailwind CSS and Radix UI ensures responsiveness and accessibility on all devices.',
              'The project uses the latest technologies: Next.js 16 with App Router, TypeScript for type safety, TanStack Query for server state management, and Supabase as backend. Monorepo architecture with Turborepo enables fast builds and efficient code sharing between applications.'
            ]
          }
        },
        vulkanizacja: {
          title: 'Vulkanizacja Precision',
          description: 'Professional tire service for the demanding. A modern website with an advanced online booking system.',
          detailPage: {
            fullDescription: 'A professional website for the "Vulkanizacja Precision" tire service. The project was created for customers demanding the highest quality of service. The website offers an intuitive online booking system, facilitating appointments for services such as calibration, balancing, and tire selection at an engineering level.',
            features: [
              { title: 'Booking System', description: 'Integrated online booking system allowing for easy and quick appointments' },
              { title: 'Offer Presentation', description: 'Detailed description of services including calibration, balancing, and tire selection' },
              { title: 'Price List', description: 'Transparent and easy-to-navigate price list of offered vulcanization services' },
              { title: 'Responsiveness', description: 'Full adaptation to mobile devices for the convenience of customers on the road' },
              { title: 'Dark/Light Mode', description: 'Built-in support for light/dark themes adapting to user preferences' },
              { title: 'Modern Design', description: 'Minimalist, engineering interface building trust and a professional image' }
            ],
            aboutProject: [
              'Vulkanizacja Precision is a modern business card website project for a professional tire service. The main goal was to create a platform that reflects the company\'s engineering and precise approach to the services offered.',
              'A key element of the website is the integrated booking system, which automates the appointment scheduling process and allows customers to conveniently choose a suitable time from any device.',
              'The project stands out with a modern, minimalist design with support for dark and light modes. The interface was designed to be as readable and intuitive as possible, which is crucial for customers looking for quick help or information about services.',
              'Technologically, the website was built based on the latest web standards, ensuring lightning-fast loading and excellent results in performance tests (Core Web Vitals), which translates into better SEO positioning.'
            ]
          }
        },
        garageCustoms: {
          title: 'Garage Customs',
          description: 'A modern and dynamic website for an auto repair shop. Smooth animations, full responsiveness, and an optimized interface.',
          detailPage: {
            fullDescription: 'A professional website for the "Garage Customs" auto repair shop. The project stands out with a dynamic interface based on the latest web standards. It features advanced animations, modern typography, and a fully responsive layout for any device.',
            features: [
              { title: 'Advanced Animations', description: 'Smooth FadeUp, SlideLeft, and ScaleIn effects reacting to scrolling (Framer Motion)' },
              { title: 'Responsive Design', description: 'Complete layout adaptation for smartphones, tablets, and desktop computers' },
              { title: 'Image Optimization', description: 'Using Next.js Image for lazy loading of high-quality stock photos' },
              { title: 'Interactive Contact', description: 'A modal with a contact form and an integrated Google map for easy navigation' },
              { title: 'Modern Typography', description: 'Stylish combination of Google fonts (Oswald for headings and Inter for content readability)' },
              { title: 'Fast Deployment', description: 'Seamless hosting on the Vercel platform with CI/CD integration via GitHub repository' }
            ],
            aboutProject: [
              'Garage Customs is a modern website designed specifically for a professional auto repair shop. The main objective was to present the offer and portfolio in a dynamic and highly engaging way using the latest technologies.',
              'The user interface fully exploits the potential of the Framer Motion library to create advanced scroll animations. Thanks to various entry effects, the page "comes alive", encouraging the user to explore further and building a modern brand image.',
              'The project is built on a solid technological foundation – a combination of Next.js 16, React 19, JavaScript, and TypeScript. Performance has been maximized through a lazy loading system and image optimization using the framework\'s built-in mechanisms.',
              'The contact section offers an interactive modal and an integrated Google Map that directs clients straight to the workshop. The fast, responsive design guarantees flawless operation on mobile devices, and the entire deployment process (CI/CD) is managed via Vercel and GitHub.'
            ]
          }
        },
        pasiekaZlotyNektar: {
          title: 'Golden Nectar Apiary',
          description: 'Modern, fully responsive Landing Page for a family apiary. Premium design with smooth animations and maximum performance optimization.',
          detailPage: {
            fullDescription: 'Professional One-Page website for a family apiary from Kazimierz Dolny. The project features modern Premium/Dark Mode design, smooth animations, and extreme performance optimization based on Vanilla JS without heavy frameworks.',
            features: [
              { title: 'Multilingual (i18n)', description: 'Custom translation module supporting 5 languages (PL, EN, DE, IT, FR) with preference storage in localStorage' },
              { title: 'Maximum Performance', description: 'Critical CSS inline, asynchronous loading, WebP format, Google Maps Facade Pattern for lightning-fast FCP' },
              { title: 'Smooth Animations', description: 'Lenis Smooth Scrolling, GSAP Parallax (falling honey drops), IntersectionObserver API for slide-in effects' },
              { title: 'Asymmetric Product Grid', description: 'Elegant magazine structure with Glassmorphism panels and dedicated aspect ratios' },
              { title: 'Vanilla JavaScript', description: 'Lightweight stack without React/Vue - pure ES6+ for maximum speed and minimal bundle size' },
              { title: 'Sticky Mobile CTA', description: 'Floating "Call" button for mobile users with intelligent appearance after scrolling' }
            ],
            aboutProject: [
              'Golden Nectar Apiary is a modern Landing Page created for a family apiary offering 100% natural, raw, and unpasteurized honey. The main goal was to present the offer in a premium way while maintaining maximum performance.',
              'The project was built on a lightweight tech stack with Vanilla JavaScript, eliminating heavy frameworks like React or Vue. As a result, the website achieves lightning-fast loading times and excellent PageSpeed Insights scores.',
              'The interface uses advanced optimization techniques: Critical CSS inline, asynchronous resource loading, WebP format for all graphics, and Google Maps Facade Pattern. Animations based on GSAP and IntersectionObserver API ensure smoothness without GPU load on mobile devices.',
              'The website offers full multilingual support thanks to a custom i18n module, asymmetric product grid with Glassmorphism effects, and unique parallax effects (falling honey drops). Deployment on Vercel with Edge Caching guarantees global availability and speed.'
            ]
          }
        },
        icemania: {
          title: 'Icemania',
          description: 'Modern, multilingual web application for an artisan ice cream shop. Full menu, online orders, and advanced GSAP animations.',
          detailPage: {
            fullDescription: 'Comprehensive web application for the Icemania artisan ice cream shop. The project offers a complete product menu, ordering system, user account panel, and support for 3 languages (PL, EN, DE) with professional scroll-based animations.',
            features: [
              { title: 'Multilingual System', description: 'Custom i18n system supporting 3 languages (Polish, English, German) with ~300 translation keys and localStorage persistence' },
              { title: 'Advanced Animations', description: 'GSAP 3.14 with ScrollTrigger for scroll-based animations, parallax effects, and staggered card animations' },
              { title: 'Menu & Orders', description: 'Complete product menu with filtering, product details, shopping cart, and ordering system' },
              { title: 'User Panel', description: 'Authentication with AuthContext, order panel (active/archive), user profile, and purchase history' },
              { title: 'Responsive Design', description: 'Mobile-first approach with dedicated MobileBottomNav, adaptive layouts, and custom design system' },
              { title: 'Performance Optimization', description: 'Next.js 16 with Turbopack, React Compiler, automatic image optimization, and code splitting' }
            ],
            aboutProject: [
              'Icemania is a modern web application created for an artisan ice cream shop offering natural ice cream. The main goal was to create an intuitive platform for browsing the menu, placing online orders, and managing user accounts.',
              'The application was built using the latest technologies: Next.js 16 with App Router, React 19, and TypeScript. It uses a custom multilingual system supporting 3 languages with full user choice persistence. The design system is based on a custom color palette (#5C1A1B, #B4CFB0, #F9F5E7) and Tailwind CSS.',
              'A key UX element is advanced GSAP animations with ScrollTrigger, creating smooth, professional transitions and parallax effects. The application offers full e-commerce functionality: menu browsing, product filtering, adding to cart, order management, and user panel with purchase history.',
              'The project stands out with architecture based on React Context API (LanguageContext, AuthContext), custom hooks for reusable logic, and Server/Client Components pattern. Deployment on Vercel with automatic image optimization and code splitting guarantees lightning-fast loading and excellent performance.'
            ]
          }
        },
      },
    },
    testimonials: {
      label: 'References',
      title: 'Voices of trust.',
      description: 'Opinions of satisfied clients I had the pleasure to work with.',
      readMore: 'Read more',
      close: 'Close',
      visitWebsite: 'Visit website',
    },
    contact: {
      label: 'Contact',
      title: 'Let\'s start a project.',
      description: 'Have an idea for a digital product? I\'d love to talk. Describe your project and I\'ll respond within 24 hours with a collaboration proposal.',
      info: {
        email: 'Email',
        phone: 'Phone',
        location: 'Location',
      },
      emailValue: 'andrzejmich2@gmail.com',
      phoneValue: '+41 78 206 73 79',
      locationValue: 'Rüti, Switzerland',
      availability: 'Available for new projects',
      availabilityDesc: 'Currently accepting orders. Response time: up to 24h.',
    },
    footer: {
      description: 'I create modern applications and websites that combine functionality with beautiful design. Every project is a new adventure in the world of technology.',
      menu: 'Menu',
      contactTitle: 'Contact',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      legal: 'Legal Information',
    },
    cookies: {
      title: 'We use cookies',
      description: 'This website uses cookies to provide you with the best possible user experience. We use them for analytical purposes and to personalize content. By continuing to use the website, you consent to their use in accordance with our',
      policyLink: 'Privacy Policy',
      accept: 'I understand and accept',
    },
    privacyPage: {
      backToHome: 'Back to home',
      title: 'Privacy Policy',
      lastUpdated: 'Last updated',
      sections: {
        general: {
          title: 'I. General Provisions and Data Controller',
          content: [
            'The controller of your personal data is Andrzej Mich.',
            'This Privacy Policy sets out the principles for processing and protecting personal data provided by users in connection with the use of the website available at https://andrzejmich.ch.',
            'The Controller declares that it processes personal data in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data (General Data Protection Regulation, GDPR).'
          ]
        },
        purpose: {
          title: 'II. Purpose and Scope of Data Collection',
          intro: 'Users\' personal data is collected exclusively for the purpose of:',
          items: [
            'responding to inquiries sent via the contact form,',
            'presenting an offer and possible conclusion of a service agreement,',
            'ensuring the proper functioning of the website.'
          ],
          outro: 'The scope of collected data may include: name and surname, email address, phone number, and other information voluntarily provided in the message content.'
        },
        rights: {
          title: 'III. User Rights',
          intro: 'Each user has the right to:',
          items: [
            'access to the content of their data and their rectification, deletion or restriction of processing,',
            'object to processing,',
            'data portability,',
            'withdraw consent to processing at any time without affecting the lawfulness of processing.'
          ],
          outro: 'To exercise your rights, please contact us at: andrzejmich2@gmail.com.'
        },
        cookies: {
          title: 'IV. Cookies',
          content: [
            'The website uses cookies for proper operation, as well as for analytical and statistical purposes (e.g., determining the number of page visits).',
            'The user can independently change cookie settings at any time, specifying the conditions for their storage and access to the User\'s Device. Settings can be changed through web browser settings.'
          ]
        }
      }
    },
    termsPage: {
      backToHome: 'Back to home',
      title: 'Terms of Service',
      lastUpdated: 'Last updated',
      sections: {
        general: {
          title: '1. General Provisions',
          content: 'These terms and conditions govern the use of Andrzej Mich\'s portfolio website. By using the website, you accept all provisions of these terms and conditions.'
        },
        definitions: {
          title: '2. Definitions',
          content: 'Website - portfolio website available at andrzejmich.ch.\nUser - natural person using the website.\nAdministrator - Andrzej Mich, owner of the website.'
        },
        usage: {
          title: '3. Terms of Use',
          content: [
            'The User is obliged to use the Website in accordance with applicable law, social norms and good practices.',
            'It is forbidden for the User to provide unlawful content, including sending spam through the contact form.'
          ]
        },
        ip: {
          title: '4. Intellectual Property',
          content: 'All materials provided on the Website, including text, graphics, logos and source code, are the property of the Administrator or are used under appropriate licenses and are subject to legal protection.'
        }
      }
    },
  },
  it: {
    nav: {
      home: 'Home',
      about: 'Chi sono',
      skills: 'Competenze',
      projects: 'Progetti',
      testimonials: 'Testimonianze',
      contact: 'Contatto',
    },
    hero: {
      badge: 'Sviluppatore Full-Stack & Mobile',
      heading1: 'Soluzioni',
      heading2: 'moderne',
      heading3: 'per il tuo',
      heading4: 'business.',
      description: 'Progetto e implemento applicazioni web e mobile che fanno davvero crescere il tuo business. Dalla startup all\'enterprise – sempre in tempo e nel budget.',
      cta: 'Vedi progetti',
      ctaContact: 'Contattami',
      stats: {
        experience: 'Anni di esperienza',
        projects: 'Progetti completati',
        clients: 'Clienti soddisfatti',
      },
      techBars: {
        webApps: 'Web Apps',
        mobileNative: 'Mobile Native',
        uiuxDesign: 'UI/UX Design',
        backendApi: 'Backend API',
      }
    },
    about: {
      label: 'Chi sono',
      title: 'Esperienza costruita in un decennio.',
      description: 'Mi specializzo nella creazione di ecosistemi digitali avanzati. Il mio approccio combina rigore ingegneristico con la flessibilità dei framework moderni. Tratto ogni progetto come un\'architettura unica che deve essere scalabile, veloce e soprattutto utile.',
      features: {
        timeliness: {
          title: 'Puntualità',
          description: 'Lavoro basandomi su traguardi chiari, garantendo la consegna del prodotto in tempo.',
        },
        professionalism: {
          title: 'Professionalità',
          description: 'Codice pulito e documentazione sono standard, non opzionali. La tua applicazione sarà facile da mantenere.',
        },
        communication: {
          title: 'Comunicazione',
          description: 'Report regolari e contatto rapido durante tutta la durata del progetto.',
        },
        scalability: {
          title: 'Scalabilità',
          description: 'Architetture pronte per la crescita. Il tuo prodotto funzionerà a qualsiasi scala.',
        },
      },
    },
    skills: {
      label: 'Cosa offro',
      title: 'Possibilità.',
      description: 'Supporto completo dal concetto all\'implementazione nei mercati globali.',
      services: {
        websites: {
          title: 'Siti Web',
          description: 'Dalle landing page ai portali aziendali estesi. L\'ottimizzazione SEO e la velocità di caricamento sono la mia priorità.',
        },
        pwa: {
          title: 'Progressive Web Apps',
          description: 'Soluzioni Progressive Web Apps che funzionano offline e offrono la sensazione di un\'app nativa nel browser.',
        },
        hybrid: {
          title: 'App Ibride',
          description: 'Un codice per iOS e Android usando Flutter o React Native. Risparmio di tempo e budget.',
        },
        native: {
          title: 'App Native',
          description: 'Massime prestazioni e pieno utilizzo delle capacità hardware del dispositivo. Android (Kotlin) & iOS (Swift).',
        },
        googleBusiness: {
          title: 'Profilo Google Business',
          description: 'Configurazione professionale e ottimizzazione del tuo Profilo Google Business in Google Maps. Aumenta la visibilità locale e acquisisci clienti dalla ricerca.',
        },
        content: {
          title: 'Contenuti e Blog',
          description: 'Scrittura di articoli di blog e contenuti SEO. Costruisci autorità nel settore e attira traffico organico dai motori di ricerca.',
        },
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'I miei Progetti.',
      description: 'Implementazioni selezionate che hanno portato ai clienti una crescita misurabile delle vendite e dell\'efficienza operativa.',
      viewDemo: 'Vedi Demo Live',
      demoSoon: 'Demo disponibile presto',
      backToProjects: 'Torna ai progetti',
      keyFeatures: 'Caratteristiche Principali',
      techStack: 'Stack Tecnologico',
      aboutProject: 'Sul Progetto',
      seeMore: 'Vedi altri progetti',
      allProjectsTitle: 'Tutti i Progetti',
      allProjectsDescription: 'Esplora il portafoglio completo delle mie realizzazioni e progetti.',
      cards: {
        santecGroup: {
          title: 'Santec Group – Ristrutturazione & Tecnica Edilizia',
          description: 'Sito aziendale professionale per un\'azienda svizzera nel settore della ristrutturazione e tecnica edilizia. Costruito con Next.js, massima ottimizzazione SEO e aggiornamenti dei contenuti fulminei.',
          detailPage: {
            fullDescription: 'Sito aziendale professionale per Santec Group GmbH – azienda svizzera specializzata nella bonifica di amianto e materiali pericolosi e nella tecnica edilizia. Costruito con Next.js, completamente ottimizzato per SEO, ultra-veloce e disponibile in 4 lingue (DE/FR/IT/EN).',
            features: [
              { title: 'Next.js 16 & TypeScript', description: 'Tech stack più recente che garantisce massime prestazioni, sicurezza dei tipi e facile manutenzione' },
              { title: 'Ottimizzazione SEO', description: 'Ottimizzazione tecnica completa: hreflang, sitemap.xml, structured data, HTML semantico – posizioni top su Google' },
              { title: 'Aggiornamenti Fulminei', description: 'Architettura che consente aggiornamenti dei contenuti in secondi – le modifiche vanno in produzione in tempo reale' },
              { title: 'Multilingua', description: '4 lingue (DE, FR, IT, EN) con URL dedicati e hreflang completo per SEO internazionale' },
              { title: 'Design Responsive', description: 'Pixel-perfect su tutti i dispositivi: desktop, tablet, mobile – con focus sulla UX' },
              { title: 'Performance 100/100', description: 'Punteggio Lighthouse 100/100 – Core Web Vitals, lazy loading immagini, ottimizzazione font e CSS' }
            ],
            aboutProject: [
              'Santec Group è un sito aziendale professionale per un\'azienda svizzera nel settore della bonifica dell\'amianto e tecnica edilizia. Il progetto richiedeva una presenza moderna e affidabile che posiziona l\'azienda come leader del settore.',
              'Il sito è stato costruito con Next.js 16 utilizzando App Router e Server Components, garantendo tempi di caricamento ultra-veloci e SEO eccellente. TypeScript garantisce la sicurezza dei tipi, mentre Tailwind CSS consente uno stile rapido e coerente.',
              'L\'ottimizzazione SEO completa include: hreflang per 4 lingue, sitemap.xml dinamica, structured data (JSON-LD), HTML semantico, ottimizzazione Core Web Vitals e meta tag avanzati. L\'architettura consente aggiornamenti dei contenuti fulminei.',
              'Il sito raggiunge 100/100 in Lighthouse e fornisce un caricamento istantaneo grazie all\'ottimizzazione delle immagini (WebP), lazy loading e Vercel Edge Network. Completamente responsive con design pixel-perfect su tutti i dispositivi.'
            ]
          }
        },
        portfolioPwa: {
          title: 'Portfolio PWA',
          description: 'Applicazione Progressive Web App moderna con supporto offline completo, design responsive e animazioni avanzate.',
          detailPage: {
            fullDescription: 'Applicazione Progressive Web App moderna creata utilizzando le più recenti tecnologie web. Il progetto si caratterizza per il supporto offline completo, design responsive adattato a tutti i dispositivi e animazioni avanzate che garantiscono un\'esperienza utente fluida.',
            features: [
              {
                title: 'Progressive Web App',
                description: 'Supporto PWA completo con possibilità di installazione su dispositivi mobili e desktop'
              },
              {
                title: 'Alte Prestazioni',
                description: 'Ottimizzazione per Core Web Vitals e caricamento rapido della pagina'
              },
              {
                title: 'Stack Moderno',
                description: 'Utilizzo delle più recenti tecnologie Next.js 16 e TypeScript per massime prestazioni'
              },
              {
                title: 'SEO Ottimizzato',
                description: 'Ottimizzazione SEO completa con metadati, sitemap e robots.txt'
              }
            ],
            aboutProject: [
              'Portfolio PWA è un\'applicazione web moderna progettata per massime prestazioni ed eccellente esperienza utente. Utilizzando le più recenti funzionalità Progressive Web App, l\'applicazione offre un\'esperienza nativa su tutte le piattaforme.',
              'Il progetto è stato costruito utilizzando Next.js 16 con App Router, che fornisce server-side rendering, ottimizzazione delle immagini e code splitting automatico. TypeScript garantisce sicurezza dei tipi e migliore qualità del codice.',
              'L\'interfaccia utente è stata progettata utilizzando Tailwind CSS e Framer Motion, che hanno permesso di creare un design responsive con animazioni fluide. L\'applicazione è completamente ottimizzata per SEO con metadati completi, sitemap e robots.txt.',
              'Il progetto è ospitato sulla piattaforma Vercel, che garantisce distribuzioni fulminee, CDN globale e scalabilità automatica. Tutto è gestito tramite Git, consentendo il pieno controllo delle versioni e una facile collaborazione.'
            ]
          }
        },
        roomsti: {
          title: 'Roomsti – Piattaforma Educativa',
          description: 'Piattaforma completa per l\'apprendimento delle lingue straniere con sistema di quiz interattivo, gestione dei progressi e gamification avanzata.',
          detailPage: {
            fullDescription: 'Piattaforma educativa completa per l\'apprendimento delle lingue straniere, che offre un sistema di quiz interattivo, gestione avanzata dei progressi e gamification motivante. Il progetto combina tecnologie web moderne con un\'interfaccia utente intuitiva.',
            features: [
              { title: 'Quiz Interattivi', description: 'Sistema di quiz con vari tipi di domande, feedback immediato e spiegazioni dettagliate' },
              { title: 'Gamification', description: 'Sistema di punti, achievement e classifiche che motivano l\'apprendimento regolare' },
              { title: 'Monitoraggio Progressi', description: 'Statistiche avanzate e grafici che mostrano i progressi nell\'apprendimento' },
              { title: 'Gestione Utenti', description: 'Sistema completo di autenticazione e gestione dei profili utente' },
              { title: 'Progressive Web App', description: 'Possibilità di installazione come app mobile con supporto offline completo' },
              { title: 'Multilingue', description: 'Supporto per l\'apprendimento di varie lingue straniere con sistema di categorie flessibile' }
            ],
            aboutProject: [
              'Roomsti è una piattaforma educativa avanzata progettata specificamente per l\'apprendimento delle lingue straniere. L\'applicazione utilizza un approccio moderno all\'educazione, combinando quiz interattivi con elementi di gamification, che aumenta significativamente la motivazione e l\'efficienza dell\'apprendimento.',
              'La piattaforma è stata costruita utilizzando React e Firebase, garantendo un\'interfaccia utente responsive e un\'archiviazione dati affidabile in tempo reale. Material-UI fornisce un sistema di design coerente e professionale, e Firebase Authentication garantisce una gestione sicura degli utenti.',
              'Il sistema di quiz offre vari tipi di domande, feedback immediato e spiegazioni dettagliate delle risposte errate. Le statistiche avanzate consentono agli utenti di monitorare i propri progressi, identificare aree di miglioramento e misurare l\'efficacia dell\'apprendimento.',
              'Come Progressive Web App, Roomsti può essere installata su dispositivi mobili e desktop, offrendo un\'esperienza nativa con supporto offline completo. Il progetto è ospitato su Firebase Hosting, garantendo alta disponibilità e caricamento veloce in tutto il mondo.'
            ]
          }
        },
        coiffeur: {
          title: 'Coiffeur – Salone di Parrucchiere',
          description: 'Sito web elegante per un salone di parrucchiere con sistema di prenotazione avanzato basato su database Supabase, creato su misura.',
          detailPage: {
            fullDescription: 'Sito web elegante e moderno per un salone di parrucchiere che serve clienti sia femminili che maschili. Il progetto combina design professionale con funzionalità, offrendo un sistema di prenotazione online e presentazione completa dei servizi.',
            features: [
              { title: 'Presentazione Servizi', description: 'Galleria professionale di servizi per parrucchieri per clienti femminili e maschili con prezzi e descrizioni' },
              { title: 'Sistema di Prenotazione', description: 'Sistema intuitivo di prenotazione appuntamenti online con calendario di disponibilità' },
              { title: 'Servizio Clienti', description: 'Sezioni dedicate per clienti femminili e maschili con offerta personalizzata' },
              { title: 'Design Elegante', description: 'Interfaccia utente moderna ed elegante che riflette il carattere del salone' },
              { title: 'Responsività', description: 'Responsività completa che garantisce un\'esperienza eccellente su tutti i dispositivi' },
              { title: 'Ottimizzazione SEO', description: 'Ottimizzazione SEO avanzata per una migliore visibilità nei motori di ricerca' }
            ],
            aboutProject: [
              'Il progetto Coiffeur è un sito web completo creato per un salone di parrucchiere professionale. L\'applicazione è stata progettata per presentare elegantemente i servizi e facilitare il processo di prenotazione degli appuntamenti per i clienti.',
              'Il sito web è stato costruito utilizzando Next.js e React, garantendo caricamento veloce e navigazione fluida. Il sistema di prenotazione è stato integrato con il database Supabase, consentendo la gestione della disponibilità degli appuntamenti in tempo reale e conferme automatiche delle prenotazioni.',
              'Il design del sito web è stato accuratamente elaborato utilizzando Tailwind CSS, creando un aspetto elegante e professionale che corrisponde al carattere del salone. Il layout responsive garantisce un\'esperienza utente eccellente sia su dispositivi mobili che desktop.',
              'Il progetto include sezioni dedicate per servizi femminili e maschili, galleria di lavori, listino prezzi e modulo di contatto. L\'ottimizzazione SEO avanzata aiuta ad aumentare la visibilità del salone nei risultati di ricerca locali.'
            ]
          }
        },
        sanabalance: {
          title: 'SanaBalance.ch – Piattaforma Massaggi',
          description: 'Piattaforma di prenotazione moderna per pratica di massaggio terapeutico con architettura monorepo, pannello admin e sistema calendario avanzato.',
          detailPage: {
            fullDescription: 'Piattaforma di prenotazione completa creata per la pratica di massaggio terapeutico SanaBalance.ch. Il progetto utilizza architettura monorepo con Turborepo, offrendo applicazioni separate per clienti e amministratori e un sistema avanzato di gestione delle prenotazioni.',
            features: [
              { title: 'Sistema di Prenotazione Avanzato', description: 'Flusso di prenotazione completo con selezione di servizio, data, ora e autenticazione automatica dell\'utente' },
              { title: 'Pannello Admin', description: 'Pannello protetto per gestire appuntamenti, disponibilità, servizi e profili utente' },
              { title: 'Architettura Monorepo', description: 'Turborepo con applicazioni separate (web, admin) e pacchetti condivisi (UI, core)' },
              { title: 'Gestione Utenti', description: 'Sistema di autenticazione utenti con gestione sicura degli accessi' },
              { title: 'Design Responsivo', description: 'Sistema di design elegante con palette Sana Balance (Cream, Beige, Brown, Gold)' },
              { title: 'Alte Prestazioni', description: 'Server-Side Rendering, ottimizzazione immagini e componenti UI condivisi' }
            ],
            aboutProject: [
              'SanaBalance.ch è una piattaforma di prenotazione avanzata progettata specificamente per una pratica di massaggio terapeutico. Il progetto utilizza architettura monorepo moderna con Turborepo, consentendo una gestione efficiente di più applicazioni e pacchetti condivisi in un unico repository.',
              'La piattaforma è composta da due applicazioni principali: un\'applicazione web per i clienti e un pannello admin per il proprietario della pratica. Entrambe le applicazioni condividono componenti UI comuni e logica di business, garantendo coerenza e facilitando lo sviluppo. Il sistema di prenotazione è stato integrato con Supabase, offrendo gestione degli appuntamenti in tempo reale.',
              'Il design della piattaforma è stato accuratamente elaborato utilizzando la palette di colori dedicata Sana Balance (Cream, Beige, Brown, Gold), creando un aspetto elegante e rilassante che corrisponde al carattere della pratica di massaggio. L\'uso di Tailwind CSS e Radix UI garantisce responsività e accessibilità su tutti i dispositivi.',
              'Il progetto utilizza le tecnologie più recenti: Next.js 16 con App Router, TypeScript per la sicurezza dei tipi, TanStack Query per la gestione dello stato del server e Supabase come backend. L\'architettura monorepo con Turborepo consente build veloci e condivisione efficiente del codice tra le applicazioni.'
            ]
          }
        },
        vulkanizacja: {
          title: 'Vulkanizacja Precision',
          description: 'Servizio pneumatici professionale per i più esigenti. Un sito web moderno con un sistema avanzato di prenotazione online.',
          detailPage: {
            fullDescription: 'Un sito web professionale per il servizio pneumatici "Vulkanizacja Precision". Il progetto è stato creato per i clienti che richiedono la massima qualità del servizio. Il sito offre un intuitivo sistema di prenotazione online, facilitando gli appuntamenti per servizi come calibrazione, equilibratura e selezione degli pneumatici a livello ingegneristico.',
            features: [
              { title: 'Sistema di Prenotazione', description: 'Sistema di prenotazione online integrato che consente appuntamenti facili e veloci' },
              { title: 'Presentazione dell\'Offerta', description: 'Descrizione dettagliata dei servizi tra cui calibrazione, equilibratura e selezione degli pneumatici' },
              { title: 'Listino Prezzi', description: 'Listino prezzi trasparente e facile da navigare dei servizi di vulcanizzazione offerti' },
              { title: 'Reattività', description: 'Pieno adattamento ai dispositivi mobili per la comodità dei clienti in viaggio' },
              { title: 'Modalità Chiara/Scura', description: 'Supporto integrato per temi chiari/scuri che si adattano alle preferenze dell\'utente' },
              { title: 'Design Moderno', description: 'Interfaccia minimalista e ingegneristica che crea fiducia e un\'immagine professionale' }
            ],
            aboutProject: [
              'Vulkanizacja Precision è un progetto di un moderno sito web biglietto da visita per un servizio pneumatici professionale. L\'obiettivo principale era creare una piattaforma che riflettesse l\'approccio ingegneristico e preciso dell\'azienda ai servizi offerti.',
              'Un elemento chiave del sito è il sistema di prenotazione integrato, che automatizza il processo di pianificazione degli appuntamenti e consente ai clienti di scegliere comodamente un orario adatto da qualsiasi dispositivo.',
              'Il progetto si distingue per un design moderno e minimalista con supporto per le modalità chiara e scura. L\'interfaccia è stata progettata per essere il più leggibile e intuitiva possibile, il che è fondamentale per i clienti alla ricerca di un aiuto rapido o di informazioni sui servizi.',
              'Tecnologicamente, il sito web è stato costruito sulla base dei più recenti standard web, garantendo un caricamento fulmineo e risultati eccellenti nei test sulle prestazioni (Core Web Vitals), che si traducono in un migliore posizionamento SEO.'
            ]
          }
        },
        garageCustoms: {
          title: 'Garage Customs',
          description: 'Un sito web moderno e dinamico per un\'officina meccanica. Animazioni fluide, piena reattività e un\'interfaccia ottimizzata.',
          detailPage: {
            fullDescription: 'Un sito web professionale per l\'officina meccanica "Garage Customs". Il progetto si distingue per un\'interfaccia dinamica basata sui più recenti standard web. È dotato di animazioni avanzate, tipografia moderna e un layout completamente reattivo per qualsiasi dispositivo.',
            features: [
              { title: 'Animazioni Avanzate', description: 'Effetti fluidi FadeUp, SlideLeft e ScaleIn in base allo scorrimento (Framer Motion)' },
              { title: 'Design Responsivo', description: 'Completo adattamento del layout per smartphone, tablet e computer desktop' },
              { title: 'Ottimizzazione delle Immagini', description: 'Utilizzo di Next.js Image per il lazy loading di foto stock di alta qualità' },
              { title: 'Contatto Interattivo', description: 'Un modale con modulo di contatto e mappa Google integrata per una facile navigazione' },
              { title: 'Tipografia Moderna', description: 'Combinazione elegante di font Google (Oswald per i titoli e Inter per il contenuto)' },
              { title: 'Rilascio Veloce', description: 'Hosting continuo sulla piattaforma Vercel con integrazione CI/CD tramite GitHub' }
            ],
            aboutProject: [
              'Garage Customs è un moderno sito web progettato appositamente per un\'officina meccanica professionale. L\'obiettivo principale era quello di presentare l\'offerta e il portfolio in modo dinamico e molto coinvolgente utilizzando le tecnologie più recenti.',
              'L\'interfaccia utente sfrutta appieno il potenziale della libreria Framer Motion per creare animazioni di scorrimento avanzate. Grazie a vari effetti di entrata, la pagina "prende vita", incoraggiando l\'utente a esplorare ulteriormente e costruendo un\'immagine di marca moderna.',
              'Il progetto è costruito su solide basi tecnologiche – una combinazione di Next.js 16, React 19, JavaScript e TypeScript. Le prestazioni sono state massimizzate attraverso un sistema di lazy loading e l\'ottimizzazione delle immagini tramite i meccanismi integrati del framework.',
              'La sezione contatti offre un modale interattivo e una mappa Google integrata che indirizza i clienti direttamente all\'officina. Il design veloce e reattivo garantisce un funzionamento impeccabile sui dispositivi mobili e l\'intero processo di distribuzione (CI/CD) è gestito tramite Vercel e GitHub.'
            ]
          }
        },
        pasiekaZlotyNektar: {
          title: 'Apiario Nettare d\'Oro',
          description: 'Landing Page moderna e completamente responsive per un apiario familiare. Design premium con animazioni fluide e massima ottimizzazione delle prestazioni.',
          detailPage: {
            fullDescription: 'Sito web professionale One-Page per un apiario familiare di Kazimierz Dolny. Il progetto si distingue per il moderno design Premium/Dark Mode, animazioni fluide ed estrema ottimizzazione delle prestazioni basata su Vanilla JS senza framework pesanti.',
            features: [
              { title: 'Multilingue (i18n)', description: 'Modulo di traduzione personalizzato che supporta 5 lingue (PL, EN, DE, IT, FR) con memorizzazione delle preferenze in localStorage' },
              { title: 'Prestazioni Massime', description: 'Critical CSS inline, caricamento asincrono, formato WebP, Google Maps Facade Pattern per FCP fulmineo' },
              { title: 'Animazioni Fluide', description: 'Lenis Smooth Scrolling, GSAP Parallax (gocce di miele che cadono), IntersectionObserver API per effetti slide-in' },
              { title: 'Griglia Prodotti Asimmetrica', description: 'Elegante struttura a rivista con pannelli Glassmorphism e rapporti d\'aspetto dedicati' },
              { title: 'Vanilla JavaScript', description: 'Stack leggero senza React/Vue - ES6+ puro per massima velocità e dimensione minima del bundle' },
              { title: 'Sticky Mobile CTA', description: 'Pulsante "Chiama" fluttuante per utenti mobili con apparizione intelligente dopo lo scorrimento' }
            ],
            aboutProject: [
              'Apiario Nettare d\'Oro è una Landing Page moderna creata per un apiario familiare che offre miele 100% naturale, crudo e non pastorizzato. L\'obiettivo principale era presentare l\'offerta in modo premium mantenendo le massime prestazioni.',
              'Il progetto è stato costruito su uno stack tecnologico leggero con Vanilla JavaScript, eliminando framework pesanti come React o Vue. Di conseguenza, il sito web raggiunge tempi di caricamento fulminei ed eccellenti punteggi PageSpeed Insights.',
              'L\'interfaccia utilizza tecniche di ottimizzazione avanzate: Critical CSS inline, caricamento asincrono delle risorse, formato WebP per tutte le grafiche e Google Maps Facade Pattern. Le animazioni basate su GSAP e IntersectionObserver API garantiscono fluidità senza carico GPU sui dispositivi mobili.',
              'Il sito web offre pieno supporto multilingue grazie a un modulo i18n personalizzato, griglia prodotti asimmetrica con effetti Glassmorphism ed effetti parallax unici (gocce di miele che cadono). Il deployment su Vercel con Edge Caching garantisce disponibilità globale e velocità.'
            ]
          }
        },
        icemania: {
          title: 'Icemania',
          description: 'Applicazione web moderna e multilingue per una gelateria artigianale. Menu completo, ordini online e animazioni GSAP avanzate.',
          detailPage: {
            fullDescription: 'Applicazione web completa per la gelateria artigianale Icemania. Il progetto offre un menu prodotti completo, sistema di ordinazione, pannello account utente e supporto per 3 lingue (PL, EN, DE) con animazioni professionali basate sullo scorrimento.',
            features: [
              { title: 'Sistema Multilingue', description: 'Sistema i18n personalizzato che supporta 3 lingue (Polacco, Inglese, Tedesco) con ~300 chiavi di traduzione e persistenza in localStorage' },
              { title: 'Animazioni Avanzate', description: 'GSAP 3.14 con ScrollTrigger per animazioni basate sullo scorrimento, effetti parallax e animazioni di carte sfalsate' },
              { title: 'Menu & Ordini', description: 'Menu prodotti completo con filtraggio, dettagli prodotto, carrello e sistema di ordinazione' },
              { title: 'Pannello Utente', description: 'Autenticazione con AuthContext, pannello ordini (attivo/archivio), profilo utente e cronologia acquisti' },
              { title: 'Design Responsivo', description: 'Approccio mobile-first con MobileBottomNav dedicato, layout adattivi e sistema di design personalizzato' },
              { title: 'Ottimizzazione Prestazioni', description: 'Next.js 16 con Turbopack, React Compiler, ottimizzazione automatica immagini e code splitting' }
            ],
            aboutProject: [
              'Icemania è un\'applicazione web moderna creata per una gelateria artigianale che offre gelato naturale. L\'obiettivo principale era creare una piattaforma intuitiva per sfogliare il menu, effettuare ordini online e gestire gli account utente.',
              'L\'applicazione è stata costruita utilizzando le tecnologie più recenti: Next.js 16 con App Router, React 19 e TypeScript. Utilizza un sistema multilingue personalizzato che supporta 3 lingue con piena persistenza della scelta dell\'utente. Il sistema di design si basa su una palette di colori personalizzata (#5C1A1B, #B4CFB0, #F9F5E7) e Tailwind CSS.',
              'Un elemento chiave dell\'UX sono le animazioni GSAP avanzate con ScrollTrigger, che creano transizioni fluide e professionali ed effetti parallax. L\'applicazione offre funzionalità e-commerce complete: navigazione menu, filtraggio prodotti, aggiunta al carrello, gestione ordini e pannello utente con cronologia acquisti.',
              'Il progetto si distingue per l\'architettura basata su React Context API (LanguageContext, AuthContext), custom hooks per logica riutilizzabile e pattern Server/Client Components. Il deployment su Vercel con ottimizzazione automatica delle immagini e code splitting garantisce caricamento fulmineo ed eccellenti prestazioni.'
            ]
          }
        },
      },
    },
    testimonials: {
      label: 'Referenze',
      title: 'Voci di fiducia.',
      description: 'Opinioni di clienti soddisfatti con cui ho avuto il piacere di lavorare.',
      readMore: 'Leggi di più',
      close: 'Chiudi',
      visitWebsite: 'Visita il sito',
    },
    contact: {
      label: 'Contatto',
      title: 'Iniziamo un progetto.',
      description: 'Hai un\'idea per un prodotto digitale? Mi piacerebbe parlarne. Descrivi il tuo progetto e risponderò entro 24 ore con una proposta di collaborazione.',
      info: {
        email: 'Email',
        phone: 'Telefono',
        location: 'Posizione',
      },
      emailValue: 'andrzejmich2@gmail.com',
      phoneValue: '+41 78 206 73 79',
      locationValue: 'Rüti, Svizzera',
      availability: 'Disponibile per nuovi progetti',
      availabilityDesc: 'Attualmente accetto ordini. Tempo di risposta: fino a 24h.',
    },
    footer: {
      description: 'Creo applicazioni e siti web moderni che combinano funzionalità con un bel design. Ogni progetto è una nuova avventura nel mondo della tecnologia.',
      menu: 'Menu',
      contactTitle: 'Contatto',
      rights: 'Tutti i diritti riservati.',
      privacy: 'Privacy Policy',
      terms: 'Termini di Servizio',
      legal: 'Informazioni legali',
    },
    cookies: {
      title: 'Utilizziamo i cookie',
      description: 'Questo sito utilizza i cookie per offrirti la migliore esperienza sul nostro sito web. Li utilizziamo per scopi analitici e per personalizzare i contenuti. Continuando a utilizzare il sito, acconsenti al loro utilizzo in conformità con la nostra',
      policyLink: 'Informativa sulla privacy',
      accept: 'Capisco e accetto',
    },
    privacyPage: {
      backToHome: 'Torna alla home',
      title: 'Informativa sulla Privacy',
      lastUpdated: 'Ultimo aggiornamento',
      sections: {
        general: {
          title: 'I. Disposizioni Generali e Titolare del Trattamento',
          content: [
            'Il titolare del trattamento dei vostri dati personali è Andrzej Mich.',
            'La presente Informativa sulla Privacy stabilisce i principi per il trattamento e la protezione dei dati personali forniti dagli utenti in relazione all\'utilizzo del sito web disponibile all\'indirizzo https://andrzejmich.ch.',
            'Il Titolare dichiara di trattare i dati personali in conformità al Regolamento (UE) 2016/679 del Parlamento Europeo e del Consiglio del 27 aprile 2016 relativo alla protezione delle persone fisiche con riguardo al trattamento dei dati personali (Regolamento Generale sulla Protezione dei Dati, GDPR).'
          ]
        },
        purpose: {
          title: 'II. Finalità e Ambito della Raccolta Dati',
          intro: 'I dati personali degli utenti vengono raccolti esclusivamente per:',
          items: [
            'rispondere alle richieste inviate tramite il modulo di contatto,',
            'presentare un\'offerta ed eventuale conclusione di un contratto di servizio,',
            'garantire il corretto funzionamento del sito web.'
          ],
          outro: 'L\'ambito dei dati raccolti può includere: nome e cognome, indirizzo email, numero di telefono e altre informazioni fornite volontariamente nel contenuto del messaggio.'
        },
        rights: {
          title: 'III. Diritti degli Utenti',
          intro: 'Ogni utente ha il diritto di:',
          items: [
            'accedere ai propri dati e alla loro rettifica, cancellazione o limitazione del trattamento,',
            'opporsi al trattamento,',
            'portabilità dei dati,',
            'revocare il consenso al trattamento in qualsiasi momento senza pregiudicare la liceità del trattamento.'
          ],
          outro: 'Per esercitare i vostri diritti, contattateci all\'indirizzo: andrzejmich2@gmail.com.'
        },
        cookies: {
          title: 'IV. Cookie',
          content: [
            'Il sito web utilizza cookie per il corretto funzionamento, nonché per scopi analitici e statistici (ad es. determinazione del numero di visite alla pagina).',
            'L\'utente può modificare autonomamente le impostazioni dei cookie in qualsiasi momento, specificando le condizioni per la loro memorizzazione e accesso al dispositivo dell\'utente. Le impostazioni possono essere modificate tramite le impostazioni del browser web.'
          ]
        }
      }
    },
    termsPage: {
      backToHome: 'Torna alla home',
      title: 'Termini e Condizioni',
      lastUpdated: 'Ultimo aggiornamento',
      sections: {
        general: {
          title: '1. Disposizioni Generali',
          content: 'Questi termini e condizioni regolano l\'uso del sito web portfolio di Andrzej Mich. Utilizzando il sito web, accetti tutte le disposizioni di questi termini e condizioni.'
        },
        definitions: {
          title: '2. Definizioni',
          content: 'Sito web - sito web portfolio disponibile su andrzejmich.ch.\nUtente - persona fisica che utilizza il sito web.\nAmministratore - Andrzej Mich, proprietario del sito web.'
        },
        usage: {
          title: '3. Condizioni d\'Uso',
          content: [
            'L\'Utente è tenuto a utilizzare il Sito web in conformità con la legge applicabile, le norme sociali e le buone pratiche.',
            'È vietato all\'Utente fornire contenuti illeciti, incluso l\'invio di spam tramite il modulo di contatto.'
          ]
        },
        ip: {
          title: '4. Proprietà Intellettuale',
          content: 'Tutti i materiali forniti sul Sito web, inclusi testo, grafica, loghi e codice sorgente, sono di proprietà dell\'Amministratore o sono utilizzati in base a licenze appropriate e sono soggetti a protezione legale.'
        }
      }
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      skills: 'Compétences',
      projects: 'Projets',
      testimonials: 'Témoignages',
      contact: 'Contact',
    },
    hero: {
      badge: 'Développeur Full-Stack & Mobile',
      heading1: 'Solutions',
      heading2: 'modernes',
      heading3: 'pour votre',
      heading4: 'entreprise.',
      description: 'Je conçois et implémente des applications web et mobiles qui font vraiment progresser votre entreprise. Du startup à l\'enterprise – toujours à temps et dans le budget.',
      cta: 'Voir les projets',
      ctaContact: 'Me contacter',
      stats: {
        experience: 'Années d\'expérience',
        projects: 'Projets terminés',
        clients: 'Clients satisfaits',
      },
      techBars: {
        webApps: 'Web Apps',
        mobileNative: 'Mobile Native',
        uiuxDesign: 'UI/UX Design',
        backendApi: 'Backend API',
      }
    },
    about: {
      label: 'À propos',
      title: 'Expérience construite sur une décennie.',
      description: 'Je me spécialise dans la création d\'\u00e9cosystèmes numériques avancés. Mon approche combine rigueur d\'ingénierie avec la flexibilité des frameworks modernes. Je traite chaque projet comme une architecture unique qui doit être évolutive, rapide et surtout utile.',
      features: {
        timeliness: {
          title: 'Ponctualité',
          description: 'Je travaille sur la base de jalons clairs, garantissant la livraison du produit à temps.',
        },
        professionalism: {
          title: 'Professionnalisme',
          description: 'Code propre et documentation sont standard, pas optionnels. Votre application sera facile à maintenir.',
        },
        communication: {
          title: 'Communication',
          description: 'Rapports réguliers et contact rapide pendant toute la durée du projet.',
        },
        scalability: {
          title: 'Évolutivité',
          description: 'Architectures prêtes pour la croissance. Votre produit fonctionnera à n\'importe quelle échelle.',
        },
      },
    },
    skills: {
      label: 'Ce que j\'offre',
      title: 'Possibilités.',
      description: 'Support complet du concept au déploiement sur les marchés mondiaux.',
      services: {
        websites: {
          title: 'Sites Web',
          description: 'Des pages de destination aux portails d\'entreprise étendus. L\'optimisation SEO et la vitesse de chargement sont ma priorité.',
        },
        pwa: {
          title: 'Progressive Web Apps',
          description: 'Solutions Progressive Web Apps qui fonctionnent hors ligne et offrent la sensation d\'une application native dans le navigateur.',
        },
        hybrid: {
          title: 'Applications Hybrides',
          description: 'Un code pour iOS et Android en utilisant Flutter ou React Native. Économie de temps et de budget.',
        },
        native: {
          title: 'Applications Natives',
          description: 'Performances maximales et utilisation complète des capacités matérielles de l\'appareil. Android (Kotlin) & iOS (Swift).',
        },
        googleBusiness: {
          title: 'Profil Google Business',
          description: 'Configuration et optimisation professionnelles de votre Profil Google Business dans Google Maps. Augmentez votre visibilité locale et attirez des clients depuis la recherche.',
        },
        content: {
          title: 'Contenu et Blogs',
          description: 'Rédaction d\'articles de blog et de contenus SEO. Construisez votre autorité dans le secteur et attirez du trafic organique depuis les moteurs de recherche.',
        },
      },
    },
    projects: {
      label: 'Portfolio',
      title: 'Mes Projets.',
      description: 'Réalisations sélectionnées qui ont apporté aux clients une croissance mesurable des ventes et de l\'efficacité opérationnelle.',
      viewDemo: 'Voir la Démo Live',
      demoSoon: 'Démo disponible bientôt',
      backToProjects: 'Retour aux projets',
      keyFeatures: 'Fonctionnalités Clés',
      techStack: 'Stack Technologique',
      aboutProject: 'À Propos du Projet',
      seeMore: 'Voir plus de projets',
      allProjectsTitle: 'Tous les Projets',
      allProjectsDescription: 'Découvrez le portfolio complet de mes réalisations et projets.',
      cards: {
        santecGroup: {
          title: 'Santec Group – Rénovation & Technique du Bâtiment',
          description: 'Site web d\'entreprise professionnel pour une société suisse dans le secteur de la rénovation et de la technique du bâtiment. Construit avec Next.js, optimisation SEO maximale et mises à jour de contenu ultra-rapides.',
          detailPage: {
            fullDescription: 'Site web d\'entreprise professionnel pour Santec Group GmbH – une société suisse spécialisée dans la désamiantage, l\'élimination de matériaux dangereux et la technique du bâtiment. Construit avec Next.js, entièrement optimisé SEO, ultra-rapide et disponible en 4 langues (DE/FR/IT/EN).',
            features: [
              { title: 'Next.js 16 & TypeScript', description: 'Stack technologique le plus récent garantissant des performances maximales, la sécurité des types et une maintenance aisée' },
              { title: 'Optimisation SEO', description: 'Optimisation technique complète : hreflang, sitemap.xml, données structurées, HTML sémantique – positions de tête sur Google' },
              { title: 'Mises à Jour Ultra-Rapides', description: 'Architecture permettant des mises à jour de contenu en secondes – les modifications sont en ligne en temps réel' },
              { title: 'Multilingue', description: '4 langues (DE, FR, IT, EN) avec URLs dédiées et hreflang complet pour le SEO international' },
              { title: 'Design Responsive', description: 'Pixel-perfect sur tous les appareils : desktop, tablette, mobile – avec focus sur l\'UX' },
              { title: 'Performance 100/100', description: 'Score Lighthouse 100/100 – Core Web Vitals, lazy loading des images, optimisation des polices et CSS' }
            ],
            aboutProject: [
              'Santec Group est un site web d\'entreprise professionnel pour une société suisse dans le secteur du désamiantage et de la technique du bâtiment. Le projet nécessitait une présence moderne et fiable qui positionne l\'entreprise comme leader du secteur.',
              'Le site a été construit avec Next.js 16 en utilisant App Router et Server Components, garantissant des temps de chargement ultra-rapides et un excellent SEO. TypeScript garantit la sécurité des types, tandis que Tailwind CSS permet un stylage rapide et cohérent.',
              'L\'optimisation SEO complète comprend : hreflang pour 4 langues, sitemap.xml dynamique, données structurées (JSON-LD), HTML sémantique, optimisation Core Web Vitals et balises meta avancées. L\'architecture permet des mises à jour de contenu ultra-rapides.',
              'Le site atteint 100/100 sur Lighthouse et offre un chargement instantané grâce à l\'optimisation des images (WebP), au lazy loading et au Vercel Edge Network. Entièrement responsive avec un design pixel-perfect sur tous les appareils.'
            ]
          }
        },
        portfolioPwa: {
          title: 'Portfolio PWA',
          description: 'Application Progressive Web App moderne avec support hors ligne complet, design responsive et animations avancées.',
          detailPage: {
            fullDescription: 'Application Progressive Web App moderne créée avec les dernières technologies web. Le projet se caractérise par un support hors ligne complet, un design responsive adapté à tous les appareils et des animations avancées garantissant une expérience utilisateur fluide.',
            features: [
              {
                title: 'Progressive Web App',
                description: 'Support PWA complet avec possibilité d\'installation sur appareils mobiles et desktop'
              },
              {
                title: 'Haute Performance',
                description: 'Optimisation pour Core Web Vitals et chargement rapide de la page'
              },
              {
                title: 'Stack Moderne',
                description: 'Utilisation des dernières technologies Next.js 16 et TypeScript pour des performances maximales'
              },
              {
                title: 'SEO Optimisé',
                description: 'Optimisation SEO complète avec métadonnées, sitemap et robots.txt'
              }
            ],
            aboutProject: [
              'Portfolio PWA est une application web moderne conçue pour des performances maximales et une excellente expérience utilisateur. En utilisant les dernières capacités Progressive Web App, l\'application offre une expérience native sur toutes les plateformes.',
              'Le projet a été construit en utilisant Next.js 16 avec App Router, qui fournit le rendu côté serveur, l\'optimisation des images et le fractionnement automatique du code. TypeScript garantit la sécurité des types et une meilleure qualité de code.',
              'L\'interface utilisateur a été conçue en utilisant Tailwind CSS et Framer Motion, ce qui a permis de créer un design responsive avec des animations fluides. L\'application est entièrement optimisée pour le SEO avec des métadonnées complètes, sitemap et robots.txt.',
              'Le projet est hébergé sur la plateforme Vercel, ce qui garantit des déploiements ultra-rapides, un CDN mondial et une mise à l\'échelle automatique. Tout est géré via Git, permettant un contrôle complet des versions et une collaboration facile.'
            ]
          }
        },
        roomsti: {
          title: 'Roomsti – Plateforme Éducative',
          description: 'Plateforme complète pour l\'apprentissage des langues étrangères avec système de quiz interactif, gestion des progrès et gamification avancée.',
          detailPage: {
            fullDescription: 'Plateforme éducative complète pour l\'apprentissage des langues étrangères, offrant un système de quiz interactif, une gestion avancée des progrès et une gamification motivante. Le projet combine des technologies web modernes avec une interface utilisateur intuitive.',
            features: [
              { title: 'Quiz Interactifs', description: 'Système de quiz avec différents types de questions, feedback immédiat et explications détaillées' },
              { title: 'Gamification', description: 'Système de points, de réalisations et de classements motivant l\'apprentissage régulier' },
              { title: 'Suivi des Progrès', description: 'Statistiques avancées et graphiques montrant les progrès d\'apprentissage' },
              { title: 'Gestion des Utilisateurs', description: 'Système complet d\'authentification et de gestion des profils utilisateurs' },
              { title: 'Progressive Web App', description: 'Possibilité d\'installation comme application mobile avec support hors ligne complet' },
              { title: 'Multilingue', description: 'Support pour l\'apprentissage de diverses langues étrangères avec système de catégories flexible' }
            ],
            aboutProject: [
              'Roomsti est une plateforme éducative avancée conçue spécifiquement pour l\'apprentissage des langues étrangères. L\'application utilise une approche moderne de l\'enseignement, combinant des quiz interactifs avec des éléments de gamification, ce qui augmente considérablement la motivation et l\'efficacité de l\'apprentissage.',
              'La plateforme a été construite en utilisant React et Firebase, garantissant une interface utilisateur responsive et un stockage de données fiable en temps réel. Material-UI fournit un système de design cohérent et professionnel, et Firebase Authentication assure une gestion sécurisée des utilisateurs.',
              'Le système de quiz offre différents types de questions, un feedback immédiat et des explications détaillées des réponses incorrectes. Les statistiques avancées permettent aux utilisateurs de suivre leurs progrès, d\'identifier les domaines à améliorer et de mesurer l\'efficacité de l\'apprentissage.',
              'En tant que Progressive Web App, Roomsti peut être installée sur des appareils mobiles et de bureau, offrant une expérience native avec support hors ligne complet. Le projet est hébergé sur Firebase Hosting, garantissant une haute disponibilité et un chargement rapide dans le monde entier.'
            ]
          }
        },
        coiffeur: {
          title: 'Coiffeur – Salon de Coiffure',
          description: 'Site web élégant pour un salon de coiffure avec système de réservation avancé basé sur la base de données Supabase, créé sur mesure.',
          detailPage: {
            fullDescription: 'Site web élégant et moderne pour un salon de coiffure servant des clients féminins et masculins. Le projet combine design professionnel et fonctionnalité, offrant un système de réservation en ligne et une présentation complète des services.',
            features: [
              { title: 'Présentation des Services', description: 'Galerie professionnelle de services de coiffure pour clients féminins et masculins avec prix et descriptions' },
              { title: 'Système de Réservation', description: 'Système intuitif de réservation de rendez-vous en ligne avec calendrier de disponibilité' },
              { title: 'Service Client', description: 'Sections dédiées pour clients féminins et masculins avec offre personnalisée' },
              { title: 'Design Élégant', description: 'Interface utilisateur moderne et élégante reflétant le caractère du salon' },
              { title: 'Responsivité', description: 'Responsivité complète garantissant une excellente expérience sur tous les appareils' },
              { title: 'Optimisation SEO', description: 'Optimisation SEO avancée pour une meilleure visibilité dans les moteurs de recherche' }
            ],
            aboutProject: [
              'Le projet Coiffeur est un site web complet créé pour un salon de coiffure professionnel. L\'application a été conçue pour présenter élégamment les services et faciliter le processus de réservation de rendez-vous pour les clients.',
              'Le site web a été construit en utilisant Next.js et React, garantissant un chargement rapide et une navigation fluide. Le système de réservation a été intégré avec la base de données Supabase, permettant la gestion de la disponibilité des rendez-vous en temps réel et les confirmations automatiques de réservation.',
              'Le design du site web a été soigneusement élaboré en utilisant Tailwind CSS, créant un aspect élégant et professionnel correspondant au caractère du salon. La mise en page responsive garantit une excellente expérience utilisateur sur les appareils mobiles et de bureau.',
              'Le projet comprend des sections dédiées pour les services féminins et masculins, une galerie de travaux, une liste de prix et un formulaire de contact. L\'optimisation SEO avancée aide à augmenter la visibilité du salon dans les résultats de recherche locaux.'
            ]
          }
        },
        sanabalance: {
          title: 'SanaBalance.ch – Plateforme de Massage',
          description: 'Plateforme de réservation moderne pour pratique de massage thérapeutique avec architecture monorepo, panneau admin et système de calendrier avancé.',
          detailPage: {
            fullDescription: 'Plateforme de réservation complète créée pour la pratique de massage thérapeutique SanaBalance.ch. Le projet utilise une architecture monorepo avec Turborepo, offrant des applications séparées pour les clients et les administrateurs, ainsi qu\'un système avancé de gestion des réservations.',
            features: [
              { title: 'Système de Réservation Avancé', description: 'Flux de réservation complet avec sélection de service, date, heure et authentification automatique de l\'utilisateur' },
              { title: 'Panneau Admin', description: 'Panneau protégé pour gérer les rendez-vous, la disponibilité, les services et les profils utilisateurs' },
              { title: 'Architecture Monorepo', description: 'Turborepo avec applications séparées (web, admin) et packages partagés (UI, core)' },
              { title: 'Gestion des Utilisateurs', description: 'Système d\'authentification des utilisateurs avec gestion sécurisée des accès' },
              { title: 'Design Responsive', description: 'Système de design élégant avec palette Sana Balance (Cream, Beige, Brown, Gold)' },
              { title: 'Haute Performance', description: 'Server-Side Rendering, optimisation des images et composants UI partagés' }
            ],
            aboutProject: [
              'SanaBalance.ch est une plateforme de réservation avancée conçue spécifiquement pour une pratique de massage thérapeutique. Le projet utilise une architecture monorepo moderne avec Turborepo, permettant une gestion efficace de plusieurs applications et packages partagés dans un seul dépôt.',
              'La plateforme se compose de deux applications principales: une application web pour les clients et un panneau admin pour le propriétaire de la pratique. Les deux applications partagent des composants UI communs et une logique métier, garantissant la cohérence et facilitant le développement. Le système de réservation a été intégré avec Supabase, offrant une gestion des rendez-vous en temps réel.',
              'Le design de la plateforme a été soigneusement élaboré en utilisant la palette de couleurs dédiée Sana Balance (Cream, Beige, Brown, Gold), créant un aspect élégant et apaisant correspondant au caractère de la pratique de massage. L\'utilisation de Tailwind CSS et Radix UI garantit la responsivité et l\'accessibilité sur tous les appareils.',
              'Le projet utilise les dernières technologies: Next.js 16 avec App Router, TypeScript pour la sécurité des types, TanStack Query pour la gestion de l\'état du serveur et Supabase comme backend. L\'architecture monorepo avec Turborepo permet des builds rapides et un partage efficace du code entre les applications.'
            ]
          }
        },
        vulkanizacja: {
          title: 'Vulkanizacja Precision',
          description: 'Service de pneus professionnel pour les plus exigeants. Un site web moderne avec un système de réservation en ligne avancé.',
          detailPage: {
            fullDescription: 'Un site web professionnel pour le service de pneus "Vulkanizacja Precision". Le projet a été créé pour les clients exigeant la plus haute qualité de service. Le site propose un système de réservation en ligne intuitif, facilitant la prise de rendez-vous pour des services tels que l\'étalonnage, l\'équilibrage et la sélection de pneus à un niveau technique.',
            features: [
              { title: 'Système de Réservation', description: 'Système de réservation en ligne intégré permettant une prise de rendez-vous facile et rapide' },
              { title: 'Présentation de l\'Offre', description: 'Description détaillée des services incluant l\'étalonnage, l\'équilibrage et la sélection des pneus' },
              { title: 'Liste de Prix', description: 'Liste de prix transparente et facile à naviguer des services de vulcanisation proposés' },
              { title: 'Réactivité', description: 'Adaptation complète aux appareils mobiles pour le confort des clients en déplacement' },
              { title: 'Mode Sombre/Clair', description: 'Prise en charge intégrée des thèmes clairs/sombres s\'adaptant aux préférences de l\'utilisateur' },
              { title: 'Design Moderne', description: 'Interface minimaliste et technique renforçant la confiance et une image professionnelle' }
            ],
            aboutProject: [
              'Vulkanizacja Precision est le projet d\'un site web vitrine moderne pour un service de pneus professionnel. L\'objectif principal était de créer une plateforme qui reflète l\'approche technique et précise de l\'entreprise face aux services proposés.',
              'Un élément clé du site est le système de réservation intégré, qui automatise le processus de planification des rendez-vous et permet aux clients de choisir confortablement une heure appropriée depuis n\'importe quel appareil.',
              'Le projet se démarque par un design moderne et minimaliste avec prise en charge des modes sombre et clair. L\'interface a été conçue pour être aussi lisible et intuitive que possible, ce qui est crucial pour les clients recherchant une aide rapide ou des informations sur les services.',
              'Technologiquement, le site a été construit sur la base des dernières normes web, garantissant un chargement ultra-rapide et d\'excellents résultats dans les tests de performance (Core Web Vitals), ce qui se traduit par un meilleur positionnement SEO.'
            ]
          }
        },
        garageCustoms: {
          title: 'Garage Customs',
          description: 'Un site web moderne et dynamique pour un atelier de réparation automobile. Animations fluides, pleine réactivité et interface optimisée.',
          detailPage: {
            fullDescription: 'Un site web professionnel pour l\'atelier "Garage Customs". Le projet se distingue par une interface dynamique basée sur les dernières normes web. Il dispose d\'animations avancées, d\'une typographie moderne et d\'une mise en page entièrement réactive pour tout appareil.',
            features: [
              { title: 'Animations Avancées', description: 'Effets fluides FadeUp, SlideLeft et ScaleIn réagissant au défilement (Framer Motion)' },
              { title: 'Design Réactif', description: 'Adaptation complète de la mise en page pour smartphones, tablettes et ordinateurs de bureau' },
              { title: 'Optimisation des Images', description: 'Utilisation de Next.js Image pour le chargement paresseux de photos de haute qualité' },
              { title: 'Contact Interactif', description: 'Une modale avec formulaire de contact et carte Google intégrée pour faciliter l\'accès' },
              { title: 'Typographie Moderne', description: 'Combinaison élégante de polices Google (Oswald pour les titres et Inter pour le contenu)' },
              { title: 'Déploiement Rapide', description: 'Hébergement continu sur la plateforme Vercel avec intégration CI/CD via GitHub' }
            ],
            aboutProject: [
              'Garage Customs est un site web moderne conçu spécifiquement pour un atelier de réparation automobile professionnel. L\'objectif principal était de présenter l\'offre et le portfolio de manière dynamique et très engageante en utilisant les dernières technologies.',
              'L\'interface utilisateur exploite pleinement le potentiel de la bibliothèque Framer Motion pour créer des animations de défilement avancées. Grâce à divers effets d\'entrée, la page "prend vie", encourageant l\'utilisateur à explorer davantage et construisant une image de marque moderne.',
              'Le projet repose sur de solides fondations technologiques – une combinaison de Next.js 16, React 19, JavaScript et TypeScript. Les performances ont été maximisées grâce à un système de chargement paresseux et d\'optimisation d\'images via les mécanismes intégrés du framework.',
              'La section contact propose une modale interactive et une carte Google intégrée qui guide les clients directement vers l\'atelier. Le design rapide et réactif garantit un fonctionnement sans faille sur les appareils mobiles, et l\'ensemble du processus de déploiement (CI/CD) est géré via Vercel et GitHub.'
            ]
          }
        },
        pasiekaZlotyNektar: {
          title: 'Rucher Nectar d\'Or',
          description: 'Landing Page moderne et entièrement responsive pour un rucher familial. Design premium avec animations fluides et optimisation maximale des performances.',
          detailPage: {
            fullDescription: 'Site web professionnel One-Page pour un rucher familial de Kazimierz Dolny. Le projet se distingue par un design moderne Premium/Dark Mode, des animations fluides et une optimisation extrême des performances basée sur Vanilla JS sans frameworks lourds.',
            features: [
              { title: 'Multilingue (i18n)', description: 'Module de traduction personnalisé supportant 5 langues (PL, EN, DE, IT, FR) avec stockage des préférences dans localStorage' },
              { title: 'Performance Maximale', description: 'Critical CSS inline, chargement asynchrone, format WebP, Google Maps Facade Pattern pour FCP ultra-rapide' },
              { title: 'Animations Fluides', description: 'Lenis Smooth Scrolling, GSAP Parallax (gouttes de miel tombantes), IntersectionObserver API pour effets slide-in' },
              { title: 'Grille de Produits Asymétrique', description: 'Structure magazine élégante avec panneaux Glassmorphism et ratios d\'aspect dédiés' },
              { title: 'Vanilla JavaScript', description: 'Stack léger sans React/Vue - ES6+ pur pour vitesse maximale et taille de bundle minimale' },
              { title: 'Sticky Mobile CTA', description: 'Bouton "Appeler" flottant pour utilisateurs mobiles avec apparition intelligente après défilement' }
            ],
            aboutProject: [
              'Rucher Nectar d\'Or est une Landing Page moderne créée pour un rucher familial offrant du miel 100% naturel, cru et non pasteurisé. L\'objectif principal était de présenter l\'offre de manière premium tout en maintenant des performances maximales.',
              'Le projet a été construit sur un stack technologique léger avec Vanilla JavaScript, éliminant les frameworks lourds comme React ou Vue. En conséquence, le site atteint des temps de chargement ultra-rapides et d\'excellents scores PageSpeed Insights.',
              'L\'interface utilise des techniques d\'optimisation avancées: Critical CSS inline, chargement asynchrone des ressources, format WebP pour tous les graphiques et Google Maps Facade Pattern. Les animations basées sur GSAP et IntersectionObserver API garantissent la fluidité sans charge GPU sur les appareils mobiles.',
              'Le site offre un support multilingue complet grâce à un module i18n personnalisé, une grille de produits asymétrique avec effets Glassmorphism et des effets parallax uniques (gouttes de miel tombantes). Le déploiement sur Vercel avec Edge Caching garantit disponibilité globale et vitesse.'
            ]
          }
        },
        icemania: {
          title: 'Icemania',
          description: 'Application web moderne et multilingue pour une glacerie artisanale. Menu complet, commandes en ligne et animations GSAP avancées.',
          detailPage: {
            fullDescription: 'Application web complète pour la glacerie artisanale Icemania. Le projet offre un menu produits complet, système de commande, panneau compte utilisateur et support pour 3 langues (PL, EN, DE) avec animations professionnelles basées sur le défilement.',
            features: [
              { title: 'Système Multilingue', description: 'Système i18n personnalisé supportant 3 langues (Polonais, Anglais, Allemand) avec ~300 clés de traduction et persistance dans localStorage' },
              { title: 'Animations Avancées', description: 'GSAP 3.14 avec ScrollTrigger pour animations basées sur le défilement, effets parallax et animations de cartes échelonnées' },
              { title: 'Menu & Commandes', description: 'Menu produits complet avec filtrage, détails produit, panier et système de commande' },
              { title: 'Panneau Utilisateur', description: 'Authentification avec AuthContext, panneau commandes (actif/archive), profil utilisateur et historique achats' },
              { title: 'Design Réactif', description: 'Approche mobile-first avec MobileBottomNav dédié, layouts adaptatifs et système de design personnalisé' },
              { title: 'Optimisation Performance', description: 'Next.js 16 avec Turbopack, React Compiler, optimisation automatique images et code splitting' }
            ],
            aboutProject: [
              'Icemania est une application web moderne créée pour une glacerie artisanale offrant des glaces naturelles. L\'objectif principal était de créer une plateforme intuitive pour parcourir le menu, passer des commandes en ligne et gérer les comptes utilisateurs.',
              'L\'application a été construite avec les dernières technologies: Next.js 16 avec App Router, React 19 et TypeScript. Elle utilise un système multilingue personnalisé supportant 3 langues avec persistance complète du choix utilisateur. Le système de design repose sur une palette de couleurs personnalisée (#5C1A1B, #B4CFB0, #F9F5E7) et Tailwind CSS.',
              'Un élément clé de l\'UX sont les animations GSAP avancées avec ScrollTrigger, créant des transitions fluides et professionnelles et des effets parallax. L\'application offre une fonctionnalité e-commerce complète: navigation menu, filtrage produits, ajout au panier, gestion commandes et panneau utilisateur avec historique achats.',
              'Le projet se distingue par une architecture basée sur React Context API (LanguageContext, AuthContext), custom hooks pour logique réutilisable et pattern Server/Client Components. Le déploiement sur Vercel avec optimisation automatique des images et code splitting garantit chargement ultra-rapide et excellentes performances.'
            ]
          }
        },
      },
    },
    testimonials: {
      label: 'Références',
      title: 'Voix de confiance.',
      description: 'Avis de clients satisfaits avec qui j\'ai eu le plaisir de travailler.',
      readMore: 'Lire la suite',
      close: 'Fermer',
      visitWebsite: 'Visiter le site',
    },
    contact: {
      label: 'Contact',
      title: 'Commençons un projet.',
      description: 'Vous avez une idée pour un produit numérique ? J\'aimerais en discuter. Décrivez votre projet et je répondrai dans les 24 heures avec une proposition de collaboration.',
      info: {
        email: 'Email',
        phone: 'Téléphone',
        location: 'Localisation',
      },
      emailValue: 'andrzejmich2@gmail.com',
      phoneValue: '+41 78 206 73 79',
      locationValue: 'Rüti, Suisse',
      availability: 'Disponible pour de nouveaux projets',
      availabilityDesc: 'J\'accepte actuellement des commandes. Temps de réponse : jusqu\'\u00e0 24h.',
    },
    footer: {
      description: 'Je crée des applications et des sites web modernes qui combinent fonctionnalité et beau design. Chaque projet est une nouvelle aventure dans le monde de la technologie.',
      menu: 'Menu',
      contactTitle: 'Contact',
      rights: 'Tous droits réservés.',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions d\'Utilisation',
      legal: 'Informations légales',
    },
    cookies: {
      title: 'Nous utilisons des cookies',
      description: 'Ce site web utilise des cookies pour vous garantir la meilleure expérience sur notre site web. Nous les utilisons à des fins analytiques et pour personnaliser le contenu. En continuant à utiliser le site, vous consentez à leur utilisation conformément à notre',
      policyLink: 'Politique de confidentialité',
      accept: 'Je comprends et j\'accepte',
    },
    privacyPage: {
      backToHome: 'Retour à l\'accueil',
      title: 'Politique de Confidentialité',
      lastUpdated: 'Dernière mise à jour',
      sections: {
        general: {
          title: 'I. Dispositions Générales et Responsable du Traitement',
          content: [
            'Le responsable du traitement de vos données personnelles est Andrzej Mich.',
            'La présente Politique de Confidentialité établit les principes de traitement et de protection des données personnelles fournies par les utilisateurs dans le cadre de l\'utilisation du site web disponible à l\'adresse https://andrzejmich.ch.',
            'Le Responsable déclare qu\'il traite les données personnelles conformément au Règlement (UE) 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l\'égard du traitement des données à caractère personnel (Règlement Général sur la Protection des Données, RGPD).'
          ]
        },
        purpose: {
          title: 'II. Finalité et Portée de la Collecte de Données',
          intro: 'Les données personnelles des utilisateurs sont collectées exclusivement pour:',
          items: [
            'répondre aux demandes envoyées via le formulaire de contact,',
            'présenter une offre et éventuelle conclusion d\'un contrat de service,',
            'assurer le bon fonctionnement du site web.'
          ],
          outro: 'La portée des données collectées peut inclure: nom et prénom, adresse e-mail, numéro de téléphone et autres informations fournies volontairement dans le contenu du message.'
        },
        rights: {
          title: 'III. Droits des Utilisateurs',
          intro: 'Chaque utilisateur a le droit de:',
          items: [
            'accéder à ses données et à leur rectification, suppression ou limitation du traitement,',
            's\'opposer au traitement,',
            'portabilité des données,',
            'retirer son consentement au traitement à tout moment sans affecter la légalité du traitement.'
          ],
          outro: 'Pour exercer vos droits, veuillez nous contacter à: andrzejmich2@gmail.com.'
        },
        cookies: {
          title: 'IV. Cookies',
          content: [
            'Le site web utilise des cookies pour son bon fonctionnement, ainsi qu\'\u00e0 des fins analytiques et statistiques (par exemple, détermination du nombre de visites de la page).',
            'L\'utilisateur peut modifier indépendamment les paramètres des cookies à tout moment, en spécifiant les conditions de leur stockage et d\'accès à l\'appareil de l\'utilisateur. Les paramètres peuvent être modifiés via les paramètres du navigateur web.'
          ]
        }
      }
    },
    termsPage: {
      backToHome: 'Retour à l\'accueil',
      title: 'Conditions Générales',
      lastUpdated: 'Dernière mise à jour',
      sections: {
        general: {
          title: '1. Dispositions Générales',
          content: 'Ces conditions générales régissent l\'utilisation du site web portfolio d\'Andrzej Mich. En utilisant le site web, vous acceptez toutes les dispositions de ces conditions générales.'
        },
        definitions: {
          title: '2. Définitions',
          content: 'Site web - site web portfolio disponible sur andrzejmich.ch.\nUtilisateur - personne physique utilisant le site web.\nAdministrateur - Andrzej Mich, propriétaire du site web.'
        },
        usage: {
          title: '3. Conditions d\'Utilisation',
          content: [
            'L\'Utilisateur est tenu d\'utiliser le Site web conformément à la loi applicable, aux normes sociales et aux bonnes pratiques.',
            'Il est interdit à l\'Utilisateur de fournir du contenu illégal, y compris l\'envoi de spam via le formulaire de contact.'
          ]
        },
        ip: {
          title: '4. Propriété Intellectuelle',
          content: 'Tous les matériaux fournis sur le Site web, y compris le texte, les graphiques, les logos et le code source, sont la propriété de l\'Administrateur ou sont utilisés sous des licences appropriées et sont soumis à une protection légale.'
        }
      }
    },
  },
} as const;

export type TranslationKey = keyof typeof translations.pl;
