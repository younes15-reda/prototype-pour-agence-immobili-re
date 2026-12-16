'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Property } from '@/data/properties';
import { MortgageCalculator } from '@/components/ui/MortgageCalculator';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import {
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Calendar,
  CheckCircle2,
  Phone,
  Send,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';

interface PropertyDetailClientProps {
  property: Property;
}

export const PropertyDetailClient: React.FC<PropertyDetailClientProps> = ({ property }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % property.gallery.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + property.gallery.length) % property.gallery.length);
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Breadcrumb & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Link
          href="/biens"
          className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Retour au Catalogue des Biens</span>
        </Link>
      </div>

      {/* HERO GALLERY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="relative h-[340px] sm:h-[480px] lg:h-[560px] w-full rounded-2xl overflow-hidden border border-dark-900/12 dark:border-cream-100/12 bg-dark-900 group">
          <Image
            src={property.gallery[activeImageIndex] || property.mainImage}
            alt={`${property.title} — photo ${activeImageIndex + 1}`}
            fill
            priority
            className="object-cover"
          />

          {/* Navigation Arrows */}
          <div className="absolute top-4 right-4 md:inset-x-4 md:top-1/2 md:-translate-y-1/2 flex items-center justify-end md:justify-between gap-2 z-20 pointer-events-none">
            <button
              type="button"
              onClick={handlePrevImage}
              className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-xl bg-dark-900/90 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-terracotta-500 hover:text-white transition-colors"
              aria-label="Image précédente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-xl bg-dark-900/90 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-terracotta-500 hover:text-white transition-colors"
              aria-label="Image suivante"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Strip */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-dark-950/90 border-t border-cream-100/12 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
            <div>
              <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-terracotta-500 text-white mb-2 inline-block">
                {property.status} • {property.type}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">{property.title}</h1>
              <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-terracotta-400 shrink-0" />
                {property.location.neighborhood}, {property.location.city} ({property.location.wilaya})
              </p>
            </div>

            <div className="sm:text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold block">
                Prix Indicatif
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold text-terracotta-400">
                {property.priceFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Thumbnails Row */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {property.gallery.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImageIndex(idx)}
              aria-label={`Afficher la vue ${idx + 1} de ${property.title}`}
              className={`relative h-20 w-32 rounded-xl overflow-hidden border-2 shrink-0 transition-opacity ${
                activeImageIndex === idx
                  ? 'border-terracotta-500 opacity-100'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <Image
                src={img}
                alt={`${property.title} — miniature ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          {/* Key Specs */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div className="space-y-1">
                <Maximize2 className="w-5 h-5 text-terracotta-500 dark:text-terracotta-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.features.surface} m²
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Surface</span>
              </div>
              <div className="space-y-1">
                <BedDouble className="w-5 h-5 text-terracotta-500 dark:text-terracotta-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.features.bedrooms} Chambres
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Couchages</span>
              </div>
              <div className="space-y-1">
                <Bath className="w-5 h-5 text-terracotta-500 dark:text-terracotta-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.features.bathrooms} SDB
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Salles de Bain</span>
              </div>
              <div className="space-y-1">
                <Calendar className="w-5 h-5 text-terracotta-500 dark:text-terracotta-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.yearBuilt}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Année</span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Description */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
              <h2 className="font-display text-2xl font-bold text-dark-900 dark:text-cream-100">
                Descriptif Technique
              </h2>

              <div
                className={`text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 ${
                  descriptionExpanded ? '' : 'line-clamp-3'
                }`}
              >
                <p>{property.description}</p>
              </div>

              <button
                type="button"
                onClick={() => setDescriptionExpanded(!descriptionExpanded)}
                className="min-h-[44px] text-xs font-bold text-terracotta-500 dark:text-terracotta-400 hover:underline flex items-center gap-1.5"
              >
                <span>{descriptionExpanded ? 'Réduire le descriptif' : 'Lire la suite'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${descriptionExpanded ? 'rotate-180' : ''}`} />
              </button>

              <div className="pt-6 border-t border-dark-900/10 dark:border-cream-100/12 space-y-3">
                <h3 className="font-semibold text-dark-900 dark:text-cream-100 text-xs uppercase tracking-wider">
                  Éléments Clés
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-300">
                  {property.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Mortgage Calculator */}
          <RevealOnScroll>
            <MortgageCalculator initialPrice={property.price} />
          </RevealOnScroll>

          {/* Localisation Map */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-4">
              <h2 className="font-display text-2xl font-bold text-dark-900 dark:text-cream-100">
                Situation Géographique ({property.location.neighborhood})
              </h2>

              <div className="relative h-60 w-full rounded-xl overflow-hidden bg-dark-900 border border-cream-100/12 flex items-center justify-center">
                <svg
                  viewBox="0 0 600 260"
                  className="absolute inset-0 w-full h-full opacity-35"
                  aria-hidden="true"
                >
                  <path d="M0 90 Q180 60 320 110 T600 85" stroke="#E86F52" strokeWidth="1.5" fill="none" />
                  <path d="M0 175 Q220 140 380 185 T600 155" stroke="#98ABA5" strokeWidth="1" fill="none" />
                  <path d="M120 0 L150 260 M290 0 L260 260 M450 0 L470 260" stroke="#31534D" strokeWidth="1" />
                </svg>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-11 h-11 rounded-xl bg-terracotta-500 text-white flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="mt-2.5 px-3.5 py-1.5 rounded-lg bg-dark-950 text-cream-100 text-xs font-semibold border border-terracotta-400/40">
                    {property.location.neighborhood}, {property.location.city}
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Right Column: Demo Contact Form */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 p-6 sm:p-7 rounded-2xl bg-dark-900 text-cream-100 space-y-5 border border-cream-100/12">
            <div>
              <span className="text-[11px] uppercase font-bold tracking-widest text-terracotta-400 block mb-1">
                Formulaire de Démonstration
              </span>
              <h2 className="font-display text-2xl font-bold text-white">Demander une Visite</h2>
              <p className="text-xs text-slate-300 mt-1">
                Secteur {property.location.neighborhood} — simulation locale sans envoi serveur.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 rounded-xl bg-emerald-950 border border-emerald-500/40 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="font-bold text-white text-sm">Simulation Validée</h3>
                <p className="text-xs text-emerald-200">
                  Interface de test front-end : aucune donnée n&apos;est transmise à un tiers.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                }}
                className="space-y-4 text-xs"
              >
                <div>
                  <label htmlFor="detail-name" className="block text-slate-200 font-semibold mb-1">
                    Nom complet (exemple)
                  </label>
                  <input
                    id="detail-name"
                    type="text"
                    required
                    placeholder="Nom Démo"
                    className="w-full min-h-[44px] p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-400"
                  />
                </div>

                <div>
                  <label htmlFor="detail-tel" className="block text-slate-200 font-semibold mb-1">
                    Téléphone fictif
                  </label>
                  <input
                    id="detail-tel"
                    type="tel"
                    required
                    placeholder="06 00 00 00 00"
                    className="w-full min-h-[44px] p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-400"
                  />
                </div>

                <div>
                  <label htmlFor="detail-email" className="block text-slate-200 font-semibold mb-1">
                    Email
                  </label>
                  <input
                    id="detail-email"
                    type="email"
                    required
                    placeholder="nom@exemple.invalid"
                    className="w-full min-h-[44px] p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-400"
                  />
                </div>

                <div>
                  <label htmlFor="detail-msg" className="block text-slate-200 font-semibold mb-1">
                    Message
                  </label>
                  <textarea
                    id="detail-msg"
                    rows={3}
                    defaultValue={`Demande de dossier technique pour "${property.title}" (${property.priceFormatted}).`}
                    className="w-full p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-terracotta-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Simuler l&apos;envoi</span>
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-dark-700 text-center space-y-1">
              <p className="text-[11px] text-slate-300">Ligne de démonstration :</p>
              <span className="inline-flex items-center justify-center min-h-[44px] gap-2 font-semibold text-terracotta-400">
                <Phone className="w-4 h-4" /> +213 (0) 00 00 00 00
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
