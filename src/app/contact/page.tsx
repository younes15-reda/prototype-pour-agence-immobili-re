'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Building2 } from 'lucide-react';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [requestType, setRequestType] = useState<'Achat' | 'Vente' | 'Estimation' | 'Autre'>('Achat');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 pb-24">
      {/* Header Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500 dark:text-gold-400">
          Entrons en Contact
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-dark-900 dark:text-cream-100">
          Parlons de votre Projet Immobilier à Oran
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Que vous souhaitiez estimer votre bien, acquérir une villa à Canastel ou planifier un
          investissement, nos conseillers sont à votre écoute.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Interactive Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 shadow-luxury dark:shadow-luxury-dark space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dark-900/10 dark:border-cream-100/12">
            <h2 className="font-serif text-2xl font-bold text-dark-900 dark:text-cream-100">
              Formulaire de Demande Privée
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gold-500 dark:text-gold-400 bg-gold-500/10 px-3 py-1 rounded-lg border border-gold-500/25">
              Réponse sous 24h
            </span>
          </div>

          {formSubmitted ? (
            <div className="animate-fade-in p-8 rounded-2xl bg-emerald-950/10 dark:bg-emerald-950/60 border border-emerald-500/35 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-dark-900 dark:text-cream-100">
                Demande Enregistrée (Démo)
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                Simulation front-end confirmée pour la catégorie <strong>{requestType}</strong>. En
                production, un conseiller El Bahia Prestige prendrait contact avec vous dans la
                journée.
              </p>
              <button
                type="button"
                onClick={() => setFormSubmitted(false)}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-dark-900 dark:bg-dark-700 text-white font-semibold text-xs"
              >
                Envoyer un autre message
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
                  Objet de votre Demande
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Achat', 'Vente', 'Estimation', 'Autre'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRequestType(type)}
                      className={`min-h-[44px] py-2.5 px-3 rounded-xl font-semibold text-xs transition-colors ${
                        requestType === type
                          ? 'bg-gold-500 text-white'
                          : 'bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 hover:bg-cream-200 dark:hover:bg-dark-700'
                      }`}
                    >
                      {type === 'Achat' ? 'Acquérir un Bien' : type === 'Vente' ? 'Vendre un Bien' : type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Nom &amp; Prénom *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="ex. Reda Benali"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-tel" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Téléphone (Algérie / Int.) *
                  </label>
                  <input
                    id="contact-tel"
                    type="tel"
                    required
                    placeholder="06 61 00 00 00"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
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
                    placeholder="contact@exemple.com"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label htmlFor="contact-sector" className="block text-dark-900 dark:text-cream-100 font-semibold mb-1.5">
                    Quartier d&apos;Intérêt (Oran)
                  </label>
                  <select
                    id="contact-sector"
                    className="w-full min-h-[44px] p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-500"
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
                  Détails de votre Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Décrivez votre projet, vos critères d'espace, de budget ou de délai..."
                  className="w-full p-3.5 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/15 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-4 rounded-2xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Transmettre ma Demande Confidentielle</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Agency Details & Map */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-3xl bg-dark-900 text-cream-100 shadow-luxury space-y-6 border border-cream-100/12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-white">Siège d&apos;Oran</h2>
                <p className="text-xs text-gold-400 font-medium">El Bahia Prestige Immobilier</p>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>Boulevard Millénium, Résidence El Bahia (RDC), Oran 31000, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>+213 (0) 41 55 90 90 / +213 (0) 661 10 20 30</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="break-all">contact@elbahia-prestige.dz</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>Du Samedi au Jeudi : 09h00 – 18h30 (Fermé le Vendredi)</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-dark-700 grid grid-cols-2 gap-3">
              <a
                href="tel:+21341559090"
                className="min-h-[44px] py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-xs text-center transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> Appel Direct
              </a>
              <a
                href="https://wa.me/213661102030"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs text-center transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="relative h-64 w-full rounded-3xl overflow-hidden bg-dark-900 border border-cream-100/15 shadow-luxury flex items-center justify-center">
            <svg viewBox="0 0 600 260" className="absolute inset-0 w-full h-full opacity-35" aria-hidden="true">
              <path d="M0 100 Q190 60 360 120 T600 80" stroke="#E86F52" strokeWidth="1.5" fill="none" />
              <path d="M0 180 Q240 150 400 195 T600 165" stroke="#98ABA5" strokeWidth="1" fill="none" />
              <path d="M130 0 L150 260 M310 0 L285 260 M465 0 L490 260" stroke="#31534D" strokeWidth="1" />
            </svg>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-gold-500 text-white flex items-center justify-center shadow-gold">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="mt-2.5 px-4 py-1.5 rounded-full bg-dark-950 text-cream-100 text-xs font-bold border border-gold-400/40">
                Agence Millénium, Oran
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
