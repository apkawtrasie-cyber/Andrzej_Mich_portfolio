"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe, Smartphone, MonitorSmartphone, TabletSmartphone, MapPin, FileText } from "lucide-react";


const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function Services() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();

  const services = [
    {
      icon: Globe,
      title: t.skills.services.websites.title,
      desc: t.skills.services.websites.description,
      tags: ["NEXT.JS", "TAILWIND"],
      large: true,
    },
    {
      icon: Smartphone,
      title: t.skills.services.pwa.title,
      desc: t.skills.services.pwa.description,
      tags: ["PWA", "SERVICE WORKER"],
      large: false,
    },
    {
      icon: MonitorSmartphone,
      title: t.skills.services.hybrid.title,
      desc: t.skills.services.hybrid.description,
      tags: ["FLUTTER", "REACT NATIVE"],
      large: false,
    },
    {
      icon: TabletSmartphone,
      title: t.skills.services.native.title,
      desc: t.skills.services.native.description,
      tags: ["ANDROID STUDIO", "SWIFT"],
      large: false,
    },
    {
      icon: MapPin,
      title: t.skills.services.googleBusiness.title,
      desc: t.skills.services.googleBusiness.description,
      tags: ["GOOGLE MAPS", "LOCAL SEO"],
      large: false,
    },
    {
      icon: FileText,
      title: t.skills.services.content.title,
      desc: t.skills.services.content.description,
      tags: ["BLOG", "SEO CONTENT"],
      large: false,
    },
  ];

  return (
    <section id="umiejetnosci" ref={ref} className="py-24 lg:py-32 bg-surface/30 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[1000px] h-[1000px] bg-mint/5 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2"
        >
          {t.skills.label}
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-4"
        >
          {t.skills.title}
        </motion.h2>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-muted text-lg max-w-2xl mb-16"
        >
          {t.skills.description}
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
