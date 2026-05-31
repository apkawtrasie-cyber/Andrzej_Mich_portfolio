"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Star, X, ExternalLink } from "lucide-react";

const MAX_QUOTE_LENGTH = 180;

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
      "Top Service von A bis Z! Wir brauchten dringend einen modernen Webauftritt für die Santec Group und die Umsetzung erfolgte unglaublich schnell. Die neue Homepage sieht nicht nur super aus, sondern ist auch technisch perfekt optimiert (inkl. der neuen Google-Indexierung). Vielen Dank für die schnelle und professionelle Umsetzung!",
    name: "Santec Group GmbH",
    role: "santecgroup.ch",
    link: "https://santecgroup.ch",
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
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex]);

  const expandLabel = t.testimonials.readMore || "Rozwiń";
  const closeLabel = t.testimonials.close || "Zamknij";
  const visitLabel = t.testimonials.visitWebsite || "Odwiedź stronę";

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

              <div className="flex-1 mb-6">
                <p className="text-muted text-sm leading-relaxed italic">
                  &ldquo;{t.quote.length > MAX_QUOTE_LENGTH
                    ? `${t.quote.slice(0, MAX_QUOTE_LENGTH).trimEnd()}…`
                    : t.quote}&rdquo;
                </p>
                {t.quote.length > MAX_QUOTE_LENGTH && (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className="mt-3 text-mint text-xs font-heading font-semibold uppercase tracking-wider hover:underline"
                  >
                    {expandLabel}
                  </button>
                )}
              </div>

              <div className="flex items-start justify-between gap-3">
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
                    <p className="text-mint text-xs font-heading font-medium uppercase tracking-wider">
                      {t.role}
                    </p>
                  </div>
                </div>
                {t.link && (
                  <a
                    href={t.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${visitLabel} ${t.name}`}
                    className="flex-shrink-0 inline-flex items-center gap-1.5 bg-mint/10 hover:bg-mint text-mint hover:text-background text-xs font-heading font-semibold px-3 py-1.5 rounded-lg border border-mint/30 hover:border-mint transition-all duration-200"
                  >
                    <ExternalLink size={12} />
                    <span>{visitLabel}</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className="relative bg-surface border border-border rounded-2xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={closeLabel}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-3 hover:bg-surface-3/80 flex items-center justify-center text-muted hover:text-foreground transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} size={18} className="text-mint fill-mint" />
                ))}
              </div>

              <p className="text-foreground text-base leading-relaxed italic mb-6">
                &ldquo;{testimonials[activeIndex].quote}&rdquo;
              </p>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-surface-3 flex items-center justify-center flex-shrink-0">
                    <span className="text-mint font-heading font-bold text-base">
                      {testimonials[activeIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-foreground font-heading font-semibold text-base">
                      {testimonials[activeIndex].name}
                    </p>
                    <p className="text-mint text-xs font-heading font-medium uppercase tracking-wider">
                      {testimonials[activeIndex].role}
                    </p>
                  </div>
                </div>
                {testimonials[activeIndex].link && (
                  <a
                    href={testimonials[activeIndex].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${visitLabel} ${testimonials[activeIndex].name}`}
                    className="inline-flex items-center gap-2 bg-mint text-background text-sm font-heading font-semibold px-4 py-2 rounded-lg hover:bg-mint/90 transition-colors"
                  >
                    <ExternalLink size={14} />
                    <span>{visitLabel}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
