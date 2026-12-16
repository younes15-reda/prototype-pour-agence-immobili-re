'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/data/properties';
import { MapPin, Maximize2, BedDouble, Bath, ArrowUpRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine) and (hover: hover)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !cardRef.current
    ) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -4.5;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4.5;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition:
          'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.35s ease',
      }}
      className="group rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 overflow-hidden shadow-luxury dark:shadow-luxury-dark hover:border-gold-500 dark:hover:border-gold-400 flex flex-col h-full will-change-transform"
    >
      {/* Image Container */}
      <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-dark-900">
        <Image
          src={property.mobileImage || property.mainImage}
          alt={`${property.title} à ${property.location.neighborhood}, ${property.location.city}`}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 32vw"
          className="object-cover md:group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Subtle Dark Gradient Overlay for crisp caption legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-black/25" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-dark-900/95 text-gold-400 border border-gold-400/40 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gold-400" />
            {property.status}
          </span>
        </div>

        {/* Property Type Tag */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cream-100/95 dark:bg-dark-900/95 text-dark-900 dark:text-cream-100 border border-dark-900/12 dark:border-cream-100/15">
            {property.type}
          </span>
        </div>

        {/* Floating Price */}
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-200 font-medium mb-0.5">
              Prix Indicatif
            </p>
            <p className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight">
              {property.priceFormatted}
            </p>
          </div>

          <Link
            href={`/biens/${property.id}`}
            className="min-w-[44px] min-h-[44px] rounded-full bg-gold-500 hover:bg-gold-600 text-white flex items-center justify-center transition-transform duration-300 md:group-hover:scale-105"
            aria-label={`Découvrir ${property.title}`}
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-gold-500 dark:text-gold-400 font-semibold mb-2 uppercase tracking-wide">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>
              {property.location.neighborhood}, {property.location.city}
            </span>
          </div>

          <h3 className="font-serif text-xl font-bold text-dark-900 dark:text-cream-100 group-hover:text-gold-500 dark:group-hover:text-gold-400 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
            {property.subtitle}
          </p>
        </div>

        {/* Features Specs Grid */}
        <div className="pt-4 border-t border-dark-900/10 dark:border-cream-100/12 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-cream-100 dark:bg-dark-900/80">
            <Maximize2 className="w-3.5 h-3.5 text-gold-500 dark:text-gold-400 mb-1" />
            <span className="font-bold text-dark-900 dark:text-cream-100">
              {property.features.surface} m²
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">Surface</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-cream-100 dark:bg-dark-900/80">
            <BedDouble className="w-3.5 h-3.5 text-gold-500 dark:text-gold-400 mb-1" />
            <span className="font-bold text-dark-900 dark:text-cream-100">
              {property.features.bedrooms} CH
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">Chambres</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-cream-100 dark:bg-dark-900/80">
            <Bath className="w-3.5 h-3.5 text-gold-500 dark:text-gold-400 mb-1" />
            <span className="font-bold text-dark-900 dark:text-cream-100">
              {property.features.bathrooms} SDB
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">Bains</span>
          </div>
        </div>

        {/* View Details Button */}
        <Link
          href={`/biens/${property.id}`}
          className="min-h-[46px] w-full py-3 px-4 rounded-xl bg-cream-200 dark:bg-dark-700 hover:bg-gold-500 dark:hover:bg-gold-500 text-dark-900 dark:text-cream-100 hover:text-white font-semibold text-sm text-center transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <span>Consulter le Dossier</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
};
