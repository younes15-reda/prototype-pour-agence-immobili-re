'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Home, DollarSign, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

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
    <motion.form
      onSubmit={handleSearch}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="w-full max-w-5xl mx-auto p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/90 dark:bg-dark-850/90 backdrop-blur-xl border border-slate-200/90 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark focus-within:ring-2 focus-within:ring-gold-500/50 transition-all duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        
        {/* Type de bien */}
        <div className="relative group px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-dark-800 transition-colors">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 block mb-1 flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5 text-gold-500" />
            <span>Type de Bien</span>
          </label>
          <div className="relative">
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full bg-transparent text-slate-900 dark:text-white font-medium text-sm focus:outline-none appearance-none cursor-pointer pr-6"
            >
              <option value="" className="text-slate-900 dark:text-dark-900">Tous les biens</option>
              <option value="Villa" className="text-slate-900 dark:text-dark-900">Villa d'Exception</option>
              <option value="Penthouse" className="text-slate-900 dark:text-dark-900">Penthouse</option>
              <option value="Appartement" className="text-slate-900 dark:text-dark-900">Appartement Haut Standing</option>
              <option value="Local Commercial" className="text-slate-900 dark:text-dark-900">Local Commercial</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Localisation Oran */}
        <div className="relative group px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-dark-800 transition-colors md:border-l border-slate-200 dark:border-slate-700">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 block mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold-500" />
            <span>Quartier d'Oran</span>
          </label>
          <div className="relative">
            <select
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full bg-transparent text-slate-900 dark:text-white font-medium text-sm focus:outline-none appearance-none cursor-pointer pr-6"
            >
              <option value="" className="text-slate-900 dark:text-dark-900">Toutes les zones</option>
              <option value="Canastel" className="text-slate-900 dark:text-dark-900">Canastel</option>
              <option value="Akid Lotfi" className="text-slate-900 dark:text-dark-900">Akid Lotfi</option>
              <option value="Point du Jour" className="text-slate-900 dark:text-dark-900">Point du Jour</option>
              <option value="Les Dunes" className="text-slate-900 dark:text-dark-900">Les Dunes / Littoral</option>
              <option value="Millénium" className="text-slate-900 dark:text-dark-900">Millénium</option>
              <option value="Courbet" className="text-slate-900 dark:text-dark-900">Courbet / Centre-Ville</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Budget Maximum */}
        <div className="relative group px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-dark-800 transition-colors md:border-l border-slate-200 dark:border-slate-700">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 block mb-1 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-gold-500" />
            <span>Budget Max</span>
          </label>
          <div className="relative">
            <select
              value={budgetMax}
              onChange={(e) => setBudgetMax(e.target.value)}
              className="w-full bg-transparent text-slate-900 dark:text-white font-medium text-sm focus:outline-none appearance-none cursor-pointer pr-6"
            >
              <option value="" className="text-slate-900 dark:text-dark-900">Sans limite</option>
              <option value="50000000" className="text-slate-900 dark:text-dark-900">Jusqu'à 50 Millions DA</option>
              <option value="100000000" className="text-slate-900 dark:text-dark-900">Jusqu'à 100 Millions DA</option>
              <option value="200000000" className="text-slate-900 dark:text-dark-900">Jusqu'à 200 Millions DA</option>
              <option value="300000000" className="text-slate-900 dark:text-dark-900">Plus de 200 Millions DA</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-0 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* CTA Button */}
        <div className="h-full flex items-center pt-2 md:pt-0">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full h-13 py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 via-gold-600 to-gold-700 hover:from-gold-600 hover:to-gold-800 text-white font-medium text-sm shadow-gold flex items-center justify-center gap-2 transition-all duration-300"
          >
            <Search className="w-4 h-4" />
            <span>Rechercher les Biens</span>
          </motion.button>
        </div>

      </div>
    </motion.form>
  );
};
