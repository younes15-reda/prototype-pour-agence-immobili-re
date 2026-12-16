'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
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
  Expand,
  X,
} from 'lucide-react';

interface PropertyDetailClientProps {
  property: Property;
}

export const PropertyDetailClient: React.FC<PropertyDetailClientProps> = ({ property }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);

  const gallery = property.gallery.length > 0 ? property.gallery : [property.mainImage];
  const activeImageSrc = gallery[activeImageIndex] || property.mainImage;

  const handleNextImage = useCallback(() => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  }, [gallery.length]);

  const handlePrevImage = useCallback(() => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        handleNextImage();
      } else if (e.key === 'ArrowLeft') {
        handlePrevImage();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, handleNextImage, handlePrevImage]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent, insideLightbox = false) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (
      insideLightbox &&
      typeof window !== 'undefined' &&
      window.visualViewport &&
      window.visualViewport.scale > 1.02
    ) {
      return;
    }

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      if (dx < 0) {
        handleNextImage();
      } else {
        handlePrevImage();
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    didSwipeRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch' || !pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      if (dx < 0) {
        handleNextImage();
      } else {
        handlePrevImage();
      }
    }
  };

  const handleOpenLightboxFromPhoto = () => {
    if (didSwipeRef.current) {
      didSwipeRef.current = false;
      return;
    }
    setIsLightboxOpen(true);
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
        <div className="relative rounded-2xl overflow-hidden border border-dark-900/12 dark:border-cream-100/12 bg-cream-100 dark:bg-dark-950">
          {/* Unobstructed Interactive Photo Viewport */}
          <div
            className="relative w-full aspect-[4/3] sm:aspect-[3/2] md:aspect-auto md:h-[520px] lg:h-[580px] bg-dark-900 overflow-hidden select-none group"
            style={{ touchAction: 'pan-y' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleTouchEnd(e, false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {activeImageIndex === 0 && property.mobileImage ? (
              <picture className="block w-full h-full pointer-events-none">
                <source media="(max-width: 767px)" srcSet={property.mobileImage} type="image/webp" />
                <img
                  src={activeImageSrc}
                  alt={`${property.title} — photo ${activeImageIndex + 1}`}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  sizes="(max-width: 767px) 95vw, 1280px"
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            ) : (
              <img
                src={activeImageSrc}
                alt={`${property.title} — photo ${activeImageIndex + 1}`}
                fetchPriority="high"
                loading="eager"
                decoding="sync"
                sizes="(max-width: 767px) 95vw, 1280px"
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            )}

            {/* Tap Photo to Open Fullscreen Lightbox */}
            <button
              type="button"
              onClick={handleOpenLightboxFromPhoto}
              aria-label={`Agrandir ${property.title} (photo ${activeImageIndex + 1} sur ${gallery.length}) en plein écran`}
              className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta-500"
            />

            {/* Discrete Photo Counter */}
            <div className="absolute top-3 left-3 z-20 pointer-events-none">
              <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-dark-950/85 text-cream-100 border border-cream-100/15 text-xs font-display font-bold tabular-nums">
                {activeImageIndex + 1} / {gallery.length}
              </span>
            </div>

            {/* Fullscreen Expand Trigger */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLightboxOpen(true);
              }}
              aria-label="Ouvrir la galerie en plein écran"
              className="absolute top-3 right-3 z-30 min-w-[44px] min-h-[44px] rounded-xl bg-dark-950/85 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-terracotta-500 hover:text-white transition-colors"
            >
              <Expand className="w-4 h-4" />
            </button>

            {/* Navigation Arrows >= 44px */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 min-w-[44px] min-h-[44px] rounded-xl bg-dark-950/85 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-terracotta-500 hover:text-white transition-colors"
              aria-label="Image précédente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 min-w-[44px] min-h-[44px] rounded-xl bg-dark-950/85 text-cream-100 border border-cream-100/20 flex items-center justify-center hover:bg-terracotta-500 hover:text-white transition-colors"
              aria-label="Image suivante"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Info Block: Below Photo on Mobile (< md), Lightened Bottom Strip on Desktop (md+) */}
          <div className="p-4 sm:p-5 bg-cream-100 dark:bg-dark-950 border-t border-dark-900/10 dark:border-cream-100/12 md:border-t-0 md:p-6 md:pt-12 md:absolute md:inset-x-0 md:bottom-0 md:z-20 md:bg-transparent dark:md:bg-transparent md:bg-gradient-to-t md:from-dark-950/85 md:via-dark-950/35 md:to-transparent md:pointer-events-none flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-dark-900 dark:text-cream-100 md:text-white">
            <div>
              <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-terracotta-500 text-white mb-2 inline-block">
                {property.status} • {property.type}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                {property.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 md:text-slate-200 flex items-center gap-1.5 mt-1.5">
                <MapPin className="w-4 h-4 text-terracotta-600 dark:text-terracotta-400 md:text-terracotta-400 shrink-0" />
                {property.location.neighborhood}, {property.location.city} ({property.location.wilaya})
              </p>
            </div>

            <div className="sm:text-right pt-2 sm:pt-0 border-t border-dark-900/10 dark:border-cream-100/12 sm:border-t-0">
              <span className="text-[11px] uppercase tracking-wider text-slate-700 dark:text-slate-300 md:text-slate-200 font-semibold block">
                Prix Indicatif
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold text-terracotta-600 dark:text-terracotta-400 md:text-terracotta-400">
                {property.priceFormatted}
              </span>
            </div>
          </div>
        </div>

        {/* Thumbnails Row */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {gallery.map((img, idx) => (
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
              <img
                src={img}
                alt={`${property.title} — miniature ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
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

      {/* FULLSCREEN LIGHTBOX MODAL (Portaled above sticky header) */}
      {isLightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Galerie photo de ${property.title}`}
            className="fixed inset-0 z-[100] bg-dark-950 text-cream-100 flex flex-col"
          >
            {/* Top Bar */}
            <div className="shrink-0 px-4 sm:px-6 py-3 border-b border-cream-100/12 flex items-center justify-between gap-4 bg-dark-950">
              <div className="min-w-0">
                <p className="text-xs font-display font-bold text-terracotta-400 tabular-nums">
                  {activeImageIndex + 1} / {gallery.length}
                </p>
                <p className="text-sm font-semibold text-cream-100 truncate">{property.title}</p>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Fermer la galerie plein écran"
                className="min-w-[44px] min-h-[44px] rounded-xl bg-dark-800 hover:bg-terracotta-500 text-cream-100 hover:text-white border border-cream-100/20 flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pinch-Zoom & Swipe Image Stage */}
            <div
              className="relative flex-1 min-h-0 flex items-center justify-center p-2 sm:p-6 overflow-auto"
              style={{ touchAction: 'pinch-zoom pan-x pan-y' }}
              onTouchStart={handleTouchStart}
              onTouchEnd={(e) => handleTouchEnd(e, true)}
            >
              <img
                src={activeImageSrc}
                alt={`${property.title} — vue plein écran ${activeImageIndex + 1}`}
                className="max-h-full max-w-full object-contain select-none rounded-lg"
              />

              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Photo précédente en plein écran"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-xl bg-dark-900/90 hover:bg-terracotta-500 text-cream-100 hover:text-white border border-cream-100/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Photo suivante en plein écran"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-xl bg-dark-900/90 hover:bg-terracotta-500 text-cream-100 hover:text-white border border-cream-100/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Thumbnails Strip */}
            <div className="shrink-0 px-4 sm:px-6 py-3 border-t border-cream-100/12 bg-dark-950 flex items-center gap-2.5 overflow-x-auto scrollbar-none">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Sélectionner la photo ${idx + 1} en plein écran`}
                  className={`relative h-14 w-24 rounded-lg overflow-hidden border-2 shrink-0 transition-opacity ${
                    activeImageIndex === idx
                      ? 'border-terracotta-500 opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${property.title} — vignette ${idx + 1}`}
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
