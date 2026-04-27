'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { Menu, X, Globe } from 'lucide-react';
import Button from './ui/Button';

export default function Header() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navItems = [
    { label: t('home'), href: '/' },
    { label: t('experience'), href: '/#experience' },
    { label: t('solutions'), href: '/#solutions' },
    { label: t('articles'), href: '/#articles' },
  ];

  const switchLocale = (locale: 'es' | 'en') => {
    router.replace(pathname, { locale });
    setLangMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex items-center">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="8" fill="#1D2939" />
                <text
                  x="20"
                  y="26"
                  textAnchor="middle"
                  fill="white"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="Montserrat"
                >
                  H
                </text>
              </svg>
              <span className="ml-2 text-xl font-bold text-text-primary tracking-tight">
                Heinsohn
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-text-secondary hover:text-primary-red transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right side: CTA + Language */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="primary" size="sm">
              {t('scheduleDemo')}
            </Button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 text-text-secondary hover:text-primary-red transition-colors cursor-pointer p-2"
              >
                <Globe className="w-5 h-5" />
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-24 bg-white border border-border-light rounded-lg shadow-lg py-1 z-50">
                  <button
                    onClick={() => switchLocale('es')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-bg-light transition-colors cursor-pointer"
                  >
                    ES
                  </button>
                  <button
                    onClick={() => switchLocale('en')}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-bg-light transition-colors cursor-pointer"
                  >
                    EN
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-text-primary cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-border-light">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-sm font-medium text-text-secondary hover:text-primary-red py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-border-light">
              <Button variant="primary" size="sm" className="w-full">
                {t('scheduleDemo')}
              </Button>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => switchLocale('es')}
                className="px-3 py-1 text-sm rounded border border-border-light hover:bg-bg-light cursor-pointer"
              >
                ES
              </button>
              <button
                onClick={() => switchLocale('en')}
                className="px-3 py-1 text-sm rounded border border-border-light hover:bg-bg-light cursor-pointer"
              >
                EN
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
