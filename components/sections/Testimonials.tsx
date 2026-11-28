"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/common/Reveal";
import { SectionHead } from "./SectionHead";
import { home } from "@/lib/i18n/home";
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

export function Testimonials() {
  const { t, language } = useLanguage();
  const h = home[language].testimonials;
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
    <section id="opinie" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead n="05" label={h.label} title={h.title} />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
                <div className="mb-4 flex gap-0.5" aria-label="5/5">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star key={si} size={14} className="fill-mint text-mint" />
                  ))}
                </div>

                <blockquote className="mb-6 flex-1">
                  <p className="text-[14px] leading-relaxed text-foreground/85">
                    &bdquo;{t.quote.length > MAX_QUOTE_LENGTH
                      ? `${t.quote.slice(0, MAX_QUOTE_LENGTH).trimEnd()}…`
                      : t.quote}&rdquo;
                  </p>
                  {t.quote.length > MAX_QUOTE_LENGTH && (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint hover:underline"
                    >
                      {expandLabel}
                    </button>
                  )}
                </blockquote>

                <figcaption className="flex items-center justify-between gap-3 border-t border-border pt-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-foreground font-heading text-sm font-semibold text-background">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold leading-tight">{t.name}</p>
                      <p className="font-mono text-[10.5px] text-muted">{t.role}</p>
                    </div>
                  </div>
                  {t.link && (
                    <a
                      href={t.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${visitLabel} ${t.name}`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors hover:border-mint hover:bg-mint hover:text-white"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                </figcaption>
              </figure>
            </Reveal>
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm"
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
                  <div className="w-11 h-11 rounded-full bg-foreground flex items-center justify-center flex-shrink-0">
                    <span className="text-background font-heading font-bold text-base">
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
                    className="inline-flex items-center gap-2 bg-foreground text-background text-sm font-semibold px-4 py-2 rounded-full hover:bg-ink-2 transition-colors"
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
