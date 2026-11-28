"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocalizedPath } from "@/lib/i18n/navigation";
import { home } from "@/lib/i18n/home";
import { Reveal } from "@/components/common/Reveal";
import { SectionHead } from "./SectionHead";

const QUOTE_DE =
  "…die Google-Indexierung lief reibungslos und die Website sieht auf allen Geräten top aus.";

export function Projects() {
  const { t, language } = useLanguage();
  const h = home[language];
  const lp = useLocalizedPath();

  const featured = {
    title: "SanaBalance.ch",
    desc: t.projects.cards.sanabalance.description,
    image: "/sanbalance.ch.png",
    tags: ["Next.js", "Supabase", "Turborepo", "TypeScript"],
    link: "/projekty/sanabalance",
    kind: "Booking · CH",
  };

  const others = [
    {
      title: t.projects.cards.santecGroup.title,
      desc: t.projects.cards.santecGroup.description,
      image: "/web-andrzej-mich-santec-group.webp",
      tags: ["Next.js", "TypeScript", "SEO"],
      link: "/projekty/santec-group",
      kind: "Corporate · CH",
    },
    {
      title: t.projects.cards.coiffeur.title,
      desc: t.projects.cards.coiffeur.description,
      image: "/coiffeur.png",
      tags: ["Next.js", "Supabase", "Node.js"],
      link: "/projekty/coiffeur",
      kind: "Salon · Booking",
    },
    {
      title: t.projects.cards.roomsti.title,
      desc: t.projects.cards.roomsti.description,
      image: "/roomsti.png",
      tags: ["React", "Firebase", "PWA"],
      link: "/projekty/roomsti",
      kind: "EdTech · PWA",
    },
  ];

  return (
    <section id="projekty" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead n="01" label={h.projects.label} title={h.projects.title}>
          <Reveal delay={0.15}>
            <Link
              href={lp("/projekty")}
              className="group inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium transition-colors hover:border-mint hover:text-mint"
            >
              {h.projects.all}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </SectionHead>

        {/* Wyróżniony projekt */}
        <Reveal>
          <Link
            href={lp(featured.link)}
            className="group grid overflow-hidden rounded-3xl border border-border bg-surface transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(14,20,17,0.4)] lg:grid-cols-[1.6fr_1fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-surface-2 lg:aspect-auto lg:min-h-[360px]">
              <Image
                src={featured.image}
                alt={`${featured.title} – realizacja Andrzej Mich`}
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-9">
              <p className="eyebrow mb-4">{featured.kind}</p>
              <h3 className="mb-3 text-2xl font-semibold tracking-tight">{featured.title}</h3>
              <p className="mb-6 text-[14px] leading-relaxed text-muted">{featured.desc}</p>
              <blockquote className="mb-6 rounded-xl border border-border bg-background/60 p-4 text-[13px] italic leading-relaxed text-foreground/80">
                „{QUOTE_DE}”
              </blockquote>
              <ul className="mb-8 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-border px-2.5 py-1 font-mono text-[10.5px] text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-mint">
                {h.projects.caseStudy}
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Pozostałe */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {others.map((p, i) => (
            <Reveal key={p.link} delay={i * 0.1}>
              <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="h-full">
                <Link
                  href={lp(p.link)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                    <Image
                      src={p.image}
                      alt={`${p.title} – realizacja Andrzej Mich`}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="eyebrow mb-3 !text-muted">{p.kind}</p>
                    <h3 className="mb-2 text-[17px] font-semibold leading-snug tracking-tight">{p.title}</h3>
                    <p className="mb-5 line-clamp-3 text-[13px] leading-relaxed text-muted">{p.desc}</p>
                    <p className="mt-auto font-mono text-[10.5px] text-muted">{p.tags.join(" · ")}</p>
                  </div>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
