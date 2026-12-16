'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Sun, Moon, Menu, X, PhoneCall, ChevronRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setDarkMode(document.documentElement.classList.contains('dark'));

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('elbahia_theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Catalogue', href: '/biens' },
    { name: 'Méthode', href: '/a-propos' },
    { name: 'Contact', href: '/contact' },
    { name: 'Admin', href: '/admin' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-safe transition-colors duration-200 ${
        scrolled
          ? 'py-2.5 bg-cream-100/95 dark:bg-dark-900/95 border-b border-dark-900/12 dark:border-cream-100/12'
          : 'py-3.5 bg-cream-100/95 dark:bg-dark-900/95 border-b border-dark-900/8 dark:border-cream-100/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-h-[44px] shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-terracotta-500 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <span className="font-display text-base sm:text-xl font-bold tracking-tight text-dark-900 dark:text-cream-100 flex items-baseline gap-1.5">
                <span>El Bahia</span>
                <span className="text-terracotta-500 dark:text-terracotta-400 font-sans font-semibold text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em]">
                  Architecture
                </span>
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300 block font-medium">
                Oran • Prototype Démo
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-terracotta-500 dark:text-terracotta-400 font-semibold'
                      : 'text-dark-900 dark:text-cream-100 hover:text-terracotta-500 dark:hover:text-terracotta-400'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-terracotta-500 dark:bg-terracotta-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 hover:border-terracotta-500 flex items-center justify-center transition-colors"
              aria-label={darkMode ? 'Activer le mode jour' : 'Activer le mode nuit'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-terracotta-400" /> : <Moon className="w-4 h-4 text-dark-900" />}
            </button>

            <Link
              href="/contact"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Prendre Contact</span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-terracotta-400 flex items-center justify-center"
              aria-label={darkMode ? 'Activer le mode jour' : 'Activer le mode nuit'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden bg-cream-100 dark:bg-dark-900 border-b border-dark-900/12 dark:border-cream-100/15 px-5 overflow-hidden transition-all duration-200 ${
          mobileMenuOpen ? 'max-h-[440px] py-5 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Menu mobile" className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`min-h-[46px] text-base font-medium flex items-center justify-between py-2.5 border-b border-dark-900/10 dark:border-cream-100/10 ${
                pathname === link.href
                  ? 'text-terracotta-500 dark:text-terracotta-400 font-semibold'
                  : 'text-dark-900 dark:text-cream-100'
              }`}
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 min-h-[48px] w-full text-center py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Prendre Contact</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};
