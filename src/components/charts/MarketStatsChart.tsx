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
import { Activity } from 'lucide-react';

export const MarketStatsChart: React.FC = () => {
  const [metric, setMetric] = useState<'ventes' | 'prixMoyen'>('ventes');

  return (
    <div className="p-5 sm:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-terracotta-500 dark:text-terracotta-400 font-semibold text-xs uppercase tracking-widest mb-1">
            <Activity className="w-4 h-4" />
            <span>Série Comparative (Données Démo)</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-dark-900 dark:text-cream-100">
            Courbe d&apos;Évolution Indicative Oran
          </h3>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMetric('ventes')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              metric === 'ventes'
                ? 'bg-terracotta-500 text-white'
                : 'text-slate-700 dark:text-slate-300 hover:text-dark-900 dark:hover:text-cream-100'
            }`}
          >
            Indice Activité
          </button>
          <button
            type="button"
            onClick={() => setMetric('prixMoyen')}
            className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              metric === 'prixMoyen'
                ? 'bg-terracotta-500 text-white'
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
                <stop offset="5%" stopColor="#E86F52" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#B8432B" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(152, 171, 165, 0.2)" />
            <XAxis dataKey="month" stroke="#98ABA5" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#98ABA5" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F1F1C',
                borderRadius: '10px',
                borderColor: 'rgba(232, 111, 82, 0.45)',
                color: '#F7F6F2',
                fontSize: '13px',
              }}
              formatter={(val: number | string) => [
                metric === 'ventes' ? `${val} dossiers` : `${val}0 000 DA/m²`,
                metric === 'ventes' ? 'Volume démo' : 'Prix indicatif',
              ]}
            />
            <Area
              type="monotone"
              dataKey={metric}
              stroke="#E86F52"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorTerracotta)"
              isAnimationActive={true}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-dark-900/10 dark:border-cream-100/12 flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-300 gap-2">
        <span>Jeu de données fictif destiné à la démonstration graphique</span>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          Prototype front-end — valeurs non contractuelles
        </span>
      </div>
    </div>
  );
};
