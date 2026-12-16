'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Building2 } from 'lucide-react';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [requestType, setRequestType] = useState<'Achat' | 'Vente' | 'Estimation' | 'Autre'>('Achat');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 pb-24">
      {/* Header Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-500 dark:text-terracotta-400">
          Formulaire de Démonstration
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-dark-900 dark:text-cream-100">
          Prendre Contact (Interface Démo)
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Cet écran illustre le parcours de demande de renseignements ou d&apos;estimation sans transmission backend.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Demo Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dark-900/10 dark:border-cream-100/12">
            <h2 className="font-display text-2xl font-bold text-dark-900 dark:text-cream-100">
              Simulateur de Demande
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta-500 dark:text-terracotta-400 bg-terracotta-500/10 px-3 py-1 rounded-md border border-terracotta-500/25">
              Mode Test Local
            </span>
          </div>

          {formSubmitted ? (
            <div className="p-8 rounded-2xl bg-emerald-950/10 dark:bg-emerald-950/60 border border-emerald-500/35 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-dark-900 dark:text-cream-100">
                Simulation Enregistrée
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                Action simulée localement pour la catégorie <strong>{requestType}</strong>. Aucun e-mail
                ou appel externe n&apos;a été déclenché.
              </p>
              <button
                type="button"
                onClick={() => setFormSubmitted(false)}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-dark-900 dark:bg-dark-700 text-white font-semibold text-xs"
              >
                Réinitialiser le formulaire
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFormSubmitted(true);
              }}
              className="space-y-6 text-sm"
            >
              <div>
                <span className="block text-dark-900 dark:text-cream-100 font-semibold mb-2">
                  Objet de la Demande
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Achat', 'Vente', 'Estimation', 'Autre'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRequestType(type)}
                      className={`min-h-[44px] py-2.5 px-3 rounded-xl font-semibold text-xs transition-colors ${
                        requestType === type
                          ? 'bg-terracotta-500 text-white'
                          : 'bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 hover:bg-cream-200 dark:hover:bg-dark-700'
                      }`}
                    >
                      {type === 'Achat' ? 'Acquérir' : type === 'Vente' ? 'Vendre' : type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Nom complet (exemple) *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Profil Démo"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-tel" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Téléphone fictif *
                  </label>
                  <input
                    id="contact-tel"
                    type="tel"
                    required
                    placeholder="06 00 00 00 00"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Adresse Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="utilisateur@exemple.invalid"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-sector" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Secteur d&apos;Oran
                  </label>
                  <select
                    id="contact-sector"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                  >
                    <option value="Canastel">Canastel</option>
                    <option value="Akid Lotfi">Akid Lotfi</option>
                    <option value="Point du Jour">Point du Jour</option>
                    <option value="Les Dunes">Les Dunes / Ain El Turk</option>
                    <option value="Millénium">Millénium</option>
                    <option value="Autre">Autre secteur sur Oran</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Précisez vos critères indicatifs de surface ou de secteur..."
                  className="w-full p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Simuler l&apos;Envoi</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Demo Coordinates */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-2xl bg-dark-900 text-cream-100 space-y-6 border border-cream-100/12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-terracotta-500/20 text-terracotta-400 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">Coordonnées Démo</h2>
                <p className="text-xs text-terracotta-400 font-medium">El Bahia Architecture (Prototype)</p>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-terracotta-400 shrink-0 mt-1" />
                <span>Boulevard Millénium (adresse fictive), Oran 31000, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-terracotta-400 shrink-0" />
                <span>+213 (0) 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-terracotta-400 shrink-0" />
                <span className="break-all">contact@exemple.invalid</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-terracotta-400 shrink-0 mt-1" />
                <span>Horaires indicatifs : Samedi – Jeudi, 09h00 – 18h30</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-dark-700">
              <Link
                href="/biens"
                className="min-h-[44px] w-full py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-xs text-center transition-colors flex items-center justify-center gap-2"
              >
                <Building2 className="w-4 h-4" /> Consulter le Catalogue Démo
              </Link>
            </div>
          </div>

          <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-dark-900 border border-cream-100/15 flex items-center justify-center">
            <svg viewBox="0 0 600 260" className="absolute inset-0 w-full h-full opacity-35" aria-hidden="true">
              <path d="M0 100 Q190 60 360 120 T600 80" stroke="#E86F52" strokeWidth="1.5" fill="none" />
              <path d="M0 180 Q240 150 400 195 T600 165" stroke="#98ABA5" strokeWidth="1" fill="none" />
              <path d="M130 0 L150 260 M310 0 L285 260 M465 0 L490 260" stroke="#31534D" strokeWidth="1" />
            </svg>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-11 h-11 rounded-xl bg-terracotta-500 text-white flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="mt-2.5 px-3.5 py-1.5 rounded-lg bg-dark-950 text-cream-100 text-xs font-semibold border border-terracotta-400/40">
                Secteur Millénium, Oran (Démo)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
