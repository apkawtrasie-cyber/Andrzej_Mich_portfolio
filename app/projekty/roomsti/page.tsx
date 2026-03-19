"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowLeft, ExternalLink, BookOpen, Trophy, Users, BarChart3, Smartphone, Globe } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

const technologies = [
  "React",
  "Firebase",
  "Material-UI",
  "PWA",
  "JavaScript",
  "Firestore",
  "Firebase Auth",
  "Firebase Hosting",
  "Responsive Design"
];

const features = [
  {
    icon: BookOpen,
    title: "Interaktywne Quizy",
    description: "System quizów z różnymi typami pytań, natychmiastowym feedbackiem i szczegółowymi wyjaśnieniami"
  },
  {
    icon: Trophy,
    title: "Gamifikacja",
    description: "System punktów, osiągnięć i rankingów motywujący do regularnej nauki"
  },
  {
    icon: BarChart3,
    title: "Śledzenie Postępów",
    description: "Zaawansowane statystyki i wykresy pokazujące postępy w nauce"
  },
  {
    icon: Users,
    title: "Zarządzanie Użytkownikami",
    description: "Pełny system autentykacji i zarządzania profilami użytkowników"
  },
  {
    icon: Smartphone,
    title: "Progressive Web App",
    description: "Możliwość instalacji jako aplikacja mobilna z pełnym wsparciem offline"
  },
  {
    icon: Globe,
    title: "Wielojęzyczność",
    description: "Wsparcie dla nauki różnych języków obcych z elastycznym systemem kategorii"
  }
];

export default function RoomstiPage() {
  const { t } = useLanguage();
  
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
            <span>{t.projects.backToProjects}</span>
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
                src="/roomsti.png"
                alt="Roomsti Platform"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent" />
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
              {t.projects.label}
            </p>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl mb-4">
              Roomsti
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Kompleksowa platforma edukacyjna do nauki języków obcych, oferująca interaktywny system quizów, 
              zaawansowane zarządzanie postępami i motywującą gamifikację. Projekt łączy nowoczesne technologie 
              webowe z intuicyjnym interfejsem użytkownika.
            </p>
            <a
              href="https://roomsti.web.app/"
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
                <strong className="text-foreground">Roomsti</strong> to zaawansowana platforma edukacyjna zaprojektowana 
                z myślą o efektywnej nauce języków obcych. System oferuje kompleksowe narzędzia do tworzenia, 
                zarządzania i rozwiązywania interaktywnych quizów, które wspierają proces uczenia się.
              </p>
              
              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">System Quizów</h3>
              <p>
                Platforma oferuje różnorodne typy pytań, w tym pytania wielokrotnego wyboru, prawda/fałsz, 
                dopasowywanie i pytania otwarte. Każde pytanie może zawierać obrazy, szczegółowe wyjaśnienia 
                i wskazówki, co znacząco poprawia efektywność nauki.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Zarządzanie Postępami</h3>
              <p>
                Użytkownicy mają dostęp do szczegółowych statystyk pokazujących ich postępy w nauce. System 
                śledzi wyniki quizów, czas spędzony na nauce, najczęściej popełniane błędy i obszary wymagające 
                dodatkowej uwagi. Wszystkie dane są prezentowane w formie przejrzystych wykresów i raportów.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Gamifikacja</h3>
              <p>
                Aby zmotywować użytkowników do regularnej nauki, platforma wykorzystuje elementy gamifikacji. 
                System punktów, osiągnięć, odznak i rankingów sprawia, że nauka staje się bardziej angażująca 
                i satysfakcjonująca. Użytkownicy mogą rywalizować ze sobą i śledzić swoje miejsce w globalnym 
                rankingu.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Technologia</h3>
              <p>
                Projekt został zbudowany w oparciu o React, co zapewnia szybki i responsywny interfejs użytkownika. 
                Firebase służy jako backend, oferując autentykację użytkowników, bazę danych w czasie rzeczywistym 
                (Firestore) oraz hosting. Material-UI zapewnia spójny i profesjonalny design zgodny z wytycznymi 
                Material Design.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Progressive Web App</h3>
              <p>
                Roomsti jest w pełni funkcjonalną Progressive Web App, co oznacza, że użytkownicy mogą zainstalować 
                ją na swoich urządzeniach mobilnych i desktopowych. Aplikacja działa offline, synchronizując dane 
                po przywróceniu połączenia z internetem, co pozwala na naukę w dowolnym miejscu i czasie.
              </p>

              <h3 className="text-foreground font-semibold text-xl mt-6 mb-3">Panel Administracyjny</h3>
              <p>
                Platforma zawiera zaawansowany panel administracyjny umożliwiający zarządzanie użytkownikami, 
                tworzenie i edycję quizów, moderację treści oraz przeglądanie szczegółowych statystyk platformy. 
                Administratorzy mają pełną kontrolę nad wszystkimi aspektami systemu.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
