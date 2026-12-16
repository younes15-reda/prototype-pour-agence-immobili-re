'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 text-cream-200 pt-16 pb-12 border-t border-cream-100/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 min-h-[44px]">
              <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-cream-100 tracking-tight">
                El Bahia{' '}
                <span className="text-gold-400 font-sans font-semibold text-base uppercase tracking-[0.2em]">
                  Prestige
                </span>
              </span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Agence immobilière spécialisée dans les villas contemporaines, penthouses et biens
              patrimoniaux d’Oran. Une approche fondée sur la précision architecturale et les données
              locales.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#visite-3d"
                aria-label="Instagram El Bahia Prestige"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-dark-800 hover:bg-gold-500 text-slate-300 hover:text-white transition-colors flex items-center justify-center border border-cream-100/12"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#visite-3d"
                aria-label="Facebook El Bahia Prestige"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-dark-800 hover:bg-gold-500 text-slate-300 hover:text-white transition-colors flex items-center justify-center border border-cream-100/12"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#visite-3d"
                aria-label="LinkedIn El Bahia Prestige"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-dark-800 hover:bg-gold-500 text-slate-300 hover:text-white transition-colors flex items-center justify-center border border-cream-100/12"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h2 className="text-cream-100 font-semibold text-xs uppercase tracking-widest font-sans border-b border-dark-700 pb-2">
              Navigation
            </h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/" className="inline-flex items-center min-h-[44px] hover:text-gold-400 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/biens" className="inline-flex items-center min-h-[44px] hover:text-gold-400 transition-colors">
                  Catalogue des Biens
                </Link>
              </li>
              <li>
                <Link href="/biens?type=Penthouse" className="inline-flex items-center min-h-[44px] hover:text-gold-400 transition-colors">
                  Penthouses &amp; Appartements
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="inline-flex items-center min-h-[44px] hover:text-gold-400 transition-colors">
                  Notre Expertise
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center min-h-[44px] hover:text-gold-400 transition-colors">
                  Nous Contacter
                </Link>
              </li>
              <li>
                <Link href="/admin" className="inline-flex items-center min-h-[44px] text-gold-400 font-semibold hover:underline">
                  Espace Administration (Démo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Quartiers Oran */}
          <div className="space-y-4">
            <h2 className="text-cream-100 font-semibold text-xs uppercase tracking-widest font-sans border-b border-dark-700 pb-2">
              Secteurs Prisés (Oran)
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'Canastel & Hauteurs',
                'Akid Lotfi',
                'Point du Jour',
                'Les Dunes & Littoral',
                'Millénium Commercial',
              ].map((secteur) => (
                <li key={secteur} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                  <span>{secteur}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Agency info */}
          <div className="space-y-4">
            <h2 className="text-cream-100 font-semibold text-xs uppercase tracking-widest font-sans border-b border-dark-700 pb-2">
              Siège d&apos;Oran
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>Boulevard Millénium, Résidence El Bahia, Oran 31000, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+21341559090" className="hover:text-gold-400 transition-colors">
                  +213 (0) 41 55 90 90
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:contact@elbahia-prestige.dz" className="hover:text-gold-400 transition-colors break-all">
                  contact@elbahia-prestige.dz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-8 border-t border-dark-700 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} El Bahia Prestige Immobilier Oran. Prototype vitrine.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-gold-400" /> Accompagnement Notarié &amp; Expertise
            </span>
            <Link href="/contact" className="hover:text-gold-400 transition-colors">
              Mentions Légales
            </Link>
            <Link href="/contact" className="hover:text-gold-400 transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
