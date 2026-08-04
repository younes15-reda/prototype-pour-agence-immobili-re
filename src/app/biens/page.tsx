'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PROPERTIES_DATA, Property } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { SlidersHorizontal, RefreshCw, Search, Building2, MapPin, DollarSign, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function PropertyCatalogueContent() {
  const searchParams = useSearchParams();
  
  const [selectedType, setSelectedType] = useState<string>(searchParams.get('type') || 'Tous');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>(searchParams.get('neighborhood') || 'Tous');
  const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get('maxPrice')) || 250000000);
  const [minRooms, setMinRooms] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Trigger brief shimmer loading on filter change
  const handleTypeChange = (type: string) => {
    setIsLoading(true);
    setSelectedType(type);
    setTimeout(() => setIsLoading(false), 300);
  };

  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((item) => {
      if (selectedType !== 'Tous' && item.type !== selectedType) return false;
      if (selectedNeighborhood !== 'Tous' && item.location.neighborhood !== selectedNeighborhood) return false;
      if (item.price > maxPrice) return false;
      if (minRooms > 0 && item.features.rooms < minRooms) return false;
      return true;
    });
  }, [selectedType, selectedNeighborhood, maxPrice, minRooms]);

  const resetFilters = () => {
    setSelectedType('Tous');
    setSelectedNeighborhood('Tous');
    setMaxPrice(250000000);
    setMinRooms(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="space-y-3 text-center sm:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
          Portfolio de Prestige
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white">
          Catalogue des Biens d'Exception
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Découvrez notre sélection exclusive de villas, penthouses et appartements haut de standing situés dans les secteurs les plus prisés d'Oran.
        </p>
      </div>

      {/* STICKY FILTERS BAR */}
      <div className="sticky top-20 z-30 p-4 sm:p-6 rounded-3xl bg-white/80 dark:bg-dark-850/80 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark space-y-6">
        
        {/* Row 1: Type Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2 shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-gold-500" /> Type :
          </span>
          {['Tous', 'Villa', 'Penthouse', 'Appartement', 'Local Commercial'].map((type) => (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 ${
                selectedType === type
                  ? 'bg-gold-500 text-white shadow-gold font-semibold scale-105'
                  : 'bg-slate-100 dark:bg-dark-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-dark-600'
              }`}
            >
              {type === 'Tous' ? 'Tous les Biens' : type}
            </button>
          ))}
        </div>

        {/* Row 2: Neighborhoods & Budget Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          
          {/* Quartier */}
          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gold-500" /> Quartier d'Oran
            </label>
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-dark-700 text-slate-900 dark:text-white border-0 font-medium focus:ring-2 focus:ring-gold-500"
            >
              <option value="Tous">Tous les quartiers</option>
              <option value="Canastel">Canastel</option>
              <option value="Akid Lotfi">Akid Lotfi</option>
              <option value="Point du Jour">Point du Jour</option>
              <option value="Les Dunes">Les Dunes / Ain El Turk</option>
              <option value="Millénium">Millénium</option>
              <option value="Courbet / Centre-Ville">Courbet / Centre-Ville</option>
            </select>
          </div>

          {/* Budget Range */}
          <div>
            <div className="flex justify-between items-center mb-1 font-semibold text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-gold-500" /> Budget Max
              </span>
              <span className="text-gold-500 font-bold">{(maxPrice / 1000000).toFixed(0)} Mio DA</span>
            </div>
            <input
              type="range"
              min={30000000}
              max={250000000}
              step={10000000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-dark-700 rounded-lg appearance-none cursor-pointer accent-gold-500 mt-2"
            />
          </div>

          {/* Rooms */}
          <div>
            <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
              Pièces Minimum
            </label>
            <div className="flex items-center gap-1.5">
              {[0, 4, 5, 6, 8].map((num) => (
                <button
                  key={num}
                  onClick={() => setMinRooms(num)}
                  className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                    minRooms === num
                      ? 'bg-gold-500 text-white font-bold'
                      : 'bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {num === 0 ? 'Toutes' : `${num}+`}
                </button>
              ))}
            </div>
          </div>

          {/* Reset */}
          <div className="flex items-end">
            <button
              onClick={resetFilters}
              className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-dark-700 hover:bg-slate-300 dark:hover:bg-dark-600 text-slate-800 dark:text-slate-200 font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Réinitialiser</span>
            </button>
          </div>

        </div>

      </div>

      {/* RESULTS GRID */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
            <span className="text-gold-500 font-bold">{filteredProperties.length}</span> bien(s) correspondant à vos critères
          </p>
        </div>

        {/* Shimmer skeleton loading state */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 rounded-3xl bg-slate-200 dark:bg-dark-800 animate-pulse" />
            ))}
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="py-20 text-center space-y-4 rounded-3xl bg-white/50 dark:bg-dark-800/50 border border-dashed border-slate-300 dark:border-slate-700">
            <Building2 className="w-12 h-12 text-gold-500 mx-auto opacity-50" />
            <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-white">Aucun bien ne correspond à cette recherche</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">Essayez de réinitialiser les filtres ou d'élargir la fourchette de prix.</p>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-xl bg-gold-500 text-white font-medium text-xs shadow-gold"
            >
              Voir tous les biens
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

    </div>
  );
}

export default function CataloguePage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Chargement du catalogue...</div>}>
      <PropertyCatalogueContent />
    </Suspense>
  );
}
