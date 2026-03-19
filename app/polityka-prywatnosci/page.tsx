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

export default function PrivacyPolicy() {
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
                  I. Postanowienia ogólne i Administrator Danych
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>Administratorem Państwa danych osobowych jest Andrzej Mich.</p>
                  <p className="font-medium text-mint">
                    andrzejmich2@gmail.com &nbsp;&nbsp; +41 78 206 73 79
                  </p>
                  <p>
                    Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych przekazanych przez użytkowników w związku z korzystaniem ze strony internetowej dostępnej pod adresem https://andrzejmich.ch.
                  </p>
                  <p>
                    Administrator oświadcza, że przetwarza dane osobowe zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (ogólne rozporządzenie o ochronie danych, RODO).
                  </p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  II. Cel i zakres zbierania danych
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>Dane osobowe użytkowników zbierane są wyłącznie w celu:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>odpowiedzi na zapytania przesłane za pośrednictwem formularza kontaktowego,</li>
                    <li>przedstawienia oferty i ewentualnego zawarcia umowy o świadczenie usług,</li>
                    <li>zapewnienia prawidłowego działania strony internetowej.</li>
                  </ul>
                  <p>Zakres zbieranych danych może obejmować: imię i nazwisko, adres e-mail, numer telefonu oraz inne informacje dobrowolnie podane w treści wiadomości.</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  III. Prawa użytkowników
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>Każdy użytkownik ma prawo do:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>dostępu do treści swoich danych oraz ich sprostowania, usunięcia lub ograniczenia przetwarzania,</li>
                    <li>wniesienia sprzeciwu wobec przetwarzania,</li>
                    <li>przenoszenia danych,</li>
                    <li>cofnięcia zgody na przetwarzanie w dowolnym momencie bez wpływu na zgodność z prawem przetwarzania.</li>
                  </ul>
                  <p>W celu realizacji swoich praw, prosimy o kontakt pod adresem: andrzejmich2@gmail.com.</p>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="font-heading font-semibold text-2xl text-foreground">
                  IV. Pliki cookies (ciasteczka)
                </h2>
                <div className="text-muted leading-relaxed space-y-4">
                  <p>
                    Strona internetowa wykorzystuje pliki cookies do poprawnego działania, a także do celów analitycznych i statystycznych (np. określenie liczby odwiedzin strony).
                  </p>
                  <p>
                    Użytkownik może samodzielnie i w każdym czasie zmienić ustawienia dotyczące plików cookies, określając warunki ich przechowywania i uzyskiwania dostępu przez pliki cookies do Urządzenia Użytkownika. Zmiany ustawień można dokonać za pomocą ustawień przeglądarki internetowej.
                  </p>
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
