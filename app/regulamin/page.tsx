"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function TermsAndConditions() {
  const { t } = useLanguage();
  
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted hover:text-mint transition-colors mb-12"
          >
            <ArrowLeft size={20} />
            <span className="font-medium text-sm">{t.termsPage.backToHome}</span>
          </Link>

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
          >
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-center text-[#5E6AD2] mb-4">
              {t.termsPage.title}
            </h1>
            <p className="text-center text-muted mb-16">
              {t.termsPage.lastUpdated}: {new Date().toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })}
            </p>

            <div className="space-y-6">
              
              {/* Sekcja 1 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  1. Postanowienia ogólne
                </h2>
                <div className="text-muted leading-relaxed">
                  <p>
                    Niniejszy regulamin określa zasady korzystania ze strony internetowej portfolio Andrzeja Micha. Korzystając z serwisu, akceptujesz wszystkie postanowienia regulaminu.
                  </p>
                </div>
              </div>

              {/* Sekcja 2 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  2. Definicje
                </h2>
                <div className="text-muted leading-relaxed">
                  <p>
                    <strong>Serwis</strong> - strona internetowa portfolio dostępna pod adresem andrzejmich.ch.<br />
                    <strong>Użytkownik</strong> - osoba fizyczna korzystająca z serwisu.<br />
                    <strong>Administrator</strong> - Andrzej Mich, właściciel serwisu.
                  </p>
                </div>
              </div>

              {/* Sekcja 3 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  3. Zasady korzystania
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>Użytkownik zobowiązany jest do korzystania z Serwisu w sposób zgodny z obowiązującym prawem, zasadami współżycia społecznego oraz dobrymi obyczajami.</p>
                  <p>Zakazane jest dostarczanie przez Użytkownika treści o charakterze bezprawnym, w tym rozsyłanie spamu przez formularz kontaktowy.</p>
                </div>
              </div>

              {/* Sekcja 4 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  4. Własność intelektualna
                </h2>
                <div className="text-muted leading-relaxed">
                  <p>
                    Wszystkie materiały udostępniane w Serwisie, w tym tekst, grafiki, logo i kod źródłowy, stanowią własność Administratora lub zostały użyte na podstawie odpowiednich licencji i podlegają ochronie prawnej.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
