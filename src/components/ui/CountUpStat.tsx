'use client';

import React, { useRef, useState, useEffect } from 'react';
import CountUp from 'react-countup';
import { Award, Building2, TrendingUp, MapPin, ShieldCheck, Users } from 'lucide-react';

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
      { threshold: 0.1, rootMargin: '-40px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="p-6 sm:p-8 rounded-2xl bg-white/70 dark:bg-dark-800/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/50 shadow-luxury dark:shadow-luxury-dark transition-all duration-300 group hover:-translate-y-1.5"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-gold-500/10 dark:bg-gold-500/20 text-gold-600 dark:text-gold-400 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <span className="text-[10px] uppercase font-bold tracking-wider text-gold-600 dark:text-gold-400 bg-gold-100 dark:bg-gold-900/40 px-2.5 py-1 rounded-full">
          Certifié
        </span>
      </div>

      <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-2 flex items-baseline gap-1">
        {prefix}
        {isInView ? (
          <CountUp start={0} end={value} duration={2.5} separator=" " useEasing />
        ) : (
          <span>0</span>
        )}
        <span className="text-gold-500">{suffix}</span>
      </div>

      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
        {label}
      </p>
      
      {description && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {description}
        </p>
      )}
    </div>
  );
};
