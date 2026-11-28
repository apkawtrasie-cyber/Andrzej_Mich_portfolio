"use client";

import { motion } from "framer-motion";
import { Globe, MapPin, PenLine, Smartphone, Layers, Cpu } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";
import { Reveal } from "@/components/common/Reveal";
import { SectionHead } from "./SectionHead";

export function Services() {
  const { t, language } = useLanguage();
  const h = home[language];
  const s = t.skills.services;

  const groups = [
    {
      icon: Globe,
      title: h.services.visibility.title,
      sub: h.services.visibility.sub,
      items: [
        { icon: Globe, title: s.websites.title, desc: s.websites.description, tag: "Next.js" },
        { icon: MapPin, title: s.googleBusiness.title, desc: s.googleBusiness.description, tag: "Maps" },
        { icon: PenLine, title: s.content.title, desc: s.content.description, tag: "SEO" },
      ],
    },
    {
      icon: Smartphone,
      title: h.services.apps.title,
      sub: h.services.apps.sub,
      items: [
        { icon: Layers, title: s.pwa.title, desc: s.pwa.description, tag: "PWA" },
        { icon: Smartphone, title: s.hybrid.title, desc: s.hybrid.description, tag: "Flutter · RN" },
        { icon: Cpu, title: s.native.title, desc: s.native.description, tag: "Kotlin · Swift" },
      ],
    },
  ];

  return (
    <section id="umiejetnosci" className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHead n="02" label={h.services.label} title={h.services.title} />

        <div className="grid gap-5 lg:grid-cols-2">
          {groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.12}>
              <div className="h-full rounded-3xl border border-border bg-surface p-7 sm:p-9">
                <div className="mb-8 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-foreground text-background">
                    <g.icon size={20} />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{g.title}</h3>
                    <p className="text-[13px] text-muted">{g.sub}</p>
                  </div>
                </div>
                <ul className="divide-y divide-border">
                  {g.items.map((it) => (
                    <motion.li
                      key={it.title}
                      whileHover={{ x: 6 }}
                      transition={{ type: "spring", stiffness: 400, damping: 28 }}
                      className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div>
                        <h4 className="mb-1 flex items-center gap-2 text-[15px] font-semibold tracking-tight">
                          <it.icon size={15} className="text-mint" aria-hidden />
                          {it.title}
                        </h4>
                        <p className="text-[13px] leading-relaxed text-muted">{it.desc}</p>
                      </div>
                      <span className="mt-0.5 shrink-0 rounded-full bg-background px-2.5 py-1 font-mono text-[10px] text-muted transition-colors group-hover:bg-mint group-hover:text-white">
                        {it.tag}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
