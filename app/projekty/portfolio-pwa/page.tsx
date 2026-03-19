"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowLeft, ExternalLink, Code2, Smartphone, Zap, Shield } from "lucide-react";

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
  "Tailwind CSS",
  "Framer Motion",
  "PWA",
  "Vercel",
  "Git",
  "Responsive Design"
];

export default function PortfolioPWAPage() {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: Smartphone,
      title: t.projects.cards.portfolioPwa.detailPage?.features[0]?.title || "Progressive Web App",
      description: t.projects.cards.portfolioPwa.detailPage?.features[0]?.description || "Pełne wsparcie dla PWA"
    },
    {
      icon: Zap,
      title: t.projects.cards.portfolioPwa.detailPage?.features[1]?.title || "Wysoka Wydajność",
      description: t.projects.cards.portfolioPwa.detailPage?.features[1]?.description || "Optymalizacja"
    },
    {
      icon: Code2,
      title: t.projects.cards.portfolioPwa.detailPage?.features[2]?.title || "Nowoczesny Stack",
      description: t.projects.cards.portfolioPwa.detailPage?.features[2]?.description || "Najnowsze technologie"
    },
    {
      icon: Shield,
      title: t.projects.cards.portfolioPwa.detailPage?.features[3]?.title || "SEO Optimized",
      description: t.projects.cards.portfolioPwa.detailPage?.features[3]?.description || "Optymalizacja SEO"
    }
  ];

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
                src="/andrzej_mich_v1.png"
                alt="Portfolio PWA"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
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
              {t.projects.cards.portfolioPwa.title}
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-6">
              {t.projects.cards.portfolioPwa.detailPage?.fullDescription || t.projects.cards.portfolioPwa.description}
            </p>
            <a
              href="https://andrzejmich-bcbee.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-mint text-background px-6 py-3 rounded-lg font-semibold hover:bg-mint/90 transition-colors w-fit"
            >
              <span>{t.projects.viewDemo}</span>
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
          <h2 className="font-heading font-bold text-3xl mb-8">{t.projects.keyFeatures}</h2>
          <div className="grid md:grid-cols-2 gap-6">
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
          custom={8}
        >
          <h2 className="font-heading font-bold text-3xl mb-6">{t.projects.techStack}</h2>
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
          custom={9}
          className="mt-16"
        >
          <h2 className="font-heading font-bold text-3xl mb-6">O Projekcie</h2>
          <div className="bg-surface border border-border rounded-xl p-8">
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Portfolio PWA to nowoczesna aplikacja webowa zaprojektowana z myślą o maksymalnej wydajności 
                i doskonałym doświadczeniu użytkownika. Wykorzystując najnowsze możliwości Progressive Web Apps, 
                aplikacja oferuje natywne doświadczenie na wszystkich platformach.
              </p>
              <p>
                Projekt został zbudowany w oparciu o Next.js 16 z wykorzystaniem App Router, co zapewnia 
                server-side rendering, optymalizację obrazów i automatyczne code splitting. TypeScript gwarantuje 
                bezpieczeństwo typów i lepszą jakość kodu.
              </p>
              <p>
                Interfejs użytkownika został zaprojektowany z wykorzystaniem Tailwind CSS i Framer Motion, 
                co pozwoliło na stworzenie responsywnego designu z płynnymi animacjami. Aplikacja jest w pełni 
                zoptymalizowana pod kątem SEO z kompletnymi metadanymi, sitemap i robots.txt.
              </p>
              <p>
                Projekt jest hostowany na platformie Vercel, co zapewnia błyskawiczne wdrożenia, globalny CDN 
                i automatyczne skalowanie. Całość jest zarządzana przez Git, co umożliwia pełną kontrolę wersji 
                i łatwą współpracę.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
