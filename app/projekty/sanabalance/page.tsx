"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Calendar, Shield, Layers, Users, Smartphone, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

const technologies = [
  "Next.js 16",
  "TypeScript",
  "Turborepo",
  "Supabase",
  "TanStack Query",
  "Tailwind CSS",
  "Radix UI",
  "Zod Validation",
  "date-fns"
];

const features = [
  {
    icon: Calendar,
    title: "Zaawansowany System Rezerwacji",
    description: "Pełny flow rezerwacji z wyborem usługi, daty, czasu i automatyczną autentykacją użytkownika"
  },
  {
    icon: Shield,
    title: "Panel Administracyjny",
    description: "Chroniony panel do zarządzania terminami, dostępnością, usługami i profilami użytkowników"
  },
  {
    icon: Layers,
    title: "Architektura Monorepo",
    description: "Turborepo z oddzielnymi aplikacjami (web, admin) i współdzielonymi pakietami (UI, core)"
  },
  {
    icon: Users,
    title: "Zarządzanie Użytkownikami",
    description: "Supabase Auth z Row Level Security i systemem uprawnień administratora"
  },
  {
    icon: Smartphone,
    title: "Responsywny Design",
    description: "Elegancki design system z paletą Sana Balance (Cream, Beige, Brown, Gold)"
  },
  {
    icon: Zap,
    title: "Wysoka Wydajność",
    description: "Server-Side Rendering, optymalizacja obrazów i współdzielone komponenty UI"
  }
];

