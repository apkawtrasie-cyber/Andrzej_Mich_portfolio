import type { Language } from "./config";

type Faq = { q: string; a: string };

export type HomeCopy = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    keywords: string[];
  };
  navProcess: string;
  hero: {
    eyebrow: string;
    pre: string;
    accent: string;
    post: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badgeTitle: string;
    badgeSub: string;
    portraitAlt: string;
  };
  stats: { years: string; response: string; trusted: string };
  projects: { label: string; title: string; all: string; caseStudy: string; featured: string };
  services: {
    label: string;
    title: string;
    visibility: { title: string; sub: string };
    apps: { title: string; sub: string };
  };
  process: {
    label: string;
    title: string;
    intro: string;
    steps: { title: string; text: string }[];
  };
  about: { label: string; hello: string };
  testimonials: { label: string; title: string };
  faq: { label: string; title: string; items: Faq[] };
  contact: {
    label: string;
    title: string;
    projectType: string;
    types: string[];
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    addressLabel: string;
  };
};

export const home: Record<Language, HomeCopy> = {
  pl: {
    meta: {
      title: "Strony internetowe i aplikacje mobilne – Szwajcaria i Polska",
      description:
        "Andrzej Mich – freelance Full-Stack & Mobile Developer z Rüti (Zurych). Strony WWW, PWA i aplikacje mobilne (Flutter, Kotlin, Swift) dla firm w Szwajcarii i Polsce. SEO, Wizytówka Google. Odpowiedź w 24 h.",
      ogLocale: "pl_PL",
      keywords: [
        "strony internetowe Szwajcaria",
        "programista Szwajcaria",
        "tworzenie stron internetowych",
        "aplikacje mobilne",
        "PWA",
        "SEO Polska",
        "Wizytówka Google",
        "freelancer Next.js",
        "polski programista w Szwajcarii",
      ],
    },
    navProcess: "Proces",
    hero: {
      eyebrow: "Full-stack & mobile developer · Rüti, Szwajcaria",
      pre: "Strony i aplikacje, które",
      accent: "pracują",
      post: "na Twój biznes.",
      description:
        "Projektuję i wdrażam strony, PWA oraz aplikacje mobilne dla firm — od salonu fryzjerskiego po platformy z panelem administracyjnym. Jeden kontakt od pomysłu do wdrożenia, terminowo i w budżecie.",
      ctaPrimary: "Opowiedz o projekcie",
      ctaSecondary: "Zobacz projekty",
      badgeTitle: "Przyjmuję nowe projekty",
      badgeSub: "Odpowiedź w ciągu 24 godzin",
      portraitAlt: "Andrzej Mich – programista Full-Stack i Mobile, Rüti, Szwajcaria",
    },
    stats: {
      years: "lat doświadczenia w web i mobile",
      response: "czas odpowiedzi na zapytanie",
      trusted: "Zaufali mi",
    },
    projects: {
      label: "Realizacje",
      title: "Projekty, które działają dziś u klientów.",
      all: "Wszystkie projekty",
      caseStudy: "Zobacz case study",
      featured: "Wyróżniony projekt",
    },
    services: {
      label: "Usługi",
      title: "Czego potrzebujesz?",
      visibility: { title: "Widoczność w sieci", sub: "Gdy Twój biznes ma być znaleziony." },
      apps: { title: "Aplikacje", sub: "Gdy Twój biznes potrzebuje narzędzia." },
    },
    process: {
      label: "Jak pracuję",
      title: "Wiesz, co się dzieje — na każdym etapie.",
      intro:
        "Komunikacja mailowa, regularne raporty i czysty, udokumentowany kod. Bez znikania na tygodnie.",
      steps: [
        { title: "Rozmowa", text: "Krótka rozmowa o celach, odbiorcach i budżecie. Bez zobowiązań." },
        { title: "Plan i wycena", text: "Zakres podzielony na kamienie milowe z jasnymi terminami i kosztami." },
        { title: "Budowa", text: "Regularne raporty i podgląd postępów na żywo. Feedback na bieżąco." },
        { title: "Wdrożenie i opieka", text: "Publikacja, dokumentacja i architektura gotowa na rozwój firmy." },
      ],
    },
    about: { label: "O mnie", hello: "Cześć, jestem Andrzej." },
    testimonials: { label: "Opinie", title: "Co mówią klienci." },
    faq: {
      label: "FAQ",
      title: "Najczęstsze pytania.",
      items: [
        {
          q: "Ile kosztuje strona internetowa lub aplikacja?",
          a: "Cena zależy od zakresu. Po krótkiej rozmowie przygotowuję wycenę z podziałem na kamienie milowe, żeby koszty były jasne od początku.",
        },
        {
          q: "Czy pracujesz z klientami ze Szwajcarii i z Polski?",
          a: "Tak. Mieszkam w Rüti (kanton Zurych) i obsługuję firmy w Szwajcarii oraz w Polsce. Strony przygotowuję w wielu językach: PL, DE, FR, IT i EN.",
        },
        {
          q: "Jak długo trwa realizacja?",
          a: "Czas zależy od zakresu — strona firmowa to zwykle kilka tygodni, aplikacja lub platforma z panelem administracyjnym trwa dłużej. Terminy ustalamy w planie przed startem prac.",
        },
        {
          q: "Czy zadbasz o SEO i widoczność w Google?",
          a: "Tak. Każda strona ma poprawną strukturę techniczną, dane strukturalne, hreflang i szybkie ładowanie. Dodatkowo zakładam i optymalizuję Wizytówkę Google oraz piszę treści SEO.",
        },
      ],
    },
    contact: {
      label: "Kontakt",
      title: "Zacznijmy projekt.",
      projectType: "Czego dotyczy projekt?",
      types: ["Strona WWW", "Aplikacja mobilna", "PWA", "Google / SEO"],
      name: "Imię i nazwisko",
      email: "E-mail",
      message: "Krótko o projekcie",
      send: "Wyślij zapytanie",
      sending: "Wysyłanie…",
      success: "Dziękuję! Odpiszę w ciągu 24 godzin.",
      error: "Nie udało się wysłać. Napisz bezpośrednio na e-mail.",
      addressLabel: "Adres",
    },
  },

  de: {
    meta: {
      title: "Webentwicklung & App-Entwicklung Schweiz (Zürich)",
      description:
        "Andrzej Mich – freiberuflicher Full-Stack & Mobile Developer in Rüti ZH. Websites, PWAs und Mobile Apps (Flutter, Kotlin, Swift) für KMU in der Schweiz und Polen. SEO, Google-Unternehmensprofil. Antwort in 24 h.",
      ogLocale: "de_CH",
      keywords: [
        "Webentwickler Schweiz",
        "Webentwicklung Zürich",
        "Website erstellen lassen Schweiz",
        "App Entwicklung Schweiz",
        "PWA Entwicklung",
        "SEO Schweiz",
        "Google Unternehmensprofil",
        "Freelancer Next.js",
        "Webdesign Zürcher Oberland",
      ],
    },
    navProcess: "Ablauf",
    hero: {
      eyebrow: "Full-Stack & Mobile Developer · Rüti ZH, Schweiz",
      pre: "Websites und Apps, die",
      accent: "arbeiten",
      post: "für Ihr Geschäft.",
      description:
        "Ich entwickle Websites, PWAs und Mobile Apps für Unternehmen — vom Friseursalon bis zur Plattform mit Admin-Panel. Ein Ansprechpartner von der Idee bis zum Launch, termingerecht und im Budget.",
      ctaPrimary: "Projekt besprechen",
      ctaSecondary: "Projekte ansehen",
      badgeTitle: "Neue Projekte willkommen",
      badgeSub: "Antwort innerhalb von 24 Stunden",
      portraitAlt: "Andrzej Mich – Full-Stack & Mobile Developer, Rüti ZH, Schweiz",
    },
    stats: {
      years: "Jahre Erfahrung in Web & Mobile",
      response: "Antwortzeit auf Anfragen",
      trusted: "Vertrauen mir",
    },
    projects: {
      label: "Referenzen",
      title: "Projekte, die heute bei Kunden laufen.",
      all: "Alle Projekte",
      caseStudy: "Case Study ansehen",
      featured: "Ausgewähltes Projekt",
    },
    services: {
      label: "Leistungen",
      title: "Was brauchen Sie?",
      visibility: { title: "Sichtbarkeit im Netz", sub: "Wenn Ihr Unternehmen gefunden werden soll." },
      apps: { title: "Apps", sub: "Wenn Ihr Unternehmen ein Werkzeug braucht." },
    },
    process: {
      label: "Ablauf",
      title: "Sie wissen, was passiert — in jeder Phase.",
      intro:
        "Kommunikation per E-Mail, regelmässige Berichte und sauberer, dokumentierter Code. Kein tagelanges Verschwinden.",
      steps: [
        { title: "Gespräch", text: "Kurzes Gespräch über Ziele, Zielgruppe und Budget. Unverbindlich." },
        { title: "Plan & Offerte", text: "Der Umfang wird in Meilensteine mit klaren Terminen und Kosten gegliedert." },
        { title: "Umsetzung", text: "Regelmässige Berichte und Live-Vorschau des Fortschritts. Laufendes Feedback." },
        { title: "Launch & Betreuung", text: "Veröffentlichung, Dokumentation und eine Architektur, die mit Ihrem Unternehmen wächst." },
      ],
    },
    about: { label: "Über mich", hello: "Hallo, ich bin Andrzej." },
    testimonials: { label: "Stimmen", title: "Was Kunden sagen." },
    faq: {
      label: "FAQ",
      title: "Häufige Fragen.",
      items: [
        {
          q: "Was kostet eine Website oder App?",
          a: "Der Preis hängt vom Umfang ab. Nach einem kurzen Gespräch erstelle ich eine Offerte mit Meilensteinen, damit die Kosten von Anfang an klar sind.",
        },
        {
          q: "Arbeiten Sie mit Kunden aus der Schweiz und aus Polen?",
          a: "Ja. Ich lebe in Rüti (Kanton Zürich) und betreue Unternehmen in der Schweiz und in Polen. Websites setze ich mehrsprachig um: PL, DE, FR, IT und EN.",
        },
        {
          q: "Wie lange dauert die Umsetzung?",
          a: "Das hängt vom Umfang ab — eine Firmenwebsite dauert in der Regel einige Wochen, eine App oder Plattform mit Admin-Panel länger. Termine legen wir vor dem Start im Plan fest.",
        },
        {
          q: "Kümmern Sie sich um SEO und die Sichtbarkeit bei Google?",
          a: "Ja. Jede Website hat eine saubere technische Struktur, strukturierte Daten, hreflang und schnelle Ladezeiten. Zusätzlich richte ich das Google-Unternehmensprofil ein und optimiere es, und schreibe SEO-Texte.",
        },
      ],
    },
    contact: {
      label: "Kontakt",
      title: "Starten wir Ihr Projekt.",
      projectType: "Worum geht es?",
      types: ["Website", "Mobile App", "PWA", "Google / SEO"],
      name: "Name",
      email: "E-Mail",
      message: "Kurz zum Projekt",
      send: "Anfrage senden",
      sending: "Wird gesendet…",
      success: "Danke! Ich antworte innerhalb von 24 Stunden.",
      error: "Senden fehlgeschlagen. Schreiben Sie mir direkt per E-Mail.",
      addressLabel: "Adresse",
    },
  },

  en: {
    meta: {
      title: "Web & Mobile App Developer in Switzerland (Zurich) and Poland",
      description:
        "Andrzej Mich – freelance Full-Stack & Mobile Developer based in Rüti ZH. Websites, PWAs and mobile apps (Flutter, Kotlin, Swift) for businesses in Switzerland and Poland. SEO and Google Business Profile. Reply within 24 h.",
      ogLocale: "en_GB",
      keywords: [
        "web developer Switzerland",
        "freelance developer Zurich",
        "mobile app developer Switzerland",
        "PWA development",
        "Next.js developer",
        "Flutter developer",
        "SEO Switzerland",
        "Google Business Profile setup",
      ],
    },
    navProcess: "Process",
    hero: {
      eyebrow: "Full-stack & mobile developer · Rüti ZH, Switzerland",
      pre: "Websites and apps that",
      accent: "work",
      post: "for your business.",
      description:
        "I design and ship websites, PWAs and mobile apps for businesses — from a hair salon to platforms with an admin panel. One contact from idea to launch, on time and on budget.",
      ctaPrimary: "Tell me about your project",
      ctaSecondary: "See projects",
      badgeTitle: "Open to new projects",
      badgeSub: "Reply within 24 hours",
      portraitAlt: "Andrzej Mich – Full-Stack & Mobile Developer, Rüti ZH, Switzerland",
    },
    stats: {
      years: "years of web & mobile experience",
      response: "response time to enquiries",
      trusted: "Trusted by",
    },
    projects: {
      label: "Work",
      title: "Projects running for clients today.",
      all: "All projects",
      caseStudy: "View case study",
      featured: "Featured project",
    },
    services: {
      label: "Services",
      title: "What do you need?",
      visibility: { title: "Online visibility", sub: "When your business needs to be found." },
      apps: { title: "Apps", sub: "When your business needs a tool." },
    },
    process: {
      label: "How I work",
      title: "You know what's happening — at every stage.",
      intro:
        "Email communication, regular progress reports and clean, documented code. No disappearing for weeks.",
      steps: [
        { title: "Conversation", text: "A short chat about goals, audience and budget. No obligation." },
        { title: "Plan & quote", text: "Scope split into milestones with clear deadlines and costs." },
        { title: "Build", text: "Regular reports and a live preview of progress. Feedback as we go." },
        { title: "Launch & care", text: "Release, documentation and an architecture ready for your growth." },
      ],
    },
    about: { label: "About", hello: "Hi, I'm Andrzej." },
    testimonials: { label: "Reviews", title: "What clients say." },
    faq: {
      label: "FAQ",
      title: "Frequently asked questions.",
      items: [
        {
          q: "How much does a website or app cost?",
          a: "It depends on the scope. After a short conversation I prepare a quote split into milestones, so costs are clear from the start.",
        },
        {
          q: "Do you work with clients in Switzerland and Poland?",
          a: "Yes. I live in Rüti (canton of Zurich) and work with businesses in Switzerland and Poland. I build multilingual sites in PL, DE, FR, IT and EN.",
        },
        {
          q: "How long does a project take?",
          a: "It depends on the scope — a company website usually takes a few weeks, an app or a platform with an admin panel takes longer. Deadlines are agreed in the plan before work starts.",
        },
        {
          q: "Will you take care of SEO and Google visibility?",
          a: "Yes. Every site ships with clean technical structure, structured data, hreflang and fast loading. I also set up and optimise your Google Business Profile and write SEO content.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Let's start a project.",
      projectType: "What is the project about?",
      types: ["Website", "Mobile app", "PWA", "Google / SEO"],
      name: "Full name",
      email: "Email",
      message: "Briefly about the project",
      send: "Send enquiry",
      sending: "Sending…",
      success: "Thank you! I'll reply within 24 hours.",
      error: "Could not send. Please email me directly.",
      addressLabel: "Address",
    },
  },

  it: {
    meta: {
      title: "Sviluppo siti web e app mobile in Svizzera (Zurigo)",
      description:
        "Andrzej Mich – sviluppatore Full-Stack & Mobile freelance a Rüti ZH. Siti web, PWA e app mobile (Flutter, Kotlin, Swift) per aziende in Svizzera e Polonia. SEO, profilo Google Business. Risposta entro 24 h.",
      ogLocale: "it_CH",
      keywords: [
        "sviluppatore web Svizzera",
        "creazione siti web Svizzera",
        "sviluppo app mobile Svizzera",
        "PWA",
        "SEO Svizzera",
        "profilo Google Business",
      ],
    },
    navProcess: "Processo",
    hero: {
      eyebrow: "Full-stack & mobile developer · Rüti ZH, Svizzera",
      pre: "Siti web e app che",
      accent: "lavorano",
      post: "per il tuo business.",
      description:
        "Progetto e realizzo siti web, PWA e app mobile per le aziende — dal salone di parrucchiere alle piattaforme con pannello di amministrazione. Un unico referente dall'idea al lancio, nei tempi e nel budget.",
      ctaPrimary: "Racconta il tuo progetto",
      ctaSecondary: "Vedi i progetti",
      badgeTitle: "Nuovi progetti benvenuti",
      badgeSub: "Risposta entro 24 ore",
      portraitAlt: "Andrzej Mich – sviluppatore Full-Stack e Mobile, Rüti ZH, Svizzera",
    },
    stats: {
      years: "anni di esperienza in web e mobile",
      response: "tempo di risposta alle richieste",
      trusted: "Hanno scelto me",
    },
    projects: {
      label: "Progetti",
      title: "Progetti che funzionano oggi presso i clienti.",
      all: "Tutti i progetti",
      caseStudy: "Vedi il case study",
      featured: "Progetto in evidenza",
    },
    services: {
      label: "Servizi",
      title: "Di cosa hai bisogno?",
      visibility: { title: "Visibilità online", sub: "Quando la tua attività deve farsi trovare." },
      apps: { title: "App", sub: "Quando la tua attività ha bisogno di uno strumento." },
    },
    process: {
      label: "Come lavoro",
      title: "Sai cosa succede — in ogni fase.",
      intro:
        "Comunicazione via e-mail, report regolari e codice pulito e documentato. Niente sparizioni per settimane.",
      steps: [
        { title: "Colloquio", text: "Breve conversazione su obiettivi, pubblico e budget. Senza impegno." },
        { title: "Piano e preventivo", text: "Ambito suddiviso in milestone con scadenze e costi chiari." },
        { title: "Sviluppo", text: "Report regolari e anteprima dal vivo dei progressi. Feedback continuo." },
        { title: "Lancio e assistenza", text: "Pubblicazione, documentazione e un'architettura pronta a crescere." },
      ],
    },
    about: { label: "Chi sono", hello: "Ciao, sono Andrzej." },
    testimonials: { label: "Recensioni", title: "Cosa dicono i clienti." },
    faq: {
      label: "FAQ",
      title: "Domande frequenti.",
      items: [
        {
          q: "Quanto costa un sito web o un'app?",
          a: "Dipende dall'ambito. Dopo una breve conversazione preparo un preventivo suddiviso in milestone, così i costi sono chiari fin dall'inizio.",
        },
        {
          q: "Lavori con clienti in Svizzera e in Polonia?",
          a: "Sì. Vivo a Rüti (canton Zurigo) e lavoro con aziende in Svizzera e in Polonia. Realizzo siti multilingua in PL, DE, FR, IT ed EN.",
        },
        {
          q: "Quanto dura la realizzazione?",
          a: "Dipende dall'ambito — un sito aziendale richiede in genere alcune settimane, un'app o una piattaforma con pannello di amministrazione di più. Le scadenze si concordano nel piano prima dell'inizio.",
        },
        {
          q: "Ti occupi di SEO e visibilità su Google?",
          a: "Sì. Ogni sito ha una struttura tecnica corretta, dati strutturati, hreflang e caricamento veloce. Inoltre configuro e ottimizzo il profilo Google Business e scrivo contenuti SEO.",
        },
      ],
    },
    contact: {
      label: "Contatto",
      title: "Iniziamo il progetto.",
      projectType: "Di cosa si tratta?",
      types: ["Sito web", "App mobile", "PWA", "Google / SEO"],
      name: "Nome e cognome",
      email: "E-mail",
      message: "Breve descrizione del progetto",
      send: "Invia la richiesta",
      sending: "Invio in corso…",
      success: "Grazie! Risponderò entro 24 ore.",
      error: "Invio non riuscito. Scrivimi direttamente via e-mail.",
      addressLabel: "Indirizzo",
    },
  },

  fr: {
    meta: {
      title: "Création de sites web et d'applications mobiles en Suisse (Zurich)",
      description:
        "Andrzej Mich – développeur Full-Stack & Mobile freelance à Rüti ZH. Sites web, PWA et applications mobiles (Flutter, Kotlin, Swift) pour les entreprises en Suisse et en Pologne. SEO, fiche Google Business. Réponse sous 24 h.",
      ogLocale: "fr_CH",
      keywords: [
        "développeur web Suisse",
        "création de site web Suisse",
        "développement application mobile Suisse",
        "PWA",
        "SEO Suisse",
        "fiche Google Business",
      ],
    },
    navProcess: "Méthode",
    hero: {
      eyebrow: "Full-stack & mobile developer · Rüti ZH, Suisse",
      pre: "Des sites web et applications qui",
      accent: "travaillent",
      post: "pour votre entreprise.",
      description:
        "Je conçois et déploie des sites web, PWA et applications mobiles pour les entreprises — du salon de coiffure aux plateformes avec panneau d'administration. Un seul interlocuteur de l'idée au lancement, dans les délais et le budget.",
      ctaPrimary: "Parlez-moi de votre projet",
      ctaSecondary: "Voir les projets",
      badgeTitle: "Ouvert aux nouveaux projets",
      badgeSub: "Réponse sous 24 heures",
      portraitAlt: "Andrzej Mich – développeur Full-Stack et Mobile, Rüti ZH, Suisse",
    },
    stats: {
      years: "ans d'expérience web et mobile",
      response: "délai de réponse aux demandes",
      trusted: "Ils m'ont fait confiance",
    },
    projects: {
      label: "Réalisations",
      title: "Des projets qui fonctionnent aujourd'hui chez mes clients.",
      all: "Tous les projets",
      caseStudy: "Voir l'étude de cas",
      featured: "Projet à la une",
    },
    services: {
      label: "Services",
      title: "De quoi avez-vous besoin ?",
      visibility: { title: "Visibilité en ligne", sub: "Quand votre entreprise doit être trouvée." },
      apps: { title: "Applications", sub: "Quand votre entreprise a besoin d'un outil." },
    },
    process: {
      label: "Ma méthode",
      title: "Vous savez ce qui se passe — à chaque étape.",
      intro:
        "Communication par e-mail, rapports réguliers et code propre et documenté. Pas de disparition pendant des semaines.",
      steps: [
        { title: "Échange", text: "Courte discussion sur les objectifs, le public et le budget. Sans engagement." },
        { title: "Plan et devis", text: "Périmètre découpé en jalons avec délais et coûts clairs." },
        { title: "Réalisation", text: "Rapports réguliers et aperçu en direct de l'avancement. Retours en continu." },
        { title: "Lancement et suivi", text: "Mise en ligne, documentation et architecture prête à accompagner votre croissance." },
      ],
    },
    about: { label: "À propos", hello: "Bonjour, je suis Andrzej." },
    testimonials: { label: "Avis", title: "Ce que disent les clients." },
    faq: {
      label: "FAQ",
      title: "Questions fréquentes.",
      items: [
        {
          q: "Combien coûte un site web ou une application ?",
          a: "Le prix dépend du périmètre. Après un court échange, je prépare un devis découpé en jalons, pour que les coûts soient clairs dès le départ.",
        },
        {
          q: "Travaillez-vous avec des clients en Suisse et en Pologne ?",
          a: "Oui. Je vis à Rüti (canton de Zurich) et travaille avec des entreprises en Suisse et en Pologne. Je réalise des sites multilingues en PL, DE, FR, IT et EN.",
        },
        {
          q: "Combien de temps dure la réalisation ?",
          a: "Cela dépend du périmètre — un site d'entreprise prend en général quelques semaines, une application ou une plateforme avec panneau d'administration davantage. Les délais sont fixés dans le plan avant le début.",
        },
        {
          q: "Vous occupez-vous du SEO et de la visibilité sur Google ?",
          a: "Oui. Chaque site a une structure technique propre, des données structurées, hreflang et un chargement rapide. Je configure aussi la fiche Google Business, je l'optimise et je rédige des contenus SEO.",
        },
      ],
    },
    contact: {
      label: "Contact",
      title: "Lançons votre projet.",
      projectType: "De quoi s'agit-il ?",
      types: ["Site web", "Application mobile", "PWA", "Google / SEO"],
      name: "Nom et prénom",
      email: "E-mail",
      message: "Brièvement sur le projet",
      send: "Envoyer la demande",
      sending: "Envoi en cours…",
      success: "Merci ! Je réponds sous 24 heures.",
      error: "Échec de l'envoi. Écrivez-moi directement par e-mail.",
      addressLabel: "Adresse",
    },
  },
};
