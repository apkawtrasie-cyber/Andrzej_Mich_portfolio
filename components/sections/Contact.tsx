"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useContactForm } from "@/hooks/useContactForm";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
  }),
};

export function Contact() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();
  const { formData, state, handleChange, handleSubmit } = useContactForm();

  return (
    <section id="kontakt" ref={ref} className="py-24 lg:py-32 relative overflow-hidden bg-surface/30">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[1000px] h-[1000px] bg-mint/5 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-mint text-sm font-heading font-semibold tracking-widest uppercase mb-2"
        >
          {t.contact.label}
        </motion.p>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="font-heading font-bold text-4xl sm:text-5xl mb-16"
        >
          {t.contact.title}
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
              {t.contact.description}
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-mint/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-mint" />
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest font-heading mb-0.5">
                    {t.contact.info.email}
                  </p>
                  <a
                    href={`mailto:${t.contact.emailValue}`}
                    className="text-foreground font-heading font-medium hover:text-mint transition-colors"
                  >
                    {t.contact.emailValue}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-mint/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-mint" />
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest font-heading mb-0.5">
                    {t.contact.info.phone}
                  </p>
                  <a
                    href={`tel:${t.contact.phoneValue.replace(/\s+/g, '')}`}
                    className="text-foreground font-heading font-medium hover:text-mint transition-colors"
                  >
                    {t.contact.phoneValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-mint/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-mint" />
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest font-heading mb-0.5">
                    {t.contact.info.location}
                  </p>
                  <p className="text-foreground font-heading font-medium">
                    {t.contact.locationValue}
                  </p>
                  <p className="text-muted text-sm mt-1 leading-relaxed">
                    Andrzej Mich<br />
                    Unterwiesstrasse 41<br />
                    8630 Rüti
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-mint/20 bg-mint/5">
              <p className="text-mint font-heading font-semibold text-sm mb-1">
                {t.contact.availability}
              </p>
              <p className="text-muted text-sm">
                {t.contact.availabilityDesc}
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d87178.69176378417!2d8.815610816912382!3d47.25884976735515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479ab70fec44c9b9%3A0xc3fecaf215a77f3e!2zUsO8dGksIFN6d2FqY2FyaWE!5e0!3m2!1spl!2spl!4v1715000000000!5m2!1spl!2spl"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) invert(0.8) contrast(1.2)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokalizacja - Rüti, Szwajcaria"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
