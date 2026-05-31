"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/components/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useLocalizedPath, isHomePage } from "@/lib/i18n/navigation";


export function Navbar() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.about, href: "#o-mnie" },
    { label: t.nav.projects, href: "#projekty" },
    { label: t.nav.skills, href: "#umiejetnosci" },
    { label: t.nav.testimonials, href: "#opinie" },
    { label: t.nav.contact, href: "#kontakt" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const lp = useLocalizedPath();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!isHomePage(window.location.pathname)) {
      return; // Domyślne działanie linku zadziała (przekierowanie na stronę główną z kotwicą)
    }
    
    e.preventDefault();
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href={lp("/")}
              className="flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <Image
                src="/logo_andrzej_mich.svg"
                alt="Andrzej Mich – Full-Stack Developer Portfolio"
                width={160}
                height={40}
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-4">
              <ul className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={lp(`/${link.href}`)}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm font-heading font-medium text-muted hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <LanguageSwitcher />
              <Link
                href={lp("/#kontakt")}
                onClick={(e) => handleNavClick(e, "#kontakt")}
                className="bg-mint text-background px-5 py-2.5 rounded-lg text-sm font-heading font-semibold hover:bg-mint/90 transition-colors"
              >
                {t.contact.label}
              </Link>
            </nav>

            {/* Mobile Menu Toggle and Language Switcher */}
            <div className="lg:hidden flex items-center gap-3">
              <LanguageSwitcher />
              <button
                className="text-foreground"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav - OUTSIDE header to avoid stacking context issues */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 lg:hidden z-[100] flex flex-col"
          style={{ backgroundColor: '#0d0d0d' }}
        >
          {/* Header row inside menu */}
          <div className="flex-shrink-0 border-b border-white/10 px-4 py-4 flex items-center justify-between">
            <Link
              href={lp("/")}
              className="flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <Image
                src="/logo_andrzej_mich.svg"
                alt="Andrzej Mich – Full-Stack Developer Portfolio"
                width={160}
                height={40}
                priority
              />
            </Link>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <button
                className="text-white"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
          </div>
          {/* Menu links */}
          <div className="flex-1 flex flex-col items-center justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={lp(`/${link.href}`)}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-2xl font-heading font-medium text-white hover:text-mint transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={lp("/#kontakt")}
              onClick={(e) => handleNavClick(e, "#kontakt")}
              className="mt-2 inline-block bg-mint text-background px-8 py-3 rounded-lg text-lg font-heading font-semibold hover:bg-mint/90 transition-colors"
            >
              {t.contact.label}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
