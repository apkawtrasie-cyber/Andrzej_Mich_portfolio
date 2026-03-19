"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "HealthPort – Platforma Medyczna",
    desc: "System zarządzania wizytami i dokumentacją medyczną dla klinik. Pełna integracja z FHIR API.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop&auto=format",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    color: "from-teal-900/40",
  },
  {
    title: "NutriFlow App",
    desc: "Aplikacja mobilna do śledzenia nawyków żywieniowych. Ponad 50k aktywnych użytkowników.",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=500&fit=crop&auto=format",
    tags: ["Flutter", "Firebase", "Dart"],
    color: "from-green-900/40",
  },
  {
    title: "RetailFlow – E-commerce B2B",
    desc: "Platforma sprzedażowa B2B obsługująca ponad 200 klientów hurtowych. Integracja z ERP.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop&auto=format",
    tags: ["React", "Node.js", "Redis"],
    color: "from-blue-900/40",
  },
  {
    title: "DataVision Analytics",
    desc: "Dashboard analityczny w czasie rzeczywistym dla działu marketingu korporacji Fortune 500.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format",
    tags: ["React Native", "GraphQL", "AWS"],
    color: "from-purple-900/40",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function Projects() {
  const { ref, isInView } = useScrollAnimation();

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
          Portfolio
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-4"
        >
          Moje Projekty.
        </motion.h2>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-muted text-lg max-w-2xl mb-16"
        >
          Wybrane realizacje, które przyniosły klientom wymierny wzrost
          sprzedaży i efektywności operacyjnej.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              custom={i + 3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="group bg-surface border border-border rounded-2xl overflow-hidden hover:border-mint/30 transition-all duration-300 hover:-translate-y-1"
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
          ))}
        </div>
      </div>
    </section>
  );
}
