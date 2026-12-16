'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PROPERTIES_DATA } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { RefreshCw, Building2, MapPin, DollarSign, Filter } from 'lucide-react';

function PropertyCatalogueContent() {
  const searchParams = useSearchParams();

  const [selectedType, setSelectedType] = useState<string>(searchParams.get('type') || 'Tous');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>(
    searchParams.get('neighborhood') || 'Tous'
  );
  const [maxPrice, setMaxPrice] = useState<number>(
    Number(searchParams.get('maxPrice')) || 250000000
  );
  const [minRooms, setMinRooms] = useState<number>(0);

  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((item) => {
      if (selectedType !== 'Tous' && item.type !== selectedType) return false;
      if (
        selectedNeighborhood !== 'Tous' &&
        !item.location.neighborhood.toLowerCase().includes(selectedNeighborhood.toLowerCase())
      ) {
        return false;
      }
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
      <div className="space-y-3 text-left">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-500 dark:text-terracotta-400">
          Sélection Oranaise (Démo)
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-dark-900 dark:text-cream-100">
          Catalogue Architectural
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
          Parcourez les six fiches résidentielles et tertiaires du prototype selon la typologie,
          le quartier et la fourchette budgétaire.
        </p>
      </div>

      {/* FILTERS BAR */}
      <div className="lg:sticky lg:top-20 z-30 p-4 sm:p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 space-y-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mr-1 shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" /> Type :
          </span>
          {['Tous', 'Villa', 'Penthouse', 'Appartement', 'Local Commercial'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedType === type
                  ? 'bg-terracotta-500 text-white'
                  : 'bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 hover:bg-cream-200 dark:hover:bg-dark-700'
              }`}
            >
              {type === 'Tous' ? 'Tous les Biens' : type}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-dark-900/10 dark:border-cream-100/12 text-xs">
          <div>
            <label
              htmlFor="cat-neighborhood"
              className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5 flex items-center gap-1"
            >
              <MapPin className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" /> Quartier
            </label>
            <select
              id="cat-neighborhood"
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="w-full min-h-[44px] p-2.5 rounded-xl bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-cream-100 border border-dark-900/10 dark:border-cream-100/15 font-medium focus:ring-2 focus:ring-terracotta-500"
            >
              <option value="Tous">Tous les quartiers</option>
              <option value="Canastel">Canastel</option>
              <option value="Akid Lotfi">Akid Lotfi</option>
              <option value="Point du Jour">Point du Jour</option>
              <option value="Les Dunes">Les Dunes / Ain El Turk</option>
              <option value="Millénium">Millénium</option>
              <option value="Courbet">Courbet / Centre-Ville</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="cat-budget" className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" /> Budget Max
              </label>
              <span className="text-terracotta-500 dark:text-terracotta-400 font-bold tabular-nums">
                {(maxPrice / 1000000).toFixed(0)} Mio DA
              </span>
            </div>
            <input
              id="cat-budget"
              type="range"
              min={30000000}
              max={250000000}
              step={10000000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-3 bg-cream-200 dark:bg-dark-900 rounded-lg appearance-none cursor-pointer accent-terracotta-500 mt-3"
            />
          </div>

          <div>
            <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
              Pièces Minimum
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 4, 5, 6, 8].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setMinRooms(num)}
                  className={`min-h-[44px] flex-1 py-2 rounded-xl font-semibold transition-colors ${
                    minRooms === num
                      ? 'bg-terracotta-500 text-white'
                      : 'bg-cream-100 dark:bg-dark-900 text-dark-900 dark:text-slate-300'
                  }`}
                >
                  {num === 0 ? 'Tout' : `${num}+`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={resetFilters}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-cream-200 dark:bg-dark-700 hover:bg-cream-300 dark:hover:bg-dark-600 text-dark-900 dark:text-cream-100 font-semibold flex items-center justify-center gap-2 transition-colors"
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
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            <span className="text-terracotta-500 dark:text-terracotta-400 font-bold">{filteredProperties.length}</span>{' '}
            bien(s) correspondant à vos critères
          </p>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="py-16 text-center space-y-4 rounded-2xl bg-white dark:bg-dark-800 border border-dashed border-dark-900/20 dark:border-cream-100/20">
            <Building2 className="w-12 h-12 text-terracotta-500 dark:text-terracotta-400 mx-auto" />
            <h2 className="font-display text-xl font-bold text-dark-900 dark:text-cream-100">
              Aucun bien ne correspond à cette recherche
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
              Modifiez les critères de surface, quartier ou budget ci-dessus.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-terracotta-500 text-white font-semibold text-xs"
            >
              Afficher tout le catalogue
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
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