export default function SanaBalancePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
        >
          <Link 
            href="/#projekty" 
            className="inline-flex items-center gap-2 text-mint hover:text-mint/80 transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            <span>Powrót do projektów</span>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <div className="relative h-[400px] rounded-2xl overflow-hidden border border-border">
              <Image
                src="/sanbalance.ch.png"
                alt="SanaBalance Platform"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="flex flex-col justify-center"
          >
            <p className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2">
              Platforma Rezerwacyjna
            </p>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl mb-4">
              SanaBalance.ch
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Nowoczesna, skalowalna platforma webowa dla praktyki masażu terapeutycznego z architekturą 
              monorepo. Projekt obejmuje publiczną stronę z systemem rezerwacji oraz zaawansowany panel 
              administracyjny do zarządzania terminami i dostępnością.
            </p>
            <a
              href="https://sanabalance.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-mint text-background px-6 py-3 rounded-lg font-semibold hover:bg-mint/90 transition-colors w-fit"
            >
              <span>Zobacz Live Demo</span>
              <ExternalLink size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="mb-16"
        >
          <h2 className="font-heading font-bold text-3xl mb-8">Kluczowe Funkcjonalności</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={i + 4}
                className="bg-surface border border-border rounded-xl p-6 hover:border-mint/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-mint/10 flex items-center justify-center mb-4">
                  <feature.icon className="text-mint" size={24} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-muted leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={10}
        >
          <h2 className="font-heading font-bold text-3xl mb-6">Stack Technologiczny</h2>
          <div className="bg-surface border border-border rounded-xl p-8">
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <Badge key={tech} variant="default" className="text-base py-2 px-4">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={11}
          className="mt-16"
        >
          <h2 className="font-heading font-bold text-3xl mb-6">O Platformie</h2>
          <div className="bg-surface border border-border rounded-xl p-8">
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                <strong className="text-foreground">SanaBalance.ch</strong> to kompleksowa platforma rezerwacyjna 
                stworzona dla praktyki masażu terapeutycznego. Projekt wykorzystuje nowoczesną architekturę monorepo 
                opartą na Turborepo, co zapewnia skalowalność, łatwość utrzymania i współdzielenie kodu między 
                aplikacjami.
              </p>
              
              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Architektura Monorepo</h3>
              <p>
                Platforma składa się z dwóch głównych aplikacji Next.js oraz zestawu współdzielonych pakietów. 
                <strong className="text-foreground"> Aplikacja kliencka (web)</strong> oferuje publiczną stronę 
                z prezentacją usług i pełnym systemem rezerwacji. <strong className="text-foreground">Panel 
                administracyjny (admin)</strong> umożliwia zarządzanie terminami, dostępnością czasową, usługami 
                i profilami użytkowników. Współdzielone pakiety zawierają bibliotekę komponentów UI, logikę biznesową, 
                typy TypeScript i schematy walidacji Zod.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">System Rezerwacji</h3>
              <p>
                Proces rezerwacji został zaprojektowany jako intuicyjny, czterostopniowy flow. Klient wybiera usługę 
                z dostępnych opcji masażu, następnie wybiera datę i godzinę z kalendarza dostępności. System 
                automatycznie weryfikuje wolne terminy i prezentuje tylko dostępne sloty czasowe. W trzecim kroku 
                następuje autentykacja użytkownika (login lub rejestracja), a na końcu wyświetlane jest podsumowanie 
                rezerwacji z możliwością jej potwierdzenia.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Panel Administracyjny</h3>
              <p>
                Panel administracyjny jest chroniony przez system autentykacji Supabase z flagą 
                <code className="text-mint bg-mint/10 px-2 py-1 rounded mx-1">is_admin</code> w profilu użytkownika. 
                Administratorzy mają dostęp do dashboardu z przeglądem nadchodzących terminów, mogą zarządzać 
                wszystkimi rezerwacjami (potwierdzanie, anulowanie), definiować dostępność czasową dla poszczególnych 
                usług, edytować katalog usług (nazwa, opis, czas trwania, cena) oraz przeglądać profile użytkowników.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Baza Danych i Bezpieczeństwo</h3>
              <p>
                Projekt wykorzystuje PostgreSQL przez Supabase z pełnym Row Level Security (RLS). Struktura bazy 
                obejmuje tabele: <code className="text-mint bg-mint/10 px-2 py-1 rounded">profiles</code> (profile 
                użytkowników z flagą admin), <code className="text-mint bg-mint/10 px-2 py-1 rounded">services</code> 
                (usługi masażu), <code className="text-mint bg-mint/10 px-2 py-1 rounded">availability_slots</code> 
                (dostępne sloty czasowe) oraz <code className="text-mint bg-mint/10 px-2 py-1 rounded">appointments</code> 
                (potwierdzone rezerwacje). RLS zapewnia, że użytkownicy widzą tylko swoje rezerwacje, podczas gdy 
                administratorzy mają pełny dostęp do wszystkich danych.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Design System</h3>
              <p>
                Platforma wykorzystuje dedykowany design system Sana Balance z elegancką paletą kolorów: Cream 
                (#F5F1ED) jako główny kolor tła, Beige (#E8DDD3) dla sekundárnych elementów, Brown (#8B7355) dla 
                tekstów i akcentów oraz Gold (#C9A87C) dla call-to-action. Typografia łączy czcionkę Georgia dla 
                nagłówków z Inter dla treści, tworząc profesjonalny i przystępny wygląd. Wszystkie komponenty 
                wykorzystują zaokrąglone rogi (2rem) i miękkie cienie dla spójnego, nowoczesnego designu.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Technologie i Narzędzia</h3>
              <p>
                Frontend został zbudowany w React 18+ z Next.js 16 wykorzystującym App Router i Server-Side Rendering. 
                TypeScript w trybie strict zapewnia bezpieczeństwo typów w całym projekcie. TanStack Query zarządza 
                stanem serwera i cache'owaniem danych. Tailwind CSS z customowym theme'em odpowiada za stylizację, 
                a Radix UI dostarcza dostępne, headless komponenty UI. Walidacja danych odbywa się przez schematy Zod, 
                a manipulacja datami przez bibliotekę date-fns.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Współdzielone Pakiety</h3>
              <p>
                Architektura monorepo pozwala na efektywne współdzielenie kodu. Pakiet 
                <code className="text-mint bg-mint/10 px-2 py-1 rounded mx-1">@sana/ui</code> zawiera bibliotekę 
                komponentów UI (Button, Input, Card, Calendar, ServiceCard) wykorzystywanych w obu aplikacjach. 
                Pakiet <code className="text-mint bg-mint/10 px-2 py-1 rounded mx-1">@sana/core</code> dostarcza 
                typy TypeScript generowane z Supabase, schematy walidacji Zod, funkcje pomocnicze oraz konfigurację 
                klienta Supabase. Dodatkowo projekt zawiera współdzielone konfiguracje ESLint i TypeScript.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Internacjonalizacja</h3>
              <p>
                Platforma została zaprojektowana z myślą o wielojęzyczności. Podstawowym językiem jest niemiecki (DE), 
                ale struktura projektu umożliwia łatwe dodanie tłumaczeń na angielski, włoski i francuski. System 
                i18n jest przygotowany do szybkiej ekspansji na nowe rynki.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
