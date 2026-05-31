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

export default function PrivacyPolicy() {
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
            <span className="font-medium text-sm">{t.privacyPage.backToHome}</span>
          </Link>

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
          >
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-center text-[#5E6AD2] mb-4">
              {t.privacyPage.title}
            </h1>
            <p className="text-center text-muted mb-16">
              {t.privacyPage.lastUpdated}: {new Date().toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" })}
            </p>

            <div className="bg-surface border border-border rounded-3xl p-8 sm:p-12 space-y-12 shadow-2xl">
              
              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  {t.privacyPage.sections.general.title}
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  {t.privacyPage.sections.general.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <p className="font-medium text-mint">
                    {t.contact.emailValue} &nbsp;&nbsp; {t.contact.phoneValue}
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  {t.privacyPage.sections.purpose.title}
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>{t.privacyPage.sections.purpose.intro}</p>
                  <ul className="list-disc pl-5 space-y-2">
                    {t.privacyPage.sections.purpose.items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                  <p>{t.privacyPage.sections.purpose.outro}</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  {t.privacyPage.sections.rights.title}
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>{t.privacyPage.sections.rights.intro}</p>
                  <ul className="list-disc pl-5 space-y-2">
                    {t.privacyPage.sections.rights.items.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                  <p>{t.privacyPage.sections.rights.outro}</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  {t.privacyPage.sections.cookies.title}
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  {t.privacyPage.sections.cookies.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>

            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
