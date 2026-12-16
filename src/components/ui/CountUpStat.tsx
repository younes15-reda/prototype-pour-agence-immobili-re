'use client';

import React, { useRef, useState, useEffect } from 'react';
import CountUp from 'react-countup';
import { Award, Building2, TrendingUp, MapPin, ShieldCheck, Users, Maximize2, Layers } from 'lucide-react';

interface CountUpStatProps {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  iconName: string;
  description?: string;
}

const iconMap: Record<string, React.ElementType> = {
  Award,
  Building2,
  TrendingUp,
  MapPin,
  ShieldCheck,
  Users,
  Maximize2,
  Layers,
};

export const CountUpStat: React.FC<CountUpStatProps> = ({
  label,
  value,
  suffix = '',
  prefix = '',
  iconName,
  description,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const IconComponent = iconMap[iconName] || Building2;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-terracotta-500/12 dark:bg-terracotta-400/15 text-terracotta-500 dark:text-terracotta-400 flex items-center justify-center">
          <IconComponent className="w-5 h-5" />
        </div>
      </div>

      <div className="font-display text-3xl font-bold text-dark-900 dark:text-cream-100 tracking-tight mb-1.5 flex items-baseline gap-1 tabular-nums">
        {prefix}
        {isInView ? (
          <CountUp start={0} end={value} duration={1.4} separator=" " useEasing />
        ) : (
          <span>{value}</span>
        )}
        <span className="text-terracotta-500 dark:text-terracotta-400 text-2xl">{suffix}</span>
      </div>

      <p className="text-sm font-semibold text-dark-900 dark:text-cream-100">{label}</p>

      {description && (
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{description}</p>
      )}
    </div>
  );
};
