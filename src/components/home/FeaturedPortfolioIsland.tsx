'use client';

import React, { useState } from 'react';
import { PROPERTIES_DATA } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';

export const FeaturedPortfolioIsland: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Tous' | 'Villa' | 'Penthouse'>('Tous');

  const filteredProperties = PROPERTIES_DATA.filter((item) => {
    if (activeTab === 'Tous') return true;
    return item.type === activeTab;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-terracotta-500 dark:text-terracotta-400 block mb-1.5">
            Sélection Oran
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
            Biens de Démonstration
          </h2>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 self-start md:self-auto">
          {(['Tous', 'Villa', 'Penthouse'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === tab
                  ? 'bg-terracotta-500 text-white'
                  : 'text-dark-900 dark:text-cream-100 hover:text-terracotta-500 dark:hover:text-terracotta-400'
              }`}
            >
              {tab === 'Tous' ? 'Tous les Biens' : `${tab}s`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProperties.slice(0, 3).map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
};
