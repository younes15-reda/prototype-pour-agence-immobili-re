'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { MARKET_EVOLUTION_DATA } from '@/data/properties';
import { TrendingUp, BarChart3, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export const MarketStatsChart: React.FC = () => {
  const [metric, setMetric] = useState<'ventes' | 'prixMoyen'>('ventes');

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-dark-800/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-700/50 shadow-luxury dark:shadow-luxury-dark">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-gold-500 font-semibold text-xs uppercase tracking-widest mb-1">
            <Activity className="w-4 h-4" />
            <span>Indice Immobilier Oran 2024-2025</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Évolution Dynamique du Marché Oranais
          </h3>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-dark-900 border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setMetric('ventes')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              metric === 'ventes'
                ? 'bg-gold-500 text-white shadow-gold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Volume des Ventes
          </button>
          <button
            onClick={() => setMetric('prixMoyen')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              metric === 'prixMoyen'
                ? 'bg-gold-500 text-white shadow-gold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Prix Moyen / m² (x10k DA)
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-72 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MARKET_EVOLUTION_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C5A059" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#C5A059" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(150, 150, 150, 0.15)" />
            <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 20, 28, 0.9)',
                borderRadius: '12px',
                borderColor: 'rgba(197, 160, 89, 0.3)',
                color: '#fff',
                fontSize: '13px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
              }}
              formatter={(val: any) => [
                metric === 'ventes' ? `${val} biens` : `${val}0 000 DA/m²`,
                metric === 'ventes' ? 'Transactions' : 'Prix Moyen',
              ]}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke="#C5A059"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorGold)"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
        <span className="flex items-center gap-1">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
          <span>+14.2% de croissance annuelle sur les quartiers hauts de gamme d'Oran</span>
        </span>
        <span className="text-[11px] italic">Source : Observatoire de l'Immobilier El Bahia 2024</span>
      </div>
    </div>
  );
};
