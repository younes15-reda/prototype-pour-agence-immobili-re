'use client';

import React from 'react';
import Link from 'next/link';
import { Property } from '@/data/properties';
import { MapPin, Maximize2, BedDouble, Bath, ArrowUpRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <article className="group rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 overflow-hidden hover:border-terracotta-500 dark:hover:border-terracotta-400 transition-colors flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-dark-900">
        <picture className="block w-full h-full">
          {property.mobileImage && (
            <source media="(max-width: 767px)" srcSet={property.mobileImage} type="image/webp" />
          )}
          <img
            src={property.mainImage}
            alt={`${property.title} — ${property.location.neighborhood}, ${property.location.city}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover md:group-hover:scale-103 transition-transform duration-500 ease-out"
          />
        </picture>

        {/* Clean Top Labels */}
        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider bg-dark-900/90 text-terracotta-400 border border-cream-100/15">
            {property.status}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 border border-dark-900/12 dark:border-cream-100/15">
            {property.type}
          </span>
        </div>

        {/* Clean Bottom Price Strip */}
        <div className="absolute inset-x-0 bottom-0 z-10 bg-dark-950/90 border-t border-cream-100/12 px-4 py-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-300 font-medium">
              Prix Indicatif
            </p>
            <p className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
              {property.priceFormatted}
            </p>
          </div>

          <Link
            href={`/biens/${property.id}`}
            className="min-w-[44px] min-h-[44px] rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white flex items-center justify-center transition-colors"
            aria-label={`Consulter ${property.title}`}
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-terracotta-500 dark:text-terracotta-400 font-semibold mb-1.5 uppercase tracking-wide">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>
              {property.location.neighborhood}, {property.location.city}
            </span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-bold text-dark-900 dark:text-cream-100 group-hover:text-terracotta-500 dark:group-hover:text-terracotta-400 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
            {property.subtitle}
          </p>
        </div>

        {/* Features Specs Grid */}
        <div className="pt-4 border-t border-dark-900/10 dark:border-cream-100/12 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-cream-100 dark:bg-dark-900">
            <Maximize2 className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400 mb-1" />
            <span className="font-bold text-dark-900 dark:text-cream-100">
              {property.features.surface} m²
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">Surface</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-cream-100 dark:bg-dark-900">
            <BedDouble className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400 mb-1" />
            <span className="font-bold text-dark-900 dark:text-cream-100">
              {property.features.bedrooms} CH
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">Chambres</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-cream-100 dark:bg-dark-900">
            <Bath className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400 mb-1" />
            <span className="font-bold text-dark-900 dark:text-cream-100">
              {property.features.bathrooms} SDB
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-400">Bains</span>
          </div>
        </div>

        {/* View Details Button */}
        <Link
          href={`/biens/${property.id}`}
          className="min-h-[46px] w-full py-2.5 px-4 rounded-xl bg-cream-200 dark:bg-dark-700 hover:bg-terracotta-500 dark:hover:bg-terracotta-500 text-dark-900 dark:text-cream-100 hover:text-white font-semibold text-sm text-center transition-colors flex items-center justify-center gap-2"
        >
          <span>Consulter le Dossier</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
};
