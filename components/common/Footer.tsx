"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

const navLinks = [
  { label: "O mnie", href: "#o-mnie" },
  { label: "Projekty", href: "#projekty" },
  { label: "Usługi", href: "#uslugi" },
  { label: "Opinie", href: "#opinie" },
  { label: "Kontakt", href: "#kontakt" },
];

const socials = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link
              href="/"
              className="font-heading font-bold text-xl text-foreground hover:text-mint transition-colors"
            >
              Andrzej Mich
            </Link>
            <p className="text-muted text-sm">
              Full-Stack &amp; Mobile Developer
            </p>
          </div>

          <nav>
            <ul className="flex flex-wrap justify-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-muted text-sm hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-muted hover:text-mint hover:border-mint/40 transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-muted text-xs">
          <p>© {new Date().getFullYear()} Andrzej Mich. Wszelkie prawa zastrzeżone.</p>
          <p>
            Zbudowane z{" "}
            <span className="text-mint">Next.js</span> &amp;{" "}
            <span className="text-mint">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
