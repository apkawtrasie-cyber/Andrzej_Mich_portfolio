"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/components/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";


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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (window.location.pathname !== "/") {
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
            href="/"
            className="font-heading font-bold text-2xl tracking-tight z-50"
            onClick={() => setIsMenuOpen(false)}
          >
            Andrzej Mich
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={`/${link.href}`}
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
              href="/#kontakt"
              onClick={(e) => handleNavClick(e, "#kontakt")}
              className="bg-mint text-background px-5 py-2.5 rounded-lg text-sm font-heading font-semibold hover:bg-mint/90 transition-colors"
            >
              {t.contact.label}
            </Link>
          </nav>

          {/* Mobile Menu Toggle and Language Switcher */}
          <div className="lg:hidden flex items-center gap-3 z-50">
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

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm lg:hidden z-[60] flex flex-col">
          {/* Fixed header inside menu with close button */}
          <div className="flex-shrink-0 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="font-heading font-bold text-2xl tracking-tight"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Andrzej Mich
                </Link>
                <div className="flex items-center gap-3">
                  <LanguageSwitcher />
                  <button
                    className="text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* Menu content - scrollable */}
          <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center py-8">
            <ul className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-2xl font-heading font-medium text-foreground hover:text-mint transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#kontakt"
                onClick={(e) => handleNavClick(e, "#kontakt")}
                className="mt-4 inline-block bg-mint text-background px-8 py-4 rounded-xl text-lg font-heading font-semibold"
              >
                {t.contact.label}
              </Link>
            </li>
          </ul>
          </div>
        </div>
      )}
    </header>
  );
}
