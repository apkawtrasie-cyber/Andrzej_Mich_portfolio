"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/components/lib/utils";

const navLinks = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Moje projekty", href: "#projekty" },
  { label: "Produkty/Usługi", href: "#uslugi" },
  { label: "Opinie klientów", href: "#opinie" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-heading font-bold text-xl text-foreground hover:text-mint transition-colors"
        >
          Andrzej Mich
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="text-sm text-muted hover:text-foreground transition-colors cursor-pointer font-body"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex">
          <Button
            size="default"
            onClick={() => handleNavClick("#kontakt")}
            className="font-heading font-semibold"
          >
            Darmowa wycena
          </Button>
        </div>

        <button
          className="lg:hidden text-muted hover:text-foreground transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden bg-surface border-b border-border">
          <ul className="flex flex-col px-4 py-4 gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="text-sm text-muted hover:text-foreground transition-colors w-full text-left py-2"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <Button
                className="w-full font-heading font-semibold"
                onClick={() => handleNavClick("#kontakt")}
              >
                Darmowa wycena
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
