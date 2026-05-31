"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocalizedPath } from "@/lib/i18n/navigation";
import { ArrowLeft, ExternalLink, Code2, Search, Zap, Globe, Smartphone, Gauge } from "lucide-react";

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
  "Server Components",
  "JSON-LD",
  "hreflang",
  "Vercel Edge",
  "WebP",
];

export default function SantecGroupPage() {
  const { t } = useLanguage();
  const lp = useLocalizedPath();

  const features = [
    {
      icon: Code2,
      title: t.projects.cards.santecGroup.detailPage?.features[0]?.title || "Next.js 16 & TypeScript",
      description: t.projects.cards.santecGroup.detailPage?.features[0]?.description || "Najnowszy stack technologiczny"
    },
    {
      icon: Search,
      title: t.projects.cards.santecGroup.detailPage?.features[1]?.title || "Optymalizacja SEO",
      description: t.projects.cards.santecGroup.detailPage?.features[1]?.description || "Pełna optymalizacja SEO"
    },
    {
      icon: Zap,
      title: t.projects.cards.santecGroup.detailPage?.features[2]?.title || "Błyskawiczne Aktualizacje",
      description: t.projects.cards.santecGroup.detailPage?.features[2]?.description || "Aktualizacje w sekundach"
    },
    {
      icon: Globe,
      title: t.projects.cards.santecGroup.detailPage?.features[3]?.title || "Wielojęzyczność",
      description: t.projects.cards.santecGroup.detailPage?.features[3]?.description || "4 języki"
    },
    {
      icon: Smartphone,
      title: t.projects.cards.santecGroup.detailPage?.features[4]?.title || "Responsywny Design",
      description: t.projects.cards.santecGroup.detailPage?.features[4]?.description || "Pixel-perfect"
    },
    {
      icon: Gauge,
      title: t.projects.cards.santecGroup.detailPage?.features[5]?.title || "Performance 100/100",
      description: t.projects.cards.santecGroup.detailPage?.features[5]?.description || "Lighthouse 100"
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
            href={lp("/#projekty")}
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
                src="/web-andrzej-mich-santec-group.webp"
                alt="Santec Group – Sanierung & Gebäudetechnik"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 to-transparent" />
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
              {t.projects.cards.santecGroup.title}
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-6">
              {t.projects.cards.santecGroup.detailPage?.fullDescription || t.projects.cards.santecGroup.description}
            </p>
            <a
              href="https://santecgroup.ch"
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
          custom={11}
          className="mt-16"
        >
          <h2 className="font-heading font-bold text-3xl mb-6">{t.projects.aboutProject}</h2>
          <div className="bg-surface border border-border rounded-xl p-8">
            <div className="space-y-4 text-muted leading-relaxed">
              {t.projects.cards.santecGroup.detailPage?.aboutProject?.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
