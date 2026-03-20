"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { Github, Linkedin, Facebook, Mail, Phone, MapPin } from "lucide-react";


const socials = [
  { icon: Github, href: "https://github.com/apkawtrasie-cyber", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/andrzej-mich-549b60184/", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61584211565810", label: "Facebook" },
];

export function Footer() {
  const { t } = useLanguage();

  const navLinks = [
    { label: t.nav.about, href: "#o-mnie" },
    { label: t.nav.projects, href: "#projekty" },
    { label: t.nav.skills, href: "#umiejetnosci" },
    { label: t.nav.testimonials, href: "#opinie" },
    { label: t.nav.contact, href: "#kontakt" },
  ];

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
            <Link href="/" className="inline-flex">
              <Image
                src="/logo_andrzej_mich.svg"
                alt="Andrzej Mich"
                width={160}
                height={40}
              />
            </Link>
            <p className="text-muted text-base leading-relaxed max-w-sm">
              {t.footer.description}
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
              <h3 className="font-heading font-semibold text-lg text-foreground">{t.footer.menu}</h3>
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
            <h3 className="font-heading font-semibold text-lg text-foreground">{t.footer.contactTitle}</h3>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${t.contact.emailValue}`} className="flex items-center gap-3 text-muted hover:text-mint transition-colors text-sm">
                  <Mail size={18} />
                  <span>{t.contact.emailValue}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${t.contact.phoneValue.replace(/\s/g, '')}`} className="flex items-center gap-3 text-muted hover:text-mint transition-colors text-sm">
                  <Phone size={18} />
                  <span>{t.contact.phoneValue}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted text-sm">
                <MapPin size={18} className="flex-shrink-0" />
                <span>{t.contact.locationValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-muted text-xs">
          <p>© {new Date().getFullYear()} Andrzej Mich. {t.footer.rights}</p>
          <div className="flex items-center gap-4">
            <Link href="/polityka-prywatnosci" className="hover:text-mint transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/regulamin" className="hover:text-mint transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
