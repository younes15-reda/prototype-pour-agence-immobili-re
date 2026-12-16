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
          className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-gold-500 dark:hover:text-gold-400 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Retour au Catalogue des Biens</span>
        </Link>
      </div>

      {/* HERO GALLERY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="relative h-[360px] sm:h-[520px] lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-luxury dark:shadow-luxury-dark bg-dark-900 group">
          <Image
            src={property.gallery[activeImageIndex] || property.mainImage}
            alt={`${property.title} — photo ${activeImageIndex + 1}`}
            fill
            priority
            className="object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/85 via-transparent to-black/25" />

          {/* Navigation Arrows: Top-right dock on mobile so they never overlap title/status; centered edges on desktop */}
          <div className="absolute top-4 right-4 md:inset-x-4 md:top-1/2 md:-translate-y-1/2 flex items-center justify-end md:justify-between gap-2 z-20 pointer-events-none">
            <button
              type="button"
              onClick={handlePrevImage}
              className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-full bg-dark-900/90 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
              aria-label="Image précédente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="pointer-events-auto min-w-[44px] min-h-[44px] rounded-full bg-dark-900/90 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
              aria-label="Image suivante"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Overlay Info */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-white mb-2 inline-block">
                {property.status} • {property.type}
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold">{property.title}</h1>
              <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                {property.location.neighborhood}, {property.location.city} ({property.location.wilaya})
              </p>
            </div>

            <div className="sm:text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-200 font-semibold block">
                Prix de Vente
              </span>
              <span className="font-serif text-2xl sm:text-4xl font-bold text-gold-400">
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
              className={`relative h-20 w-32 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                activeImageIndex === idx
                  ? 'border-gold-500 scale-105'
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
        <div className="lg:col-span-8 space-y-10">
          {/* Key Specs */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 shadow-luxury dark:shadow-luxury-dark grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div className="space-y-1">
                <Maximize2 className="w-5 h-5 text-gold-500 dark:text-gold-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.features.surface} m²
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Surface Utile</span>
              </div>
              <div className="space-y-1">
                <BedDouble className="w-5 h-5 text-gold-500 dark:text-gold-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.features.bedrooms} Chambres
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Suites Prisées</span>
              </div>
              <div className="space-y-1">
                <Bath className="w-5 h-5 text-gold-500 dark:text-gold-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.features.bathrooms} SDB
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Salles de Bain</span>
              </div>
              <div className="space-y-1">
                <Calendar className="w-5 h-5 text-gold-500 dark:text-gold-400 mx-auto" />
                <span className="font-bold text-dark-900 dark:text-cream-100 block text-lg">
                  {property.yearBuilt}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Construction</span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Description */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 shadow-luxury dark:shadow-luxury-dark space-y-4">
              <h2 className="font-serif text-2xl font-bold text-dark-900 dark:text-cream-100">
                Présentation Détaillée du Bien
              </h2>

              <div
                className={`text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 overflow-hidden transition-all duration-500 ${
                  descriptionExpanded ? 'max-h-[1000px]' : 'max-h-36 relative'
                }`}
              >
                <p>{property.description}</p>
                {!descriptionExpanded && (
                  <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-white dark:from-dark-800 to-transparent pointer-events-none" />
                )}
              </div>

              <button
                type="button"
                onClick={() => setDescriptionExpanded(!descriptionExpanded)}
                className="min-h-[44px] text-xs font-bold text-gold-500 dark:text-gold-400 hover:underline flex items-center gap-1.5 pt-1"
              >
                <span>{descriptionExpanded ? 'Réduire la description' : 'Lire toute la description'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${descriptionExpanded ? 'rotate-180' : ''}`} />
              </button>

              <div className="pt-6 border-t border-dark-900/10 dark:border-cream-100/12 space-y-3">
                <h3 className="font-semibold text-dark-900 dark:text-cream-100 text-sm uppercase tracking-wider">
                  Points Forts Architecturaux
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 dark:text-slate-300">
                  {property.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 dark:text-gold-400 shrink-0" />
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
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 shadow-luxury dark:shadow-luxury-dark space-y-4">
              <h2 className="font-serif text-2xl font-bold text-dark-900 dark:text-cream-100">
                Localisation Prisée ({property.location.neighborhood})
              </h2>

              <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-dark-900 border border-cream-100/12 flex items-center justify-center">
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
                  <div className="w-12 h-12 rounded-full bg-gold-500 text-white flex items-center justify-center shadow-gold">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="mt-2.5 px-4 py-1.5 rounded-full bg-dark-950 text-cream-100 text-xs font-bold border border-gold-400/40">
                    {property.location.neighborhood}, {property.location.city}
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 p-6 sm:p-8 rounded-3xl bg-dark-900 text-cream-100 shadow-luxury space-y-6 border border-cream-100/12">
            <div>
              <span className="text-[11px] uppercase font-bold tracking-widest text-gold-400 block mb-1">
                Demande de Visite Privée
              </span>
              <h2 className="font-serif text-2xl font-bold text-white">Contactez nos Conseillers</h2>
              <p className="text-xs text-slate-300 mt-1">
                Conseiller dédié pour ce dossier à {property.location.neighborhood} / Oran.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="font-bold text-white text-sm">Demande Enregistrée</h3>
                <p className="text-xs text-emerald-200">
                  Simulation front-end : un conseiller vous contacterait dans les plus brefs délais.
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
                    Nom &amp; Prénom
                  </label>
                  <input
                    id="detail-name"
                    type="text"
                    required
                    placeholder="ex. Dr. Karim Benali"
                    className="w-full min-h-[44px] p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div>
                  <label htmlFor="detail-tel" className="block text-slate-200 font-semibold mb-1">
                    Téléphone Mobile
                  </label>
                  <input
                    id="detail-tel"
                    type="tel"
                    required
                    placeholder="06 00 00 00 00"
                    className="w-full min-h-[44px] p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-gold-400"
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
                    placeholder="votre@email.com"
                    className="w-full min-h-[44px] p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div>
                  <label htmlFor="detail-msg" className="block text-slate-200 font-semibold mb-1">
                    Votre Message
                  </label>
                  <textarea
                    id="detail-msg"
                    rows={3}
                    defaultValue={`Bonjour, je souhaite programmer une visite privée pour le bien "${property.title}" (${property.priceFormatted}).`}
                    className="w-full p-3 rounded-xl bg-dark-800 border border-cream-100/15 text-white placeholder-slate-400 focus:outline-none focus:border-gold-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Solliciter une Visite Privée</span>
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-dark-700 text-center space-y-2">
              <p className="text-[11px] text-slate-300">Ou contact direct par téléphone :</p>
              <a
                href="tel:+21341559090"
                className="inline-flex items-center justify-center min-h-[44px] gap-2 font-bold text-gold-400 hover:text-gold-300 transition-colors"
              >
                <Phone className="w-4 h-4" /> +213 (0) 41 55 90 90
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
