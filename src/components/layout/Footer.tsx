'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 text-cream-200 pt-14 pb-10 border-t border-cream-100/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 min-h-[44px]">
              <div className="w-10 h-10 rounded-xl bg-terracotta-500 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-display text-2xl font-bold text-cream-100 tracking-tight">
                El Bahia{' '}
                <span className="text-terracotta-400 font-sans font-semibold text-sm uppercase tracking-[0.18em]">
                  Architecture
                </span>
              </span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Prototype front-end d’exposition résidentielle à Oran : catalogue sélectif, visite
              architecturale en 3D et documentation technique pièce par pièce.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h2 className="text-cream-100 font-semibold text-xs uppercase tracking-widest font-sans border-b border-dark-700 pb-2">
              Navigation
            </h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/" className="inline-flex items-center min-h-[44px] hover:text-terracotta-400 transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/biens" className="inline-flex items-center min-h-[44px] hover:text-terracotta-400 transition-colors">
                  Catalogue des Biens
                </Link>
              </li>
              <li>
                <Link href="/biens?type=Penthouse" className="inline-flex items-center min-h-[44px] hover:text-terracotta-400 transition-colors">
                  Penthouses &amp; Appartements
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="inline-flex items-center min-h-[44px] hover:text-terracotta-400 transition-colors">
                  Méthode &amp; Cahier Technique
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center min-h-[44px] hover:text-terracotta-400 transition-colors">
                  Contact (Démo)
                </Link>
              </li>
              <li>
                <Link href="/admin" className="inline-flex items-center min-h-[44px] text-terracotta-400 font-semibold hover:underline">
                  Espace Gestion (Démo Locale)
                </Link>
              </li>
            </ul>
          </div>

          {/* Secteurs Oran */}
          <div className="space-y-3">
            <h2 className="text-cream-100 font-semibold text-xs uppercase tracking-widest font-sans border-b border-dark-700 pb-2">
              Secteurs (Oran)
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                'Canastel',
                'Akid Lotfi',
                'Point du Jour',
                'Les Dunes / Littoral',
                'Millénium',
                'Courbet / Centre',
              ].map((secteur) => (
                <li key={secteur}>
                  <Link
                    href={`/biens?neighborhood=${encodeURIComponent(secteur.split(' ')[0])}`}
                    className="hover:text-terracotta-400 transition-colors"
                  >
                    {secteur}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Coordinates */}
          <div className="space-y-3">
            <h2 className="text-cream-100 font-semibold text-xs uppercase tracking-widest font-sans border-b border-dark-700 pb-2">
              Coordonnées Démo
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-terracotta-400 shrink-0 mt-1" />
                <span>Boulevard Millénium (adresse fictive de démonstration), Oran 31000</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-terracotta-400 shrink-0" />
                <span>+213 (0) 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-terracotta-400 shrink-0" />
                <span className="break-all">contact@exemple.invalid</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-8 border-t border-dark-700 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} El Bahia Architecture — Prototype Front-End sans base de données.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-terracotta-400" /> Données &amp; chiffres de démonstration
            </span>
            <Link href="/contact" className="hover:text-terracotta-400 transition-colors">
              Mentions Prototype
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
