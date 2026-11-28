"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/common/Counter";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";

const clients = ["Santec Group", "SanaBalance", "DataVision", "Vogue Hair Studio"];

const word = {
  hidden: { opacity: 0, y: "60%", filter: "blur(6px)" },
  visible: { opacity: 1, y: "0%", filter: "blur(0px)" },
};

function Words({ text, className = "", startAt = 0 }: { text: string; className?: string; startAt?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
          <motion.span
            className={`inline-block ${className}`}
            variants={word}
            transition={{ duration: 0.7, delay: startAt + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const { language } = useLanguage();
  const h = home[language];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const preWords = h.hero.pre.split(" ").length;

  const go = (sel: string) => document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <section ref={ref} className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
        <motion.div aria-hidden style={{ y: gridY }} className="bg-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 animate-float rounded-full bg-mint-bright/25 blur-3xl"
        />

        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.05 }}>
            <motion.p
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              className="eyebrow mb-6 flex items-center gap-2"
            >
              <span className="h-px w-6 bg-mint" />
              {h.hero.eyebrow}
            </motion.p>

            <h1 className="font-heading text-[clamp(2.4rem,6.4vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <Words text={h.hero.pre} />
              <Words text={h.hero.accent} className="text-mint" startAt={preWords * 0.06} />
              <Words text={h.hero.post} startAt={(preWords + 1) * 0.06} />
            </h1>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-7 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base"
            >
              {h.hero.description}
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button size="lg" onClick={() => go("#kontakt")} className="group">
                {h.hero.ctaPrimary}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => go("#projekty")}>
                {h.hero.ctaSecondary}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[400px] lg:max-w-none"
          >
            <motion.div
              style={{ y: imgY }}
              className="relative aspect-[4/4.6] overflow-hidden rounded-[28px] border border-border bg-surface-2 shadow-[0_30px_60px_-30px_rgba(14,20,17,0.35)]"
            >
              <Image
                src="/portrait-v2.webp"
                alt={h.hero.portraitAlt}
                fill
                priority
                sizes="(max-width: 1024px) 400px, 440px"
                className="object-cover object-top"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-border bg-surface/95 px-4 py-3 shadow-lg backdrop-blur sm:left-[-18px]"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-mint" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-mint" />
              </span>
              <div>
                <p className="text-[13px] font-semibold leading-tight">{h.hero.badgeTitle}</p>
                <p className="text-[11px] text-muted">{h.hero.badgeSub}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pasek zaufania */}
      <section aria-label="Stats" className="border-y border-border bg-surface">
        <div className="container-x grid items-center gap-8 py-8 md:grid-cols-[auto_auto_1fr] md:gap-14">
          <div className="flex items-baseline gap-3">
            <span className="font-heading text-4xl font-semibold tracking-tight">
              <Counter to={10} />
            </span>
            <span className="max-w-[9rem] text-[12px] leading-snug text-muted">{h.stats.years}</span>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="font-heading text-4xl font-semibold tracking-tight">
              <Counter to={24} suffix="h" />
            </span>
            <span className="max-w-[9rem] text-[12px] leading-snug text-muted">{h.stats.response}</span>
          </div>
          <div className="min-w-0 md:justify-self-end">
            <p className="eyebrow mb-2 !text-muted">{h.stats.trusted}</p>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
              <ul className="flex w-max animate-marquee gap-10 font-heading text-[15px] font-medium">
                {[...clients, ...clients, ...clients, ...clients].map((c, i) => (
                  <li key={`${c}-${i}`} aria-hidden={i >= clients.length} className="whitespace-nowrap">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
