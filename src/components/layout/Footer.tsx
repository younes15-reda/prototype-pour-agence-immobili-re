'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ArrowRight, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white shadow-gold">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                El Bahia <span className="text-gold-400 font-sans font-light text-xl uppercase tracking-widest">Prestige</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              L’agence immobilière de référence à Oran pour l’acquisition, la vente et l’expertise de biens d’exception. Une approche basée sur la transparence, les données du marché et la confidentialité.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gold-500 hover:text-white transition-colors flex items-center justify-center text-slate-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gold-500 hover:text-white transition-colors flex items-center justify-center text-slate-400">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-gold-500 hover:text-white transition-colors flex items-center justify-center text-slate-400">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-gold-400 transition-colors">Accueil</Link>
              </li>
              <li>
                <Link href="/biens" className="hover:text-gold-400 transition-colors">Villas d'Exception</Link>
              </li>
              <li>
                <Link href="/biens?type=Penthouse" className="hover:text-gold-400 transition-colors">Penthouses & Apparts</Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-gold-400 transition-colors">Notre Expertise</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">Nous Contacter</Link>
              </li>
              <li>
                <Link href="/admin" className="text-gold-400 font-semibold hover:underline">Espace Administration (Démo)</Link>
              </li>
            </ul>
          </div>

          {/* Quartiers Oran */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
              Secteurs Prisés (Oran)
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                <span>Canastel & Hauteurs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                <span>Akid Lotfi</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                <span>Point du Jour</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                <span>Les Dunes & Littoral</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                <span>Millénium Commercial</span>
              </li>
            </ul>
          </div>

          {/* Contact & Agency info */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider font-sans border-b border-slate-800 pb-2">
              Siège d'Oran
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>Boulevard Millénium, Résidence El Bahia, Oran 31000, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>+213 (0) 41 55 90 90</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>contact@elbahia-prestige.dz</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} El Bahia Prestige Immobilier Oran. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-gold-500" /> Agence Agréée & Certifiée par l'État
            </span>
            <a href="#" className="hover:text-gold-400 transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
