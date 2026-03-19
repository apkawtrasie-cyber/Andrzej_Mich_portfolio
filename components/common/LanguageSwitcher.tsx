"use client";

import { useLanguage } from '@/contexts/LanguageContext';
import { languages, Language } from '@/lib/i18n/config';
import { Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border hover:border-mint/30 transition-colors"
        aria-label="Change language"
      >
        <Globe size={18} className="text-mint" />
        <span className="text-sm font-medium">{languages[language].flag}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-lg shadow-lg overflow-hidden z-50">
          {Object.entries(languages).map(([lang, { name, flag }]) => (
            <button
              key={lang}
              onClick={() => {
                setLanguage(lang as Language);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-mint/10 transition-colors ${
                language === lang ? 'bg-mint/20 text-mint' : 'text-foreground'
              }`}
            >
              <span className="text-xl">{flag}</span>
              <span className="text-sm font-medium">{name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
