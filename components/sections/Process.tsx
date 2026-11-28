"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";
import { Reveal } from "@/components/common/Reveal";
import { SectionHead } from "./SectionHead";

export function Process() {
  const { language } = useLanguage();
  const h = home[language].process;

  return (
    <section id="proces" className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-mint-bright/10 blur-3xl"
      />
      <div className="container-x relative">
        <SectionHead n="03" label={h.label} title={h.title} light>
          <Reveal delay={0.15}>
            <p className="max-w-xs text-[14px] leading-relaxed text-white/60">{h.intro}</p>
          </Reveal>
        </SectionHead>

        <div className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {h.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, borderColor: "rgba(92,240,176,0.45)" }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="h-full rounded-2xl border border-white/10 bg-ink-2 p-6"
              >
                <p className="mb-10 font-mono text-[11px] tracking-[0.18em] text-mint-bright">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="text-[13px] leading-relaxed text-white/60">{s.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
