"use client";

import Link from "next/link";
import { Linkedin, Facebook } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocalizedPath } from "@/lib/i18n/navigation";
import { Logo } from "@/components/common/Logo";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/andrzej-mich-549b60184/", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61584211565810", label: "Facebook" },
];

export function Footer() {
  const { t } = useLanguage();
  const lp = useLocalizedPath();

  return (
    <footer className="container-x py-10">
      <div className="flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
        <div className="space-y-3">
          <Logo href={lp("/")} />
          <p className="text-[12px] text-muted">
            © {new Date().getFullYear()} Andrzej Mich · Rüti ZH · {t.footer.rights}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-muted">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer me"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-mint"
            >
              <Icon size={14} aria-hidden />
              {label}
            </a>
          ))}
          <Link href={lp("/polityka-prywatnosci")} className="transition-colors hover:text-mint">
            {t.footer.privacy}
          </Link>
          <Link href={lp("/regulamin")} className="transition-colors hover:text-mint">
            {t.footer.terms}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
