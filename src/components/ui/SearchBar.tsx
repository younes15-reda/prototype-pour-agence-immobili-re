'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Home, DollarSign, ChevronDown } from 'lucide-react';

export const SearchBar: React.FC = () => {
  const router = useRouter();
  const [propertyType, setPropertyType] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [budgetMax, setBudgetMax] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (propertyType) params.append('type', propertyType);
    if (neighborhood) params.append('neighborhood', neighborhood);
    if (budgetMax) params.append('maxPrice', budgetMax);

    router.push(`/biens?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      aria-label="Recherche de biens immobiliers à Oran"
      className="w-full max-w-5xl mx-auto p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 shadow-luxury dark:shadow-luxury-dark focus-within:ring-2 focus-within:ring-gold-500/60 transition-all duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4 items-center">
        {/* Type de bien */}
        <div className="relative px-3 py-1.5 rounded-xl hover:bg-cream-100 dark:hover:bg-dark-900/50 transition-colors">
          <label
            htmlFor="search-type"
            className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 block mb-1 flex items-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5 text-gold-500 dark:text-gold-400" />
            <span>Type de Bien</span>
          </label>
          <div className="relative">
            <select
              id="search-type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full min-h-[44px] bg-transparent text-dark-900 dark:text-cream-100 font-medium text-sm focus:outline-none appearance-none cursor-pointer pr-6"
            >
              <option value="" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Tous les biens
              </option>
              <option value="Villa" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Villa d&apos;Exception
              </option>
              <option value="Penthouse" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Penthouse
              </option>
              <option value="Appartement" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Appartement Haut Standing
              </option>
              <option value="Local Commercial" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Local Commercial
              </option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Localisation Oran */}
        <div className="relative px-3 py-1.5 rounded-xl hover:bg-cream-100 dark:hover:bg-dark-900/50 transition-colors md:border-l border-dark-900/10 dark:border-cream-100/12">
          <label
            htmlFor="search-neighborhood"
            className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 block mb-1 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-gold-500 dark:text-gold-400" />
            <span>Quartier d&apos;Oran</span>
          </label>
          <div className="relative">
            <select
              id="search-neighborhood"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full min-h-[44px] bg-transparent text-dark-900 dark:text-cream-100 font-medium text-sm focus:outline-none appearance-none cursor-pointer pr-6"
            >
              <option value="" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Toutes les zones
              </option>
              <option value="Canastel" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Canastel
              </option>
              <option value="Akid Lotfi" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Akid Lotfi
              </option>
              <option value="Point du Jour" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Point du Jour
              </option>
              <option value="Les Dunes" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Les Dunes / Littoral
              </option>
              <option value="Millénium" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Millénium
              </option>
              <option value="Courbet / Centre-Ville" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Courbet / Centre-Ville
              </option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Budget Maximum */}
        <div className="relative px-3 py-1.5 rounded-xl hover:bg-cream-100 dark:hover:bg-dark-900/50 transition-colors md:border-l border-dark-900/10 dark:border-cream-100/12">
          <label
            htmlFor="search-budget"
            className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 block mb-1 flex items-center gap-1.5"
          >
            <DollarSign className="w-3.5 h-3.5 text-gold-500 dark:text-gold-400" />
            <span>Budget Max</span>
          </label>
          <div className="relative">
            <select
              id="search-budget"
              value={budgetMax}
              onChange={(e) => setBudgetMax(e.target.value)}
              className="w-full min-h-[44px] bg-transparent text-dark-900 dark:text-cream-100 font-medium text-sm focus:outline-none appearance-none cursor-pointer pr-6"
            >
              <option value="" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Sans limite
              </option>
              <option value="50000000" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Jusqu&apos;à 50 Millions DA
              </option>
              <option value="100000000" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Jusqu&apos;à 100 Millions DA
              </option>
              <option value="200000000" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Jusqu&apos;à 200 Millions DA
              </option>
              <option value="300000000" className="text-dark-900 bg-white dark:text-cream-100 dark:bg-dark-800">
                Plus de 200 Millions DA
              </option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* CTA Button */}
        <div className="h-full flex items-center pt-1 md:pt-0">
          <button
            type="submit"
            className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Rechercher</span>
          </button>
        </div>
      </div>
    </form>
  );
};
