'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { PROPERTIES_DATA, AGENCY_STATS, CLIENT_REVIEWS } from '@/data/properties';
import { MOCK_PRICE_BY_NEIGHBORHOOD } from '@/data/mock-admin';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { SearchBar } from '@/components/ui/SearchBar';
import { CountUpStat } from '@/components/ui/CountUpStat';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ApartmentExperienceSection } from '@/components/three/ApartmentExperienceSection';
import {
  ArrowDown,
  Star,
  ChevronRight,
  ArrowRight,
  Box,
  MapPin,
} from 'lucide-react';

// Deferred Three.js Hero Canvas — mounts right after first paint / idle so LCP stays ultra-fast
const HeroResidenceCanvas = dynamic(
  () =>
    import('@/components/three/HeroResidenceCanvas').then((mod) => ({
      default: mod.HeroResidenceCanvas,
    })),
  { ssr: false }
);

// Deferred Recharts bundle so initial mobile bundle stays light
const MarketStatsChart = dynamic(
  () =>
    import('@/components/charts/MarketStatsChart').then((mod) => ({
      default: mod.MarketStatsChart,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="h-80 w-full rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/10 dark:border-cream-100/12 flex items-center justify-center text-sm text-slate-500">
        Chargement de l&apos;indice immobilier...
      </div>
    ),
  }
);

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'Tous' | 'Villa' | 'Penthouse'>('Tous');
  const [mountHero3D, setMountHero3D] = useState(false);
  const [hero3DReady, setHero3DReady] = useState(false);
  const [mountChart, setMountChart] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const chartTriggerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsDarkTheme(document.documentElement.classList.contains('dark'));

    const observer = new MutationObserver(() => {
      setIsDarkTheme(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // Defer Recharts until near viewport
    const chartEl = chartTriggerRef.current;
    let chartIo: IntersectionObserver | undefined;
    if (chartEl) {
      chartIo = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setMountChart(true);
            chartIo?.disconnect();
          }
        },
        { rootMargin: '200px 0px', threshold: 0.01 }
      );
      chartIo.observe(chartEl);
    }

    // Load Hero 3D cleanly on first user interaction (scroll/pointer/touch) so initial load stays ultra-fast on mid-range phones
    const enableHero3D = () => {
      setMountHero3D(true);
      window.removeEventListener('scroll', enableHero3D);
      window.removeEventListener('pointerdown', enableHero3D);
      window.removeEventListener('mousemove', enableHero3D);
      window.removeEventListener('touchstart', enableHero3D);
    };

    window.addEventListener('scroll', enableHero3D, { passive: true, once: true });
    window.addEventListener('pointerdown', enableHero3D, { passive: true, once: true });
    window.addEventListener('mousemove', enableHero3D, { passive: true, once: true });
    window.addEventListener('touchstart', enableHero3D, { passive: true, once: true });

    // Subtle idle activation fallback on desktop only after main thread settles
    const isDesktop = window.innerWidth >= 1024 && window.matchMedia('(pointer: fine)').matches;
    const timerId = isDesktop ? globalThis.setTimeout(enableHero3D, 2500) : undefined;

    return () => {
      observer.disconnect();
      chartIo?.disconnect();
      window.removeEventListener('scroll', enableHero3D);
      window.removeEventListener('pointerdown', enableHero3D);
      window.removeEventListener('mousemove', enableHero3D);
      window.removeEventListener('touchstart', enableHero3D);
      if (timerId) globalThis.clearTimeout(timerId);
    };
  }, []);

  const filteredProperties = PROPERTIES_DATA.filter((item) => {
    if (activeTab === 'Tous') return true;
    return item.type === activeTab;
  });

  return (
    <div className="space-y-20 sm:space-y-28 pb-20 overflow-x-clip">
      {/* SECTION 1: EDITORIAL HERO + SCROLL-DRIVEN 3D ARCHITECTURAL STAGE */}
      <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between pt-6 sm:pt-10 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Editorial Copy Column (Reserved height on mobile prevents font-swap CLS) */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left min-h-[340px] sm:min-h-0 flex flex-col justify-center">
              <div className="self-start inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg border border-gold-500/35 dark:border-gold-400/35 text-gold-500 dark:text-gold-400 text-xs font-bold uppercase tracking-[0.2em]">
                <span>Oran</span>
                <span aria-hidden="true">•</span>
                <span>Canastel &amp; Akid Lotfi</span>
              </div>

              <h1 className="font-serif text-[2.2rem] sm:text-5xl lg:text-6xl xl:text-[4.1rem] font-bold tracking-tight text-dark-900 dark:text-cream-100 leading-[1.06] min-h-[7.2rem] sm:min-h-0">
                Architecture &amp; Habitat d&apos;Exception à{' '}
                <span className="font-wonk text-gold-500 dark:text-gold-400">Oran</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
                Villas côtières sur les falaises de Canastel, penthouses face à la baie et
                exploration 3D pièce par pièce avant même votre visite sur place.
              </p>

              {/* Primary CTA Strip (all >= 48px touch targets) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <MagneticButton
                  href="#visite-3d"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors shadow-gold"
                >
                  <Box className="w-4 h-4" />
                  <span>Explorer la Maquette 3D</span>
                </MagneticButton>

                <Link
                  href="/biens"
                  className="min-h-[48px] px-6 py-3.5 rounded-xl bg-white dark:bg-dark-800 border border-dark-900/15 dark:border-cream-100/20 hover:border-gold-500 text-dark-900 dark:text-cream-100 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Voir le Catalogue (6)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Architectural Stage: Instant Hero WebP + Scroll-Choreographed Three.js Layer */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[260px] sm:h-[360px] lg:h-[480px] w-full rounded-3xl overflow-hidden border border-dark-900/12 dark:border-cream-100/15 bg-dark-900 shadow-luxury dark:shadow-luxury-dark">
                {/* Immediate Responsive LCP Image (60 KB mobile / 231 KB desktop) */}
                <picture className="absolute inset-0 block w-full h-full">
                  <source
                    media="(max-width: 767px)"
                    srcSet="/prototype-pour-agence-immobili-re/images/hero-villa-mobile.webp"
                    type="image/webp"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/prototype-pour-agence-immobili-re/images/hero-villa.webp"
                    alt="Villa contemporaine côtière à Canastel surplombant la baie d'Oran"
                    fetchPriority="high"
                    decoding="async"
                    className={`w-full h-full object-cover transition-opacity duration-700 ${
                      hero3DReady ? 'opacity-25' : 'opacity-100'
                    }`}
                  />
                </picture>

                {/* Subtle editorial gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/75 via-dark-950/15 to-transparent pointer-events-none" />

                {/* Progressive Scroll-Driven 3D Camera Overlay */}
                {mountHero3D && (
                  <div
                    className={`absolute inset-0 z-10 transition-opacity duration-700 ${
                      hero3DReady ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <HeroResidenceCanvas
                      isDarkTheme={isDarkTheme}
                      onReady={() => setHero3DReady(true)}
                    />
                  </div>
                )}

                {/* Caption Pill + Interactive 3D Trigger on touch devices */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setMountHero3D(true)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-dark-950/90 border border-cream-100/20 text-xs text-cream-100 flex items-center gap-2 hover:border-gold-400 transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-gold-400" />
                    <span className="font-semibold">
                      {hero3DReady ? 'Caméra 3D pilotée au scroll' : 'Activer la vue 3D Hero'}
                    </span>
                  </button>
                  <span className="hidden sm:inline-block px-3 py-2 rounded-xl bg-dark-950/90 border border-cream-100/15 text-xs font-serif font-bold text-gold-400 pointer-events-none">
                    340 – 820 m²
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative z-20 px-4 sm:px-6 lg:px-8 mt-8">
          <SearchBar />
        </div>

        {/* Scroll Cue */}
        <div className="relative z-10 hidden sm:flex flex-col items-center justify-center mt-6 text-slate-600 dark:text-slate-300">
          <a
            href="#visite-3d"
            className="min-h-[44px] px-4 inline-flex flex-col items-center justify-center gap-1 hover:text-gold-500 dark:hover:text-gold-400 transition-colors"
          >
            <span className="text-[11px] uppercase tracking-widest font-semibold">
              Découvrir l&apos;Atelier 3D
            </span>
            <span className="animate-gentle-bounce">
              <ArrowDown className="w-4 h-4 text-gold-500 dark:text-gold-400" />
            </span>
          </a>
        </div>
      </section>

      {/* SECTION 2: STUDIO 3D INTERACTIF (PIÈCE PAR PIÈCE, VUE ÉCLATÉE, JOUR/NUIT, POIs) */}
      <ApartmentExperienceSection />

      {/* SECTION 3: SECTEURS PRISÉS & INDICE DU MARCHÉ ORANAIS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <RevealOnScroll direction="up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
            <div className="lg:col-span-7 space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold-500 dark:text-gold-400 block">
                Observatoire &amp; Repères Locaux
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
                Une lecture précise du marché foncier à Oran
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Vingt années d’implantation sur les secteurs côtiers et résidentiels d’Oran,
              appuyées sur des repères chiffrés par quartier.
            </p>
          </div>
        </RevealOnScroll>

        {/* Neighborhood Price Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MOCK_PRICE_BY_NEIGHBORHOOD.map((item) => (
            <Link
              key={item.neighborhood}
              href={`/biens?neighborhood=${encodeURIComponent(item.neighborhood)}`}
              className="min-h-[44px] p-4 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 hover:border-gold-500 dark:hover:border-gold-400 transition-colors flex flex-col justify-between gap-2"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-500 dark:text-gold-400">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.neighborhood}</span>
              </span>
              <span className="font-serif text-lg font-bold text-dark-900 dark:text-cream-100 tabular-nums">
                {(item.priceM2 / 1000).toFixed(0)}k{' '}
                <span className="text-[11px] font-sans font-normal text-slate-500 dark:text-slate-400">
                  DA/m²
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* 4 Animated CountUp Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AGENCY_STATS.map((stat, idx) => (
            <RevealOnScroll key={idx} delay={idx * 0.08}>
              <CountUpStat
                label={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                iconName={stat.icon}
              />
            </RevealOnScroll>
          ))}
        </div>

        {/* Deferred Market Evolution Chart */}
        <div ref={chartTriggerRef}>
          {mountChart ? (
            <RevealOnScroll delay={0.1}>
              <MarketStatsChart />
            </RevealOnScroll>
          ) : (
            <div className="h-80 w-full rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/10 dark:border-cream-100/12 flex items-center justify-center text-sm text-slate-700 dark:text-slate-300">
              Indice immobilier d&apos;Oran...
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: BIENS À LA UNE (PORTFOLIO FILTRABLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold-500 dark:text-gold-400 block mb-1.5">
              Sélection Architecturale
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
              Propriétés à la Une
            </h2>
          </div>

          {/* Filter Tabs (>= 44px touch targets) */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-cream-200 dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 self-start md:self-auto">
            {(['Tous', 'Villa', 'Penthouse'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  activeTab === tab
                    ? 'bg-gold-500 text-white'
                    : 'text-dark-900 dark:text-cream-100 hover:text-gold-500 dark:hover:text-gold-400'
                }`}
              >
                {tab === 'Tous' ? 'Tous les Biens' : `${tab}s`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProperties.slice(0, 3).map((property, index) => (
            <RevealOnScroll key={property.id} delay={index * 0.08}>
              <PropertyCard property={property} />
            </RevealOnScroll>
          ))}
        </div>

        <div className="text-center pt-2">
          <MagneticButton
            href="/biens"
            className="min-h-[48px] inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-dark-900 dark:bg-dark-800 hover:bg-gold-500 dark:hover:bg-gold-500 text-white font-semibold text-sm border border-cream-100/15 transition-colors group"
          >
            <span>Explorer Tout le Catalogue (6 Biens)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
        </div>
      </section>

      {/* SECTION 5: TÉMOIGNAGES CLIENTS (SANS PHOTOS EXTERNES LENTES) */}
      <section className="bg-dark-950 text-cream-100 py-16 sm:py-20 border-y border-cream-100/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold-400">
              Retours d&apos;Expérience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              La parole à nos acquéreurs &amp; propriétaires
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {CLIENT_REVIEWS.map((review, idx) => (
              <RevealOnScroll key={review.id} delay={idx * 0.1}>
                <article className="p-7 rounded-3xl bg-dark-800 border border-cream-100/12 space-y-6 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-gold-400" role="img" aria-label={`${review.rating} étoiles sur 5`}>
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold-400" />
                      ))}
                    </div>
                    <p className="text-slate-200 text-sm sm:text-base italic leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-dark-700">
                    <div className="w-11 h-11 rounded-full bg-gold-500 text-white font-serif font-bold text-sm flex items-center justify-center shrink-0">
                      {review.initials}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm">{review.name}</h3>
                      <p className="text-xs text-gold-400">{review.role}</p>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: BANNIÈRE ESTIMATION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="p-7 sm:p-12 rounded-3xl bg-gold-500 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-gold">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                Vous envisagez de céder un bien d&apos;exception à Oran ?
              </h2>
              <p className="text-white/95 text-sm sm:text-base leading-relaxed">
                Sollicitez une estimation confidentielle appuyée sur les transactions comparables de
                votre secteur (Canastel, Akid Lotfi, Point du Jour, Les Dunes).
              </p>
            </div>

            <Link
              href="/contact"
              className="min-h-[48px] px-7 py-4 rounded-2xl bg-dark-900 hover:bg-dark-950 text-white font-bold text-sm transition-colors shrink-0 flex items-center gap-2"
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
