"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { ExternalLink, ArrowRight } from "lucide-react";
import { useLocalizedPath } from "@/lib/i18n/navigation";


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
  const lp = useLocalizedPath();

  const projects = [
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
  ];

  return (
    <section id="projekty" ref={ref} className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[900px] h-[900px] bg-blue-900/10 rounded-full blur-[180px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-mint/5 rounded-full blur-[150px] -translate-x-1/2" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {projects.map((project, i) => (
            <Link key={project.title} href={lp(project.link)}>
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
                  alt={`Realizacja Andrzej Mich – ${project.title}`}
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

        <motion.div
          custom={projects.length + 3}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex justify-center"
        >
          <Link
            href={lp("/projekty")}
            className="inline-flex items-center gap-2 px-8 py-4 bg-surface hover:bg-mint/10 border border-border hover:border-mint/30 rounded-xl text-foreground font-heading font-medium transition-all duration-300 group"
          >
            {t.projects.seeMore || "Zobacz więcej projektów"}
            <ArrowRight className="w-5 h-5 text-mint group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
