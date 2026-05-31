"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocalizedPath } from "@/lib/i18n/navigation";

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
  const lp = useLocalizedPath();
  
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href={lp("/")}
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
                  {t.termsPage.sections.general.title}
                </h2>
                <div className="text-muted leading-relaxed">
                  <p>{t.termsPage.sections.general.content}</p>
                </div>
              </div>

              {/* Sekcja 2 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  {t.termsPage.sections.definitions.title}
                </h2>
                <div className="text-muted leading-relaxed">
                  <p style={{ whiteSpace: 'pre-line' }}>{t.termsPage.sections.definitions.content}</p>
                </div>
              </div>

              {/* Sekcja 3 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  {t.termsPage.sections.usage.title}
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  {Array.isArray(t.termsPage.sections.usage.content) ? (
                    t.termsPage.sections.usage.content.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{t.termsPage.sections.usage.content}</p>
                  )}
                </div>
              </div>

              {/* Sekcja 4 */}
              <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
                <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                  {t.termsPage.sections.ip.title}
                </h2>
                <div className="text-muted leading-relaxed">
                  <p>{t.termsPage.sections.ip.content}</p>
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
