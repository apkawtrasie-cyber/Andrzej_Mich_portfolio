"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Globe, Smartphone, MonitorSmartphone, TabletSmartphone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Strony Internetowe",
    desc: "Od landing page po rozbudowane portale korporacyjne. Optymalizacja SEO i szybkość ładowania to mój priorytet.",
    tags: ["NEXT.JS", "TAILWIND"],
    large: true,
  },
  {
    icon: Smartphone,
    title: "PWA",
    desc: "Rozwiązania Progressive Web Apps, które działają offline i dają uczucie natywnej aplikacji w przeglądarce.",
    tags: ["PWA", "SERVICE WORKER"],
    large: false,
  },
  {
    icon: MonitorSmartphone,
    title: "Aplikacje Hybrydowe",
    desc: "Jeden kod dla iOS i Android przy użyciu Flutter lub React Native. Oszczędność czasu i budżetu.",
    tags: ["FLUTTER", "REACT NATIVE"],
    large: false,
  },
  {
    icon: TabletSmartphone,
    title: "Aplikacje Natywne",
    desc: "Najwyższa wydajność i pełne wykorzystanie możliwości sprzętowych urządzenia. Android (Kotlin) & iOS (Swift).",
    tags: ["ANDROID STUDIO", "SWIFT"],
    large: false,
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

export function Services() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="uslugi" ref={ref} className="py-24 lg:py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2"
        >
          Co oferuję
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-4"
        >
          Możliwości.
        </motion.h2>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-muted text-lg max-w-2xl mb-16"
        >
          Kompleksowe wsparcie od koncepcji po wdrożenie na rynki globalne.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                custom={i + 3}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="bg-surface border border-border rounded-2xl p-8 hover:border-mint/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-mint/10 flex items-center justify-center mb-5 group-hover:bg-mint/20 transition-colors">
                  <Icon size={24} className="text-mint" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-5">
                  {service.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs font-heading font-semibold tracking-wider">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
