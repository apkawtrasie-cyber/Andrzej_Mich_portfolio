"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { home } from "@/lib/i18n/home";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Logo } from "@/components/common/Logo";
import { useLocalizedPath, isHomePage } from "@/lib/i18n/navigation";

export function Navbar() {
  const { t, language } = useLanguage();
  const h = home[language];
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const navLinks = [
    { label: h.projects.label, href: "#projekty" },
    { label: h.services.label, href: "#umiejetnosci" },
    { label: h.navProcess, href: "#proces" },
    { label: t.nav.about, href: "#o-mnie" },
    { label: t.nav.testimonials, href: "#opinie" },
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Podświetlanie aktywnej sekcji
  useEffect(() => {
    if (!isHomePage(window.location.pathname)) return;
    const ids = [...navLinks.map((l) => l.href), "#kontakt"];
    const els = ids.map((id) => document.querySelector(id)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const lp = useLocalizedPath();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMenuOpen(false);
    if (!isHomePage(window.location.pathname)) return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "border-b border-border/80 bg-background/85 py-3 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo href={lp("/")} onClick={() => setIsMenuOpen(false)} priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={lp(`/${link.href}`)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      active === link.href ? "text-foreground" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {link.label}
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-mint"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <Link
              href={lp("/#kontakt")}
              onClick={(e) => handleNavClick(e, "#kontakt")}
              className="rounded-full bg-foreground px-5 py-2.5 text-[13px] font-semibold text-background transition-all hover:bg-ink-2 hover:shadow-lg hover:shadow-black/10 active:scale-[0.97]"
            >
              {t.contact.label}
            </Link>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface lg:hidden"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col bg-ink text-white lg:hidden"
          >
            <div className="container-x flex items-center justify-between py-5">
              <Logo href={lp("/")} onClick={() => setIsMenuOpen(false)} light />
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
              >
                <X size={20} />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    href={lp(`/${link.href}`)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block border-b border-white/10 py-4 font-heading text-3xl font-semibold tracking-tight transition-colors hover:text-mint-bright"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex items-center justify-between gap-4">
                <LanguageSwitcher className="!border-white/20 !bg-white/5 [&_button]:!text-white/70 [&_button[aria-pressed=true]]:!bg-mint-bright [&_button[aria-pressed=true]]:!text-ink" />
                <Link
                  href={lp("/#kontakt")}
                  onClick={(e) => handleNavClick(e, "#kontakt")}
                  className="rounded-full bg-mint-bright px-6 py-3 text-sm font-semibold text-ink"
                >
                  {t.contact.label}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
