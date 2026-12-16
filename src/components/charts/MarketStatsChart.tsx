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
import { TrendingUp, Activity } from 'lucide-react';

export const MarketStatsChart: React.FC = () => {
  const [metric, setMetric] = useState<'ventes' | 'prixMoyen'>('ventes');

  return (
    <div className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 shadow-luxury dark:shadow-luxury-dark">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-gold-500 dark:text-gold-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Activity className="w-4 h-4" />
            <span>Indice Immobilier Oran 2024–2025</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark-900 dark:text-cream-100">
            Évolution Dynamique du Marché Oranais
          </h3>
        </div>

        {/* Tab Controls (>= 44px touch targets) */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMetric('ventes')}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
              metric === 'ventes'
                ? 'bg-gold-500 text-white'
                : 'text-slate-700 dark:text-slate-300 hover:text-dark-900 dark:hover:text-cream-100'
            }`}
          >
            Volume des Ventes
          </button>
          <button
            type="button"
            onClick={() => setMetric('prixMoyen')}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
              metric === 'prixMoyen'
                ? 'bg-gold-500 text-white'
                : 'text-slate-700 dark:text-slate-300 hover:text-dark-900 dark:hover:text-cream-100'
            }`}
          >
            Prix / m² (×10k DA)
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 sm:h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MARKET_EVOLUTION_DATA} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTerracotta" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E86F52" stopOpacity={0.42} />
                <stop offset="95%" stopColor="#B8432B" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(152, 171, 165, 0.2)" />
            <XAxis dataKey="month" stroke="#98ABA5" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#98ABA5" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F1F1C',
                borderRadius: '14px',
                borderColor: 'rgba(232, 111, 82, 0.45)',
                color: '#F7F6F2',
                fontSize: '13px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.45)',
              }}
              formatter={(val: number | string) => [
                metric === 'ventes' ? `${val} biens` : `${val}0 000 DA/m²`,
                metric === 'ventes' ? 'Transactions' : 'Prix Moyen',
              ]}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke="#E86F52"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorTerracotta)"
              isAnimationActive={true}
              animationDuration={1100}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-4 border-t border-dark-900/10 dark:border-cream-100/12 flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-300 gap-2">
        <span className="flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>+14,2 % de croissance annuelle sur les quartiers prisés d&apos;Oran</span>
        </span>
        <span className="text-[11px] italic text-slate-500 dark:text-slate-400">
          Observatoire de l&apos;Immobilier El Bahia • Données de démonstration
        </span>
      </div>
    </div>
  );
};
