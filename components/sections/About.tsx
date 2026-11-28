"use client";

import { Clock, ShieldCheck, MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";
import { Reveal } from "@/components/common/Reveal";

const stack = ["React", "Next.js", "TypeScript", "Flutter", "React Native", "Kotlin", "Swift", "Supabase", "Firebase"];

export function About() {
  const { t, language } = useLanguage();
  const h = home[language].about;
  const f = t.about.features;

  const cards = [
    { icon: Clock, ...f.timeliness },
    { icon: ShieldCheck, ...f.professionalism },
    { icon: MessageSquare, ...f.communication },
  ];

  return (
    <section id="o-mnie" className="py-20 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">04 — {h.label}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              {h.hello}
            </h2>
          </Reveal>
        </div>

        <div>
          <Reveal delay={0.1}>
            <p className="text-[17px] leading-relaxed text-foreground/85">{t.about.description}</p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={0.1 + i * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-mint/40 hover:shadow-lg hover:shadow-black/5">
                  <c.icon size={18} className="mb-4 text-mint transition-transform duration-300 group-hover:scale-110" aria-hidden />
                  <h3 className="mb-1.5 text-[15px] font-semibold tracking-tight">{c.title}</h3>
                  <p className="text-[12.5px] leading-relaxed text-muted">{c.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech stack">
              {stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-mint hover:text-mint"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
