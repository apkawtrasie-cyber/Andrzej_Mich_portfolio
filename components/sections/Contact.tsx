"use client";

import { Mail, Phone, MapPin, CheckCircle2, AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { useContactForm } from "@/hooks/useContactForm";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";
import { Reveal } from "@/components/common/Reveal";

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-mint-bright focus:outline-none focus:ring-0";

export function Contact() {
  const { t, language } = useLanguage();
  const h = home[language].contact;
  const { formData, state, handleChange, toggleType, handleSubmit } = useContactForm(h.error);

  const rows = [
    { icon: Mail, label: t.contact.info.email, value: t.contact.emailValue, href: `mailto:${t.contact.emailValue}` },
    { icon: Phone, label: t.contact.info.phone, value: t.contact.phoneValue, href: `tel:${t.contact.phoneValue.replace(/\s+/g, "")}` },
    { icon: MapPin, label: t.contact.info.location, value: t.contact.locationValue },
  ];

  return (
    <section id="kontakt" className="px-3 pb-3 pt-10 sm:px-5 lg:pb-5">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] bg-ink p-7 text-white sm:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-mint-bright/10 blur-3xl"
        />
        <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow mb-4 !text-mint-bright">07 — {h.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mb-5 text-[clamp(2.2rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                {h.title}
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mb-10 max-w-sm text-[14px] leading-relaxed text-white/60">{t.contact.description}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="divide-y divide-white/10 border-y border-white/10 text-sm">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-4 py-4">
                    <dt className="flex items-center gap-2.5 text-white/50">
                      <r.icon size={15} aria-hidden />
                      {r.label}
                    </dt>
                    <dd className="font-medium">
                      {r.href ? (
                        <a href={r.href} className="transition-colors hover:text-mint-bright">
                          {r.value}
                        </a>
                      ) : (
                        r.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <address className="mt-4 text-[12px] not-italic leading-relaxed text-white/40">
                Andrzej Mich · Unterwiesstrasse 41 · 8630 Rüti ZH
              </address>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
              <fieldset>
                <legend className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                  {h.projectType}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {h.types.map((type) => {
                    const on = formData.projectTypes.includes(type);
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleType(type)}
                        className={`rounded-full border px-4 py-2 text-[13px] transition-all duration-200 active:scale-95 ${
                          on
                            ? "border-mint-bright bg-mint-bright text-ink"
                            : "border-white/15 text-white/80 hover:border-white/40"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">{h.name}</span>
                  <input name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">{h.email}</span>
                  <input name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="email" className={field} />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">{h.message}</span>
                <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} className={`${field} resize-none`} />
              </label>

              <button
                type="submit"
                disabled={state.loading}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-mint-bright text-[15px] font-semibold text-ink transition-all hover:brightness-95 hover:shadow-lg hover:shadow-mint-bright/20 active:scale-[0.99] disabled:opacity-60"
              >
                {state.loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> {h.sending}
                  </>
                ) : (
                  <>
                    {h.send}
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-[1.5rem] text-[13px]">
                {state.success && (
                  <p className="flex items-center gap-2 text-mint-bright">
                    <CheckCircle2 size={15} /> {h.success}
                  </p>
                )}
                {state.error && (
                  <p className="flex items-center gap-2 text-red-300">
                    <AlertCircle size={15} /> {state.error}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
