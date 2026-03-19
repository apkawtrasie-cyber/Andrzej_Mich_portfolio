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

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="w-full h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden border border-border shadow-xl bg-surface"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d156388.354385055!2d20.921112613044198!3d52.23306532087532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc669a869f01%3A0x72f0be2a88ead3fc!2sWarszawa!5e0!3m2!1spl!2spl!4v1709668482470!5m2!1spl!2spl"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.8) contrast(1.2)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokalizacja - Warszawa"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
