'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Building2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [requestType, setRequestType] = useState<'Achat' | 'Vente' | 'Estimation' | 'Autre'>('Achat');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 pb-24">
      
      {/* Header Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
          Entrons en Contact
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
          Parlons de votre Projet Immobilier à Oran
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Que vous souhaitiez estimer votre bien, acquérir une villa à Canastel ou planifier un investissement, nos experts sont à votre disposition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Interactive Contact Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark space-y-6">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
            <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
              Formulaire de Demande Privée
            </h2>
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-500 bg-gold-50 dark:bg-gold-950/40 px-3 py-1 rounded-full border border-gold-500/20">
              Réponse sous 24h
            </span>
          </div>

          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/30 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">Message Transmis avec Succès</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                Merci d'avoir contacté El Bahia Prestige. Notre conseiller dédié étudiera votre demande relative à la catégorie <strong>{requestType}</strong> et vous contactera dans la journée.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-dark-700 text-white font-medium text-xs shadow-md"
              >
                Envoyer un autre message
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFormSubmitted(true);
              }}
              className="space-y-6 text-xs sm:text-sm"
            >
              {/* Type Selection Chips */}
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-2">
                  Objet de votre Demande
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Achat', 'Vente', 'Estimation', 'Autre'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRequestType(type)}
                      className={`py-2.5 px-3 rounded-xl font-medium text-xs transition-all ${
                        requestType === type
                          ? 'bg-gold-500 text-white font-bold shadow-gold'
                          : 'bg-slate-100 dark:bg-dark-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {type === 'Achat' ? 'Acquérir un Bien' : type === 'Vente' ? 'Vendre un Bien' : type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Nom & Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex. Reda Benali"
                    className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Téléphone (Algérie / Int.) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="06 61 00 00 00"
                    className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>

              {/* Email & Wilaya */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Adresse Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contact@exemple.com"
                    className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                    Quartier d'Intérêt (Oran)
                  </label>
                  <select className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-500">
                    <option value="Canastel">Canastel</option>
                    <option value="Akid Lotfi">Akid Lotfi</option>
                    <option value="Point du Jour">Point du Jour</option>
                    <option value="Les Dunes">Les Dunes / Ain El Turk</option>
                    <option value="Millénium">Millénium</option>
                    <option value="Autre">Autre secteur sur Oran</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">
                  Détails de votre Message
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Décrivez votre projet, vos critères d'espace, de budget ou de délai..."
                  className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-dark-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-gold-500 via-gold-600 to-gold-700 hover:from-gold-600 hover:to-gold-800 text-white font-bold text-sm shadow-gold flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Transmettre ma Demande Confidentielle</span>
              </button>
            </form>
          )}

        </div>

        {/* Right Column: Agency Details & Map */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-luxury space-y-6 border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-white">Siège d'Oran</h3>
                <p className="text-xs text-gold-400 font-medium">El Bahia Prestige Immobilier</p>
              </div>
            </div>

            <ul className="space-y-4 text-xs text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Boulevard Millénium, Résidence El Bahia (RDC), Oran 31000, Algérie</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>+213 (0) 41 55 90 90 / +213 (0) 661 10 20 30</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>contact@elbahia-prestige.dz</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Du Samedi au Jeudi : 09h00 – 18h30 (Fermé le Vendredi)</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-3">
              <a
                href="tel:+21341559090"
                className="py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-xs text-center transition-colors flex items-center justify-center gap-2 shadow-gold"
              >
                <Phone className="w-3.5 h-3.5" /> Appel Direct
              </a>
              <a
                href="https://wa.me/213661102030"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs text-center transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive Map Box */}
          <div className="relative h-64 w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-luxury flex items-center justify-center">
            <Image
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
              alt="Carte Oran Millénium"
              fill
              className="object-cover opacity-70 filter brightness-90"
            />
            <div className="absolute inset-0 bg-slate-950/30" />
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-gold-500 text-white flex items-center justify-center shadow-gold animate-bounce">
                <MapPin className="w-6 h-6" />
              </div>
              <span className="mt-2 px-3.5 py-1 rounded-full bg-slate-900/90 text-white text-xs font-bold border border-gold-500/40">
                Agence Millénium, Oran
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
