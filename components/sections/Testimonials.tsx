"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  link?: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Professionelles Webdesign und super Betreuung! Unsere Wünsche wurden perfekt umgesetzt, die Google-Indexierung lief reibungslos und die Website sieht auf allen Geräten top aus. Sehr zu empfehlen!",
    name: "SanaBalance",
    role: "sanabalance.ch",
    link: "https://sanabalance.ch",
  },
  {
    quote:
      "Niesamowita precyzja. Andrzej nie tylko koduje, ale doradza w kwestiach UI/UX, co znacząco wpłynęło na konwersję w naszym nowym serwisie.",
    name: "Anna Nowak",
    role: "Product Manager, RetailFlow",
  },
  {
    quote:
      "Solidny partner technologiczny. Proces wdrażania naszej aplikacji natywnej na Androida przebiegł bez najmniejszych problemów.",
    name: "Piotr Zieliński",
    role: "CTO, DataVision",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: "easeOut" },
  }),
};

export function Testimonials() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="opinie" ref={ref} className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[180px] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2 text-center"
        >
          {t.testimonials.label}
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-16 text-center"
        >
          {t.testimonials.title}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="relative bg-surface border border-border rounded-2xl p-7 flex flex-col overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-mint rounded-l-2xl" />

              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    size={16}
                    className="text-mint fill-mint"
                  />
                ))}
              </div>

              <p className="text-muted text-sm leading-relaxed italic flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-3 flex items-center justify-center flex-shrink-0">
                  <span className="text-mint font-heading font-bold text-sm">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-foreground font-heading font-semibold text-sm">
                    {t.name}
                  </p>
                  {t.link ? (
                    <a
                      href={t.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mint text-xs font-heading font-medium uppercase tracking-wider hover:underline"
                    >
                      {t.role}
                    </a>
                  ) : (
                    <p className="text-mint text-xs font-heading font-medium uppercase tracking-wider">
                      {t.role}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
