"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Cookie } from "lucide-react";
import { useLocalizedPath } from "@/lib/i18n/navigation";

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();
  const lp = useLocalizedPath();

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 pointer-events-none"
        >
          <div className="max-w-7xl mx-auto pointer-events-auto">
            <div className="bg-surface/90 backdrop-blur-md border border-border rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex w-10 h-10 rounded-full bg-mint/10 items-center justify-center flex-shrink-0 mt-1">
                  <Cookie size={20} className="text-mint" />
                </div>
                <div>
                  <h3 className="text-foreground font-heading font-bold text-sm mb-1">
                    {t.cookies.title}
                  </h3>
                  <p className="text-muted text-xs leading-relaxed max-w-3xl">
                    {t.cookies.description}{" "}
                    <Link
                      href={lp("/polityka-prywatnosci")}
                      className="text-mint hover:underline font-medium"
                    >
                      {t.cookies.policyLink}
                    </Link>
                    .
                  </p>
                </div>
              </div>
              <div className="flex-shrink-0 w-full md:w-auto">
                <Button
                  onClick={acceptCookies}
                  className="w-full md:w-auto font-heading font-semibold"
                >
                  {t.cookies.accept}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
