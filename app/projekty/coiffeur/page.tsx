"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Scissors, Calendar, Users, Palette, Smartphone, Globe } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

const technologies = [
  "Next.js",
  "React",
  "Node.js",
  "TypeScript",
  "Tailwind CSS",
  "Responsive Design",
  "Geist Font",
  "Vercel"
];

const features = [
  {
    icon: Scissors,
    title: "Prezentacja Usług",
    description: "Profesjonalna galeria usług fryzjerskich dla klientów damskich i męskich z cenami i opisami"
  },
  {
    icon: Calendar,
    title: "System Rezerwacji",
    description: "Intuicyjny system rezerwacji wizyt online z kalendarzem dostępności"
  },
  {
    icon: Users,
    title: "Obsługa Klientów",
    description: "Dedykowane sekcje dla klientów damskich i męskich z dostosowaną ofertą"
  },
  {
    icon: Palette,
    title: "Elegancki Design",
    description: "Nowoczesny i elegancki interfejs użytkownika odzwierciedlający charakter salonu"
  },
  {
    icon: Smartphone,
    title: "Responsywność",
    description: "Pełna responsywność zapewniająca doskonałe doświadczenie na wszystkich urządzeniach"
  },
  {
    icon: Globe,
    title: "Optymalizacja SEO",
    description: "Zaawansowana optymalizacja SEO dla lepszej widoczności w wyszukiwarkach"
  }
];

export default function CoiffeurPage() {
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
                src="/coiffeur.png"
                alt="Coiffeur Salon"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent" />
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
              Strona Biznesowa
            </p>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl mb-4">
              Coiffeur
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Elegancka i nowoczesna strona internetowa dla salonu fryzjerskiego obsługującego zarówno 
              klientów damskich jak i męskich. Projekt łączy profesjonalny design z funkcjonalnością, 
              oferując system rezerwacji online i pełną prezentację usług.
            </p>
            <div className="inline-flex items-center gap-2 bg-surface border border-border px-6 py-3 rounded-lg font-semibold w-fit">
              <span className="text-muted">Demo dostępne wkrótce</span>
            </div>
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
          <h2 className="font-heading font-bold text-3xl mb-6">O Projekcie</h2>
          <div className="bg-surface border border-border rounded-xl p-8">
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                <strong className="text-foreground">Coiffeur</strong> to elegancka strona internetowa stworzona 
                dla nowoczesnego salonu fryzjerskiego. Projekt został zaprojektowany z myślą o profesjonalnej 
                prezentacji usług i ułatwieniu klientom procesu rezerwacji wizyt.
              </p>
              
              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Technologia Next.js</h3>
              <p>
                Projekt został zbudowany w oparciu o Next.js, najpopularniejszy framework React do tworzenia 
                nowoczesnych aplikacji webowych. Next.js oferuje server-side rendering (SSR), automatyczną 
                optymalizację obrazów, code splitting i wiele innych funkcji zwiększających wydajność aplikacji.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Responsywny Design</h3>
              <p>
                Strona została zaprojektowana z pełną responsywnością, co oznacza, że doskonale wygląda i działa 
                na wszystkich urządzeniach - od smartfonów, przez tablety, aż po duże monitory desktopowe. 
                Interfejs automatycznie dostosowuje się do rozmiaru ekranu, zapewniając optymalne doświadczenie 
                użytkownika.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Optymalizacja Czcionek</h3>
              <p>
                Projekt wykorzystuje <code className="text-mint bg-mint/10 px-2 py-1 rounded">next/font</code> do 
                automatycznej optymalizacji i ładowania czcionki Geist - nowoczesnej rodziny czcionek od Vercel. 
                Dzięki temu strona ładuje się szybciej, a tekst jest wyświetlany w sposób optymalny bez migotania 
                podczas ładowania.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">System Rezerwacji</h3>
              <p>
                Kluczową funkcjonalnością strony jest intuicyjny system rezerwacji wizyt online. Klienci mogą 
                łatwo sprawdzić dostępność terminów, wybrać preferowanego fryzjera oraz zarezerwować wizytę 
                bez konieczności dzwonienia do salonu. System automatycznie zarządza kalendarzem i wysyła 
                powiadomienia o nadchodzących wizytach.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Prezentacja Usług</h3>
              <p>
                Strona zawiera szczegółową prezentację wszystkich oferowanych usług, podzielonych na sekcje 
                dla klientów damskich i męskich. Każda usługa posiada opis, cenę oraz orientacyjny czas trwania. 
                Galeria zdjęć prezentuje efekty pracy fryzjerów, co pomaga klientom w podjęciu decyzji.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Wdrożenie na Vercel</h3>
              <p>
                Najprostszym sposobem wdrożenia aplikacji Next.js jest wykorzystanie platformy Vercel - 
                stworzonej przez twórców Next.js. Vercel oferuje automatyczne wdrożenia przy każdym push do 
                repozytorium, globalny CDN, automatyczne certyfikaty SSL i wiele innych funkcji ułatwiających 
                zarządzanie aplikacją. Platforma zapewnia błyskawiczne ładowanie strony dla użytkowników 
                z całego świata.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Rozwój i Nauka</h3>
              <p>
                Projekt jest doskonałą bazą do dalszego rozwoju i nauki Next.js. Dokumentacja Next.js oferuje 
                szczegółowe informacje o wszystkich funkcjach i API frameworka. Interaktywny tutorial "Learn Next.js" 
                pozwala na praktyczną naukę najlepszych praktyk. Społeczność Next.js jest bardzo aktywna - 
                repozytorium GitHub jest otwarte na feedback i kontrybucje od developerów z całego świata.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
