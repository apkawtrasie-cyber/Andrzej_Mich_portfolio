"use client";

import Link from "next/link";
import { Github, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Projekty", href: "#projekty" },
  { label: "Usługi", href: "#uslugi" },
  { label: "Opinie", href: "#opinie" },
  { label: "Kontakt", href: "#kontakt" },
];

const socials = [
  { icon: Github, href: "https://github.com/apkawtrasie-cyber", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/andrzej-mich-549b60184/", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61584211565810", label: "Facebook" },
];

export function Footer() {
  const handleNavClick = (href: string) => {
    // Jeżeli jesteśmy na podstronach (np. regulamin), wymuszamy powrót do strony głównej przed scrollowaniem
    if (window.location.pathname !== "/") {
      window.location.href = `/${href}`;
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-background pt-16 pb-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Kolumna 1: O mnie */}
          <div className="space-y-4">
            <Link
              href="/"
              className="font-heading font-bold text-3xl text-[#5E6AD2] hover:text-mint transition-colors"
            >
              Andrzej Mich
            </Link>
            <p className="text-muted text-base leading-relaxed max-w-sm">
              Tworzę nowoczesne aplikacje i strony internetowe, które łączą
              funkcjonalność z pięknym designem. Każdy projekt to nowa przygoda
              w świecie technologii.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted hover:text-mint hover:border-mint transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Kolumna 2: Nawigacja (ukryta na mniejszych ekranach dla czystości, lub zostawiona w innej formie) */}
          <div className="lg:flex flex-col items-center">
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-lg text-foreground">Menu</h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-muted text-sm hover:text-mint transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kolumna 3: Kontakt (z obrazka) */}
          <div className="space-y-4 lg:pl-10">
            <h3 className="font-heading font-semibold text-lg text-foreground">Kontakt</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:andrzejmich2@gmail.com" className="flex items-center gap-3 text-muted hover:text-mint transition-colors text-sm">
                  <Mail size={18} />
                  <span>andrzejmich2@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+41782067379" className="flex items-center gap-3 text-muted hover:text-mint transition-colors text-sm">
                  <Phone size={18} />
                  <span>+41 78 206 73 79</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <MapPin size={18} className="flex-shrink-0" />
                <span>Rüti, Szwajcaria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-muted text-xs">
          <p>© {new Date().getFullYear()} Andrzej Mich. Wszelkie prawa zastrzeżone.</p>
          <div className="flex items-center gap-4">
            <Link href="/polityka-prywatnosci" className="hover:text-mint transition-colors">
              Polityka Prywatności
            </Link>
            <Link href="/regulamin" className="hover:text-mint transition-colors">
              Regulamin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
