"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";
import { Reveal } from "@/components/common/Reveal";
import { SectionHead } from "./SectionHead";

export function Faq() {
  const { language } = useLanguage();
  const h = home[language].faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
        <SectionHead n="06" label={h.label} title={h.title} />
        <Reveal>
          <ul className="divide-y divide-border border-y border-border">
            {h.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-semibold tracking-tight transition-colors hover:text-mint"
                    >
                      {it.q}
                      <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0 text-mint">
                        <Plus size={18} />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 text-[14px] leading-relaxed text-muted">{it.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
