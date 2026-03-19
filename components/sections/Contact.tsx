"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useContactForm } from "@/hooks/useContactForm";
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function Contact() {
  const { ref, isInView } = useScrollAnimation();
  const { formData, state, handleChange, handleSubmit } = useContactForm();

  return (
    <section id="kontakt" ref={ref} className="py-24 lg:py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2"
        >
          Kontakt
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-16"
        >
          Zacznijmy projekt.
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <p className="text-muted text-lg leading-relaxed">
              Masz pomysł na produkt cyfrowy? Chętnie pogadam. Opisz swój
              projekt, a odpiszę w ciągu 24 godzin z propozycją współpracy.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-mint/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-mint" />
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest font-heading mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:andrzej@example.com"
                    className="text-foreground font-heading font-medium hover:text-mint transition-colors"
                  >
                    andrzej@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-mint/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-mint" />
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest font-heading mb-0.5">
                    Lokalizacja
                  </p>
                  <p className="text-foreground font-heading font-medium">
                    Polska / Praca zdalna
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-mint/20 bg-mint/5">
              <p className="text-mint font-heading font-semibold text-sm mb-1">
                Dostępny do nowych projektów
              </p>
              <p className="text-muted text-sm">
                Aktualnie przyjmuję zlecenia. Czas odpowiedzi: do 24h.
              </p>
            </div>
          </motion.div>

          <motion.form
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-heading font-medium">
                  Imię i nazwisko
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jan Kowalski"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-foreground text-sm font-heading font-medium">
                  Email
                </label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jan@firma.pl"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-foreground text-sm font-heading font-medium">
                Opis projektu
              </label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Opowiedz mi o swoim projekcie – co chcesz zbudować, jaki masz budżet i termin..."
                rows={5}
                required
              />
            </div>

            {state.error && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle size={16} />
                <span>{state.error}</span>
              </div>
            )}

            {state.success && (
              <div className="flex items-center gap-2 text-mint text-sm">
                <CheckCircle size={16} />
                <span>Wiadomość wysłana! Odezwę się wkrótce.</span>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={state.loading}
              className="w-full font-heading font-semibold group"
            >
              {state.loading ? (
                "Wysyłanie..."
              ) : (
                <>
                  Wyślij wiadomość
                  <Send
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
