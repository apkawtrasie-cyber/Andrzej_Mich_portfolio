"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Code2,
  Smartphone,
  Bot,
  Globe,
  Clock,
  ShieldCheck,
  MessageSquare,
  TrendingUp,
  User,
} from "lucide-react";

const techItems = [
  { label: "React", icon: Code2 },
  { label: "Flutter", icon: Smartphone },
  { label: "Android Studio", icon: Bot },
  { label: "PWA", icon: Globe },
];


const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function About() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();
  const [imgError, setImgError] = useState(false);

  const advantages = [
    {
      icon: Clock,
      title: t.about.features.timeliness.title,
      desc: t.about.features.timeliness.description,
    },
    {
      icon: ShieldCheck,
      title: t.about.features.professionalism.title,
      desc: t.about.features.professionalism.description,
    },
    {
      icon: MessageSquare,
      title: t.about.features.communication.title,
      desc: t.about.features.communication.description,
    },
    {
      icon: TrendingUp,
      title: t.about.features.scalability.title,
      desc: t.about.features.scalability.description,
    },
  ];

  return (
    <section id="o-mnie" ref={ref} className="py-24 lg:py-32 overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-mint/5 rounded-full blur-[150px] -translate-y-1/2 -translate-x-1/2" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* LEFT: Portrait – 35% width */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="w-full lg:w-[35%] relative aspect-[4/5] lg:aspect-auto rounded-3xl overflow-hidden shadow-2xl"
          >
            {!imgError ? (
              <Image
                src="/portrait-v2.webp"
                alt="Andrzej Mich – Full-Stack Developer & Webdesigner z Szwajcarii, specjalista Next.js, React i TypeScript"
                fill
                className="object-cover object-top"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 35vw"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="absolute inset-0 bg-surface border border-border flex flex-col items-center justify-center gap-4">
                <div className="w-20 h-20 rounded-full bg-surface-3 flex items-center justify-center">
                  <User size={32} className="text-muted" />
                </div>
                <p className="text-muted text-xs text-center px-6 leading-relaxed">
                  Wgraj <span className="text-mint font-mono">portrait-v2.png</span> do{" "}
                  <span className="text-mint font-mono">/public</span>
                </p>
              </div>
            )}
            {/* Mint badge in bottom-right corner of photo */}
            <div className="absolute bottom-6 right-6 w-14 h-14 bg-mint rounded-xl flex items-center justify-center shadow-xl">
              <ShieldCheck size={24} className="text-background" />
            </div>
          </motion.div>

          {/* RIGHT: Content - 65% width */}
          <div className="w-full lg:w-[65%] flex flex-col justify-center">
            <motion.p
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-3"
            >
              {t.about.label}
            </motion.p>

            <motion.h2
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="font-heading font-bold text-3xl sm:text-4xl leading-tight mb-5"
            >
              {t.about.title}
            </motion.h2>

            <motion.p
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-muted text-base leading-relaxed mb-8"
            >
              {t.about.description}
            </motion.p>

            {/* Tech grid – 4 columns */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid grid-cols-4 gap-3 mb-8"
            >
              {techItems.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 bg-surface border border-border rounded-xl py-4 px-2 hover:border-mint/40 transition-colors"
                >
                  <Icon size={22} className="text-mint" />
                  <span className="text-foreground text-xs font-heading font-medium text-center leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Advantages list */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="space-y-4"
            >
              {advantages.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-mint/10 border border-mint/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} className="text-mint" />
                  </div>
                  <div>
                    <p className="text-foreground font-heading font-semibold text-sm mb-0.5">
                      {title}
                    </p>
                    <p className="text-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
