'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/data/properties';
import { MapPin, Maximize2, BedDouble, Bath, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="group rounded-3xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-700/60 overflow-hidden shadow-luxury dark:shadow-luxury-dark hover:shadow-2xl hover:border-gold-500/40 transition-all duration-500 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-900">
        <Image
          src={property.mainImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        
        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-slate-900/80 backdrop-blur-md text-gold-400 border border-gold-500/30 flex items-center gap-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            {property.status}
          </span>
        </div>

        {/* Property Type Tag */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 rounded-lg text-xs font-medium bg-white/80 dark:bg-dark-900/80 backdrop-blur-md text-slate-800 dark:text-white">
            {property.type}
          </span>
        </div>

        {/* Floating Price */}
        <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-slate-300 font-medium mb-0.5">Prix Indicatif</p>
            <p className="font-serif text-2xl font-bold text-white tracking-tight drop-shadow-md">
              {property.priceFormatted}
            </p>
          </div>
          
          {/* Quick Hover CTA */}
          <Link
            href={`/biens/${property.id}`}
            className="w-10 h-10 rounded-full bg-gold-500 text-white flex items-center justify-center shadow-gold group-hover:scale-110 group-hover:bg-gold-400 transition-all duration-300"
            aria-label="Voir le bien"
          >
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div>
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-gold-600 dark:text-gold-400 font-semibold mb-2 uppercase tracking-wide">
            <MapPin className="w-3.5 h-3.5" />
            <span>{property.location.neighborhood}, {property.location.city}</span>
          </div>

          {/* Title & Subtitle */}
          <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white group-hover:text-gold-500 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {property.subtitle}
          </p>
        </div>

        {/* Features Specs Grid */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 grid grid-cols-3 gap-2 text-center text-xs text-slate-600 dark:text-slate-300">
          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-dark-900/60">
            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-0.5">
              <Maximize2 className="w-3.5 h-3.5 text-gold-500" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">{property.features.surface} m²</span>
            <span className="text-[10px] text-slate-400">Surface</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-dark-900/60">
            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-0.5">
              <BedDouble className="w-3.5 h-3.5 text-gold-500" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">{property.features.bedrooms} CH</span>
            <span className="text-[10px] text-slate-400">Chambres</span>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 dark:bg-dark-900/60">
            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 mb-0.5">
              <Bath className="w-3.5 h-3.5 text-gold-500" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">{property.features.bathrooms} SDB</span>
            <span className="text-[10px] text-slate-400">Salles de bain</span>
          </div>
        </div>

        {/* View Details Button */}
        <Link
          href={`/biens/${property.id}`}
          className="w-full py-3 rounded-xl bg-slate-100 dark:bg-dark-700/80 hover:bg-gold-500 dark:hover:bg-gold-500 text-slate-800 dark:text-slate-200 hover:text-white font-medium text-xs text-center transition-all duration-300 flex items-center justify-center gap-2 group/btn"
        >
          <span>Consulter le Dossier Complet</span>
          <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
