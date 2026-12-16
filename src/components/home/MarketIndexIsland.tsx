'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const MarketStatsChart = dynamic(
  () =>
    import('@/components/charts/MarketStatsChart').then((mod) => ({
      default: mod.MarketStatsChart,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="h-80 w-full rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/10 dark:border-cream-100/12 flex items-center justify-center text-sm text-slate-600 dark:text-slate-300">
        Chargement de la série statistique...
      </div>
    ),
  }
);

export const MarketIndexIsland: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [mountChart, setMountChart] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el || mountChart) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMountChart(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );
    io.observe(el);

    return () => io.disconnect();
  }, [mountChart]);

  return (
    <div ref={triggerRef}>
      {mountChart ? (
        <MarketStatsChart />
      ) : (
        <div className="h-80 w-full rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/10 dark:border-cream-100/12 flex items-center justify-center text-sm text-slate-600 dark:text-slate-300">
          Graphique d&apos;évolution indicative Oran...
        </div>
      )}
    </div>
  );
};
