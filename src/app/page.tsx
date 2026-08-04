'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PROPERTIES_DATA, AGENCY_STATS, CLIENT_REVIEWS } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { SearchBar } from '@/components/ui/SearchBar';
import { CountUpStat } from '@/components/ui/CountUpStat';
import { MarketStatsChart } from '@/components/charts/MarketStatsChart';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { ArrowDown, Sparkles, Star, ChevronRight, Building, Award, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'Tous' | 'Villa' | 'Penthouse'>('Tous');

  const filteredProperties = PROPERTIES_DATA.filter((item) => {
    if (activeTab === 'Tous') return true;
    return item.type === activeTab;
  });

  const heroHeadlineWords = "L'Immobilier d'Exception à Oran".split(" ");

  return (
    <div className="space-y-24 pb-20 overflow-x-hidden">
      
      {/* SECTION 1: HERO ANIMÉ */}
      <section className="relative min-h-[90vh] flex flex-col justify-between pt-12 pb-16 overflow-hidden">
        
        {/* Background Image with Ken Burns Slow Zoom Effect */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=90"
            alt="Villa de luxe Oran Canastel"
            fill
            priority
            className="object-cover animate-float scale-105 opacity-40 dark:opacity-30 filter brightness-75"
          />
          {/* Subtle Dark Gradient Grids */}
          <div className="absolute inset-0 bg-gradient-to-t from-cream-100 via-cream-100/40 to-transparent dark:from-dark-900 dark:via-dark-900/50 dark:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream-100/80 via-transparent to-cream-100/80 dark:from-dark-900/90 dark:via-transparent dark:to-dark-900/90" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-grow flex flex-col justify-center">
          
          <div className="max-w-3xl space-y-6 text-center md:text-left mx-auto md:mx-0">
            
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-dark-800/80 backdrop-blur-md border border-gold-500/30 text-gold-600 dark:text-gold-400 text-xs font-semibold uppercase tracking-widest shadow-gold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Agence Immobilière Leader à Oran</span>
            </motion.div>

            {/* Headline with Stagger Animation */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              {heroHeadlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                  className={word === "d'Exception" ? "text-gradient-gold inline-block" : "inline-block mr-3"}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-base sm:text-xl text-slate-600 dark:text-slate-300 font-light leading-relaxed max-w-2xl"
            >
              Villas contemporaines à Canastel, Penthouses à Akid Lotfi & propriétés de prestige. Une expertise fondée sur les données réelles du marché oranais.
            </motion.p>
          </div>
        </div>

        {/* Floating Search Bar */}
        <div className="relative z-20 px-4 sm:px-6 lg:px-8 mt-8">
          <SearchBar />
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="relative z-10 flex flex-col items-center justify-center mt-8 text-slate-400 dark:text-slate-500"
        >
          <span className="text-[10px] uppercase tracking-widest mb-1 font-semibold">Découvrir l'Agence</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-gold-500" />
          </motion.div>
        </motion.div>

      </section>

      {/* SECTION 2: STATISTIQUES ANIMÉES & DECRYPTAGE DU MARCHÉ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <RevealOnScroll direction="up">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-500">
              Expertise & Chiffres Clés
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Une présence leader sur la Wilaya d'Oran
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Plus de 20 années d'expérience combinée dans l'immobilier d'habitation et d'investissement.
            </p>
          </div>
        </RevealOnScroll>

        {/* 4 Animated CountUp Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGENCY_STATS.map((stat, idx) => (
            <RevealOnScroll key={idx} delay={idx * 0.15}>
              <CountUpStat
                label={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                iconName={stat.icon}
              />
            </RevealOnScroll>
          ))}
        </div>

        {/* Market Evolution Recharts Component */}
        <RevealOnScroll delay={0.3}>
          <MarketStatsChart />
        </RevealOnScroll>

      </section>

      {/* SECTION 3: BIENS À LA UNE (PORTFOLIO FILTRABLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-gold-500 block mb-1">
              Sélection Prestige
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Nos Propriétés à la Une
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-200/60 dark:bg-dark-800 border border-slate-300/40 dark:border-slate-700">
            {(['Tous', 'Villa', 'Penthouse'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gold-500 text-white shadow-gold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab === 'Tous' ? 'Tous les Biens' : `${tab}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.slice(0, 3).map((property, index) => (
            <RevealOnScroll key={property.id} delay={index * 0.15}>
              <PropertyCard property={property} />
            </RevealOnScroll>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/biens"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 dark:bg-dark-800 hover:bg-gold-500 dark:hover:bg-gold-500 text-white font-medium text-sm transition-all duration-300 shadow-luxury hover:shadow-gold group"
          >
            <span>Explorer Tout le Catalogue (6 Biens)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </section>

      {/* SECTION 4: TEMOIGNAGES CLIENTS */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-400">
              La Confiance de nos Clients
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Ce que disent nos acquéreurs & vendeurs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CLIENT_REVIEWS.map((review, idx) => (
              <RevealOnScroll key={review.id} delay={idx * 0.2}>
                <div className="p-8 rounded-3xl bg-slate-800/80 backdrop-blur-md border border-slate-700/60 space-y-6 relative flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-gold-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold-400" />
                      ))}
                    </div>
                    <p className="text-slate-300 text-sm italic leading-relaxed">
                      "{review.comment}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-slate-700/60">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover border-2 border-gold-500"
                    />
                    <div>
                      <h4 className="font-semibold text-white text-sm">{review.name}</h4>
                      <p className="text-xs text-gold-400">{review.role}</p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: BANNIÈRE ESTIMATION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-700 text-white relative overflow-hidden shadow-gold flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                Vous souhaitez vendre un bien d'exception à Oran ?
              </h2>
              <p className="text-gold-100 text-sm leading-relaxed">
                Bénéficiez d'une estimation confidentielle basée sur les transactions récentes de votre quartier (Canastel, Akid, Point du Jour...).
              </p>
            </div>

            <Link
              href="/contact"
              className="px-8 py-4 rounded-2xl bg-white text-slate-900 hover:bg-slate-900 hover:text-white font-bold text-sm shadow-luxury transition-all duration-300 shrink-0 flex items-center gap-2"
            >
              <span>Demander une Estimation</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </section>

    </div>
  );
}
