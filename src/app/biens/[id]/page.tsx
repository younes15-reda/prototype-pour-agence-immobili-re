'use client';

import React, { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PROPERTIES_DATA } from '@/data/properties';
import { MortgageCalculator } from '@/components/ui/MortgageCalculator';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import {
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Calendar,
  Building,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params.id as string;
  const property = PROPERTIES_DATA.find((item) => item.id === propertyId);

  if (!property) {
    return (
      <div className="max-w-4xl mx-auto py-24 px-4 text-center space-y-6">
        <h1 className="font-serif text-3xl font-bold">Bien introuvable</h1>
        <p className="text-slate-500">Le bien recherché n'existe pas ou n'est plus disponible au catalogue.</p>
        <Link href="/biens" className="inline-block px-6 py-3 rounded-xl bg-gold-500 text-white font-medium">
          Retour au Catalogue
        </Link>
      </div>
    );
  }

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
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-gold-500 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Retour au Catalogue des Biens</span>
        </Link>
      </div>

      {/* HERO GALLERY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="relative h-[480px] sm:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl bg-slate-900 group">
          <Image
            src={property.gallery[activeImageIndex] || property.mainImage}
            alt={property.title}
            fill
            priority
            className="object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/30" />

          {/* Navigation Arrows */}
          <button
            onClick={handlePrevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 dark:bg-dark-900/80 backdrop-blur-md text-slate-900 dark:text-white flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
            aria-label="Image précédente"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 dark:bg-dark-900/80 backdrop-blur-md text-slate-900 dark:text-white flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
            aria-label="Image suivante"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Overlay Info */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-500 text-white mb-2 inline-block shadow-gold">
                {property.status} • {property.type}
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold">{property.title}</h1>
              <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-gold-400" />
                {property.location.neighborhood}, {property.location.city} ({property.location.wilaya})
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 font-semibold block">Prix de Vente</span>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-400 drop-shadow-md">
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
              onClick={() => setActiveImageIndex(idx)}
              className={`relative h-20 w-32 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                activeImageIndex === idx ? 'border-gold-500 scale-105 shadow-gold' : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <Image src={img} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT GRID (2 COLS) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Specs, Description, Map, Calculator */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Key Specs Grid with Stagger */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              <div className="space-y-1">
                <Maximize2 className="w-5 h-5 text-gold-500 mx-auto" />
                <span className="font-bold text-slate-900 dark:text-white block text-lg">{property.features.surface} m²</span>
                <span className="text-xs text-slate-400">Surface Utile</span>
              </div>
              <div className="space-y-1">
                <BedDouble className="w-5 h-5 text-gold-500 mx-auto" />
                <span className="font-bold text-slate-900 dark:text-white block text-lg">{property.features.bedrooms} Chambres</span>
                <span className="text-xs text-slate-400">Suites Prisées</span>
              </div>
              <div className="space-y-1">
                <Bath className="w-5 h-5 text-gold-500 mx-auto" />
                <span className="font-bold text-slate-900 dark:text-white block text-lg">{property.features.bathrooms} SDB</span>
                <span className="text-xs text-slate-400">Salles de Bain</span>
              </div>
              <div className="space-y-1">
                <Calendar className="w-5 h-5 text-gold-500 mx-auto" />
                <span className="font-bold text-slate-900 dark:text-white block text-lg">{property.yearBuilt}</span>
                <span className="text-xs text-slate-400">Année Construction</span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Description fold */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark space-y-4">
              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                Présentation Détaillée du Bien
              </h3>
              
              <div
                className={`text-slate-600 dark:text-slate-300 text-sm leading-relaxed space-y-4 overflow-hidden transition-all duration-500 ${
                  descriptionExpanded ? 'max-h-[1000px]' : 'max-h-36 relative'
                }`}
              >
                <p>{property.description}</p>
                {!descriptionExpanded && (
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-dark-800 to-transparent pointer-events-none" />
                )}
              </div>

              <button
                onClick={() => setDescriptionExpanded(!descriptionExpanded)}
                className="text-xs font-bold text-gold-500 hover:text-gold-600 flex items-center gap-1.5 pt-2"
              >
                <span>{descriptionExpanded ? 'Réduire la description' : 'Lire toute la description'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${descriptionExpanded ? 'rotate-180' : ''}`} />
              </button>

              {/* Highlights Bullet List */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-700 space-y-3">
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm uppercase tracking-wider">Points Forts d'Exception</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                  {property.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Interactive Mortgage Simulator Component */}
          <RevealOnScroll>
            <MortgageCalculator initialPrice={property.price} />
          </RevealOnScroll>

          {/* Location Map Placeholder */}
          <RevealOnScroll>
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark space-y-4">
              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                Localisation Prisée ({property.location.neighborhood})
              </h3>
              
              {/* Interactive map simulation box */}
              <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-slate-800 flex items-center justify-center">
                <Image
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
                  alt="Carte Oran"
                  fill
                  className="object-cover opacity-60 filter grayscale saturate-50"
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                
                {/* Animated Map Pin */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gold-500 text-white flex items-center justify-center shadow-gold animate-bounce">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="mt-2 px-3 py-1 rounded-full bg-slate-900/90 text-white text-xs font-bold shadow-lg border border-gold-500/40">
                    {property.location.neighborhood}, Oran
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

        </div>

        {/* Right Column: Sticky Contact Form */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-luxury space-y-6 border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400 block mb-1">
                Demande de Visite Privée
              </span>
              <h3 className="font-serif text-2xl font-bold text-white">Contactez nos Experts</h3>
              <p className="text-xs text-slate-400 mt-1">
                Agent dédié pour ce bien à Canastel / Oran.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-white text-sm">Demande Envoyée !</h4>
                <p className="text-xs text-emerald-200">Notre conseiller senior vous rappellera dans les plus brefs délais.</p>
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
                  <label className="block text-slate-300 font-semibold mb-1">Nom & Prénom</label>
                  <input
                    type="text"
                    required
                    placeholder="ex. Dr. Karim Benali"
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Téléphone Mobile</label>
                  <input
                    type="tel"
                    required
                    placeholder="06 00 00 00 00"
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="votre@email.com"
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Votre Message</label>
                  <textarea
                    rows={3}
                    defaultValue={`Bonjour, je souhaite programmer une visite privée pour le bien "${property.title}" (${property.priceFormatted}).`}
                    className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-bold text-sm shadow-gold flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Solliciter une Visite Confidentielle</span>
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-800 text-center space-y-2">
              <p className="text-[11px] text-slate-400">Ou contact direct par téléphone :</p>
              <a
                href="tel:+21341559090"
                className="inline-flex items-center gap-2 font-bold text-gold-400 hover:text-gold-300 transition-colors"
              >
                <Phone className="w-4 h-4" /> +213 (0) 41 55 90 90
              </a>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
