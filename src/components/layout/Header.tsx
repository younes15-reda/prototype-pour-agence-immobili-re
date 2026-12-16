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
    { name: 'Expertise', href: '/a-propos' },
    { name: 'Contact', href: '/contact' },
    { name: 'Admin', href: '/admin' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-safe transition-colors duration-300 ${
        scrolled
          ? 'py-2.5 bg-cream-100/95 dark:bg-dark-900/95 border-b border-dark-900/10 dark:border-cream-100/12 shadow-luxury dark:shadow-luxury-dark'
          : 'py-3.5 bg-cream-100/90 dark:bg-dark-900/90 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group min-h-[44px]">
            <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-dark-900 dark:text-cream-100 flex items-center gap-1.5">
                El Bahia{' '}
                <span className="text-gold-500 dark:text-gold-400 font-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.2em]">
                  Prestige
                </span>
              </span>
              <span className="text-[11px] uppercase tracking-widest text-slate-600 dark:text-slate-300 block font-medium whitespace-nowrap">
                Immobilier • Oran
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
                      ? 'text-gold-500 dark:text-gold-400 font-semibold'
                      : 'text-dark-900 dark:text-cream-100 hover:text-gold-500 dark:hover:text-gold-400'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-gold-500 dark:bg-gold-400" />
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
              className="min-w-[44px] min-h-[44px] rounded-xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 hover:border-gold-500 flex items-center justify-center transition-colors"
              aria-label={darkMode ? 'Activer le mode jour' : 'Activer le mode nuit'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-dark-900" />}
            </button>

            <Link
              href="/contact"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Estimation Privée</span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-gold-400 flex items-center justify-center"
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
        className={`lg:hidden bg-cream-100 dark:bg-dark-900 border-b border-dark-900/12 dark:border-cream-100/15 px-5 overflow-hidden transition-all duration-300 ease-out ${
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
                  ? 'text-gold-500 dark:text-gold-400 font-semibold'
                  : 'text-dark-900 dark:text-cream-100'
              }`}
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4 text-gold-500 dark:text-gold-400" />
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 min-h-[48px] w-full text-center py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-semibold text-sm flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Estimation Privée</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};
