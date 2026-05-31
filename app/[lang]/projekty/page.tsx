"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { ExternalLink, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { useLocalizedPath } from "@/lib/i18n/navigation";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

interface Project {
  title: string;
  desc: string;
  image: string;
  tags: string[];
  color: string;
  link: string;
}

export default function AllProjectsPage() {
  const { t } = useLanguage();
  const lp = useLocalizedPath();

  const projects: Project[] = [
    {
      title: t.projects.cards.santecGroup.title,
      desc: t.projects.cards.santecGroup.description,
      image: "/web-andrzej-mich-santec-group.webp",
      tags: ["Next.js", "TypeScript", "SEO", "i18n"],
      color: "from-red-900/40",
      link: "/projekty/santec-group",
    },
    {
      title: t.projects.cards.portfolioPwa.title,
      desc: t.projects.cards.portfolioPwa.description,
      image: "/andrzej_mich_v1.png",
      tags: ["Next.js", "TypeScript", "PWA", "Tailwind CSS"],
      color: "from-blue-900/40",
      link: "/projekty/portfolio-pwa",
    },
    {
      title: t.projects.cards.roomsti.title,
      desc: t.projects.cards.roomsti.description,
      image: "/roomsti.png",
      tags: ["React", "Firebase", "Material-UI", "PWA"],
      color: "from-teal-900/40",
      link: "/projekty/roomsti",
    },
    {
      title: t.projects.cards.coiffeur.title,
      desc: t.projects.cards.coiffeur.description,
      image: "/coiffeur.png",
      tags: ["Next.js", "React", "Supabase", "Node.js"],
      color: "from-purple-900/40",
      link: "/projekty/coiffeur",
    },
    {
      title: t.projects.cards.sanabalance.title,
      desc: t.projects.cards.sanabalance.description,
      image: "/sanbalance.ch.png",
      tags: ["Next.js", "Turborepo", "Supabase", "TypeScript"],
      color: "from-amber-900/40",
      link: "/projekty/sanabalance",
    },
    {
      title: t.projects.cards.vulkanizacja?.title || "Vulkanizacja Precision",
      desc: t.projects.cards.vulkanizacja?.description || "Profesjonalny serwis ogumienia z rezerwacją.",
      image: "/vulkanizacja.png",
      tags: ["Next.js", "React", "Supabase", "Tailwind CSS"],
      color: "from-zinc-900/40",
      link: "/projekty/vulkanizacja",
    },
    {
      title: t.projects.cards.garageCustoms?.title || "Garage Customs",
      desc: t.projects.cards.garageCustoms?.description || "Nowoczesna strona dla warsztatu samochodowego.",
      image: "/garage-customs.jpg",
      tags: ["Next.js", "React", "Framer Motion", "TypeScript"],
      color: "from-red-900/40",
      link: "/projekty/garage-customs",
    },
    {
      title: t.projects.cards.pasiekaZlotyNektar?.title || "Pasieka Złoty Nektar",
      desc: t.projects.cards.pasiekaZlotyNektar?.description || "Landing Page dla rodzinnej pasieki z maksymalną optymalizacją.",
      image: "/pasieka-andrzej-mich.jpg",
      tags: ["HTML5", "Vanilla JS", "GSAP", "Tailwind CSS"],
      color: "from-yellow-900/40",
      link: "/projekty/pasieka-zloty-nektar",
    },
    {
      title: t.projects.cards.icemania?.title || "Icemania",
      desc: t.projects.cards.icemania?.description || "Aplikacja webowa dla lodziarni z menu i zamówieniami online.",
      image: "/icemania.andrzejmich.jpg",
      tags: ["Next.js", "React", "GSAP", "TypeScript"],
      color: "from-pink-900/40",
      link: "/projekty/icemania",
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-24">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/2 w-[900px] h-[900px] bg-blue-900/10 rounded-full blur-[180px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-mint/5 rounded-full blur-[150px] -translate-x-1/2" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="mb-8"
            >
              <Link
                href={lp("/")}
                className="inline-flex items-center text-sm font-medium text-muted hover:text-mint transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.projects.backToProjects || "Wróć"}
              </Link>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl mb-6"
            >
              {t.projects.allProjectsTitle}
            </motion.h1>
            
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-muted text-lg max-w-2xl mb-16"
            >
              {t.projects.allProjectsDescription}
            </motion.p>

            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <Link key={project.title} href={lp(project.link)}>
                  <motion.div
                    custom={i + 3}
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    className="group bg-surface border border-border rounded-2xl overflow-hidden hover:border-mint/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`Realizacja Andrzej Mich – ${project.title}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${project.color} to-transparent`}
                      />
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                          <ExternalLink size={18} className="text-mint" />
                        </div>
                      </div>
                    </div>

                    <div className="p-8">
                      <h3 className="font-heading font-bold text-2xl text-foreground mb-3">
                        {project.title}
                      </h3>
                      <p className="text-muted text-base leading-relaxed mb-6">
                        {project.desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="default" className="text-sm py-1 px-3">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}