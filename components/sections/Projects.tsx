"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { ExternalLink } from "lucide-react";


const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function Projects() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();

  const projects = [
    {
      title: "Portfolio PWA",
      desc: "Nowoczesna aplikacja Progressive Web App z pełnym wsparciem offline, responsywnym designem i zaawansowanymi animacjami.",
      image: "/andrzej_mich_v1.png",
      tags: ["Next.js", "TypeScript", "PWA", "Tailwind CSS"],
      color: "from-blue-900/40",
      link: "/projekty/portfolio-pwa",
    },
    {
      title: "Roomsti – Platforma Edukacyjna",
      desc: "Kompleksowa platforma do nauki języków obcych z interaktywnym systemem quizów, zarządzaniem postępami i zaawansowaną gamifikacją.",
      image: "/roomsti.png",
      tags: ["React", "Firebase", "Material-UI", "PWA"],
      color: "from-teal-900/40",
      link: "/projekty/roomsti",
    },
    {
      title: "Coiffeur – Salon Fryzjerski",
      desc: "Elegancka strona dla salonu fryzjerskiego z zaawansowanym systemem rezerwacji opartym na bazie danych Supabase, stworzonym na specjalne zamówienie.",
      image: "/coiffeur.png",
      tags: ["Next.js", "React", "Supabase", "Node.js"],
      color: "from-purple-900/40",
      link: "/projekty/coiffeur",
    },
    {
      title: "SanaBalance.ch – Platforma Masażu",
      desc: "Nowoczesna platforma rezerwacyjna dla praktyki masażu terapeutycznego z architekturą monorepo, panelem administracyjnym i zaawansowanym systemem kalendarza.",
      image: "/sanbalance.ch.png",
      tags: ["Next.js", "Turborepo", "Supabase", "TypeScript"],
      color: "from-amber-900/40",
      link: "/projekty/sanabalance",
    },
  ];

  return (
    <section id="projekty" ref={ref} className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2"
        >
          {t.projects.label}
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-4"
        >
          {t.projects.title}
        </motion.h2>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-muted text-lg max-w-2xl mb-16"
        >
          {t.projects.description}
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Link key={project.title} href={project.link}>
              <motion.div
                custom={i + 3}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="group bg-surface border border-border rounded-2xl overflow-hidden hover:border-mint/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.color} to-transparent`}
                />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                    <ExternalLink size={14} className="text-mint" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="default">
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
    </section>
  );
}
