import React from 'react';
import Link from 'next/link';
import { CATALOGUE_BENCHMARKS, TECHNICAL_PILLARS } from '@/data/properties';
import { MOCK_PRICE_BY_NEIGHBORHOOD } from '@/data/mock-admin';
import { SearchBar } from '@/components/ui/SearchBar';
import { CountUpStat } from '@/components/ui/CountUpStat';
import { ApartmentExperienceSection } from '@/components/tour/ApartmentExperienceSection';
import { MarketIndexIsland } from '@/components/home/MarketIndexIsland';
import { FeaturedPortfolioIsland } from '@/components/home/FeaturedPortfolioIsland';
import { ArrowDown, ArrowRight, Camera, MapPin } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-24 pb-20 overflow-x-clip">
      {/* SECTION 1: EDITORIAL HERO (Pure static SSR HTML + immediate preloaded LCP WebP) */}
      <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between pt-6 sm:pt-10 pb-10 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 text-left flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-500 dark:text-terracotta-400">
                Oran • Canastel &amp; Akid Lotfi
              </p>

              <h1 className="font-display text-[2.1rem] sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-dark-900 dark:text-cream-100 leading-[1.08]">
                Architecture &amp; Habitat Contemporain à Oran
              </h1>

              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-xl">
                Parcourez pièce par pièce les vues intérieures et la terrasse d&apos;une résidence
                côtière avant toute visite sur site. Prototype front-end de présentation immobilière.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href="#visite-photo"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                  <span>Démarrer la Visite Photo</span>
                </a>

                <Link
                  href="/biens"
                  className="min-h-[48px] px-6 py-3.5 rounded-xl bg-white dark:bg-dark-800 border border-dark-900/15 dark:border-cream-100/20 hover:border-terracotta-500 text-dark-900 dark:text-cream-100 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Parcourir le Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[460px] w-full rounded-2xl overflow-hidden border border-dark-900/12 dark:border-cream-100/15 bg-dark-900">
                <picture className="block w-full h-full">
                  <source
                    media="(max-width: 767px)"
                    srcSet="/prototype-pour-agence-immobili-re/images/hero-villa-mobile.webp"
                    type="image/webp"
                  />
                  <img
                    src="/prototype-pour-agence-immobili-re/images/hero-villa.webp"
                    alt="Villa contemporaine en pierre calcaire à Canastel surplombant la baie d'Oran et sa piscine à débordement"
                    width={1440}
                    height={810}
                    fetchPriority="high"
                    loading="eager"
                    decoding="sync"
                    sizes="(max-width: 767px) 95vw, (max-width: 1279px) 50vw, 620px"
                    className="w-full h-full object-cover object-center"
                  />
                </picture>
                <div className="hidden md:flex absolute bottom-3.5 left-3.5 right-3.5 items-center justify-between gap-2 pointer-events-none">
                  <span className="px-3 py-1.5 rounded-lg bg-dark-950/90 border border-cream-100/15 text-xs font-semibold text-cream-100">
                    Canastel • Côte Oranaise
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-dark-950/90 border border-cream-100/15 text-xs font-display font-bold text-terracotta-400">
                    195 – 820 m²
                  </span>
                </div>
              </div>
              <div className="flex md:hidden items-center justify-between gap-2 mt-3 px-1">
                <span className="text-xs font-semibold text-dark-900 dark:text-cream-100">
                  Canastel • Côte Oranaise
                </span>
                <span className="text-xs font-display font-bold text-terracotta-600 dark:text-terracotta-400">
                  195 – 820 m²
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Search Filter Bar */}
        <div className="relative z-20 px-4 sm:px-6 lg:px-8 mt-8">
          <SearchBar />
        </div>

        {/* Scroll Cue */}
        <div className="relative z-10 hidden sm:flex flex-col items-center justify-center mt-6 text-slate-600 dark:text-slate-300">
          <a
            href="#visite-photo"
            className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors"
          >
            <span className="text-xs uppercase tracking-widest font-semibold">
              Accéder à la Visite Photo Interactive
            </span>
            <ArrowDown className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
          </a>
        </div>
      </section>

      {/* SECTION 2: PANORAMIC PHOTO TOUR SIMULATOR */}
      <ApartmentExperienceSection />

      {/* SECTION 3: INDICATIVE NEIGHBORHOODS & CHART */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-terracotta-500 dark:text-terracotta-400 block">
              Repères Sectoriels (Données Démo)
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
              Comparatif des Secteurs d&apos;Oran
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Ordres de grandeur indicatifs utilisés pour illustrer la répartition géographique des
            biens du catalogue de démonstration.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MOCK_PRICE_BY_NEIGHBORHOOD.map((item) => (
            <Link
              key={item.neighborhood}
              href={`/biens?neighborhood=${encodeURIComponent(item.neighborhood)}`}
              className="min-h-[44px] p-4 rounded-xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 hover:border-terracotta-500 dark:hover:border-terracotta-400 transition-colors flex flex-col justify-between gap-2"
            >
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-terracotta-500 dark:text-terracotta-400">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.neighborhood}</span>
              </span>
              <span className="font-display text-lg font-bold text-dark-900 dark:text-cream-100 tabular-nums">
                {(item.priceM2 / 1000).toFixed(0)}k{' '}
                <span className="text-[11px] font-sans font-normal text-slate-500 dark:text-slate-400">
                  DA/m²
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATALOGUE_BENCHMARKS.map((stat, idx) => (
            <CountUpStat
              key={idx}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              iconName={stat.icon}
            />
          ))}
        </div>

        <MarketIndexIsland />
      </section>

      {/* SECTION 4: FEATURED PORTFOLIO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <FeaturedPortfolioIsland />

        <div className="text-center pt-2">
          <Link
            href="/biens"
            className="min-h-[48px] inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-dark-900 dark:bg-dark-800 hover:bg-terracotta-500 dark:hover:bg-terracotta-500 text-white font-semibold text-sm border border-cream-100/15 transition-colors"
          >
            <span>Voir les 6 Biens du Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* SECTION 5: ARCHITECTURAL SPECIFICATIONS */}
      <section className="bg-dark-950 text-cream-100 py-14 sm:py-18 border-y border-cream-100/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-terracotta-400">
              Cahier Technique
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Standards Architecturaux de la Résidence Présentée
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TECHNICAL_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="p-6 sm:p-7 rounded-2xl bg-dark-800 border border-cream-100/12 space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-terracotta-400">SPÉC. {pillar.code}</span>
                    <span className="text-slate-300">{pillar.metric}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{pillar.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: CONCISE DEMO CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-7 sm:p-10 rounded-2xl bg-terracotta-500 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center lg:text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Tester le Dépôt de Dossier ou l&apos;Espace de Gestion Locale
            </h2>
            <p className="text-white/95 text-sm sm:text-base leading-relaxed">
              Ce prototype inclut un formulaire de contact simulé ainsi qu&apos;une interface CRUD
              stockée localement dans le navigateur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="min-h-[48px] px-6 py-3.5 rounded-xl bg-dark-900 hover:bg-dark-950 text-white font-semibold text-sm transition-colors flex items-center gap-2"
            >
              <span>Formulaire Démo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/admin/login"
              className="min-h-[48px] px-5 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-colors"
            >
              Ouvrir l&apos;Admin Démo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
