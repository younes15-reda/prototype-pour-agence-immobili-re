import React from 'react';
import { ShieldCheck, FileCheck, Layers, Building2 } from 'lucide-react';
import Link from 'next/link';
import { CATALOGUE_BENCHMARKS } from '@/data/properties';
import { CountUpStat } from '@/components/ui/CountUpStat';

const METHOD_STEPS = [
  {
    step: '01',
    title: 'Relevé Architectural & Parcours Photo',
    description:
      'Chaque espace de l’appartement type est photographié en plan large homogène (entrée, séjour, cuisine ouverte, chambre, salle de bain, terrasse et façade) avec points de passage interactifs.',
  },
  {
    step: '02',
    title: 'Cahier des Matériaux & Enveloppe',
    description:
      'Documentation des essences et parements retenus pour le climat littoral oranais : pierre calcaire ventilée, menuiseries acier/aluminium à rupture thermique et grès antidérapant.',
  },
  {
    step: '03',
    title: 'Lecture Sectorielle Indicative',
    description:
      'Références de prix au mètre carré utilisées dans ce prototype pour illustrer les écarts entre secteurs littoraux (Canastel, Les Dunes) et quartiers urbains (Akid Lotfi, Millénium).',
  },
  {
    step: '04',
    title: 'Simulation Locale sans Collecte Serveur',
    description:
      'Toutes les interactions (simulateur 3D, calculette de mensualité, filtres et espace d’administration démo) s’exécutent localement dans votre navigateur.',
  },
];

const DEMO_DIVISIONS = [
  {
    code: 'PÔLE 01',
    title: 'Conception & Visite Panoramique',
    role: 'Photographie grand angle & parcours interactif',
    summary: 'Structuration des enchaînements pièce par pièce, bascules jour/soir et points de passage cliquables.',
    image: '/prototype-pour-agence-immobili-re/images/hero-villa.webp',
  },
  {
    code: 'PÔLE 02',
    title: 'Documentation Technique',
    role: 'Vérification des plans & descriptifs matériaux',
    summary: 'Cohérence entre les spécifications de vitrage, surfaces utiles et vues photographiques.',
    image: '/prototype-pour-agence-immobili-re/images/interior-living.webp',
  },
  {
    code: 'PÔLE 03',
    title: 'Tertiaire & Patrimoine Urbain',
    role: 'Typologies mixtes, réhabilitation & locaux commerciaux',
    summary: 'Étude comparative des surfaces d’angle sur axes urbains et réhabilitations du centre historique.',
    image: '/prototype-pour-agence-immobili-re/images/commercial-millenium.webp',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* HERO SECTION */}
      <section className="py-14 sm:py-18 bg-dark-950 text-cream-100 border-b border-cream-100/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-400">
            Approche &amp; Documentation Technique
          </p>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            Méthodologie de Présentation Résidentielle
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Ce site constitue un prototype de démonstration front-end axé sur la clarté architecturale,
            la visite photo panoramique pièce par pièce et la lisibilité des fiches techniques.
          </p>
        </div>
      </section>

      {/* VERIFIED CATALOGUE BENCHMARKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
      </section>

      {/* METHODOLOGY STEPS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2 border-b border-dark-900/12 dark:border-cream-100/15 pb-5">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-terracotta-500 dark:text-terracotta-400">
            Processus Structuré
          </p>
          <h2 className="font-display text-3xl font-bold text-dark-900 dark:text-cream-100">
            Comment Chaque Fiche Est Construite
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {METHOD_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 space-y-2.5"
            >
              <span className="font-display text-sm font-bold text-terracotta-500 dark:text-terracotta-400">
                Étape {item.step}
              </span>
              <h3 className="font-display text-xl font-bold text-dark-900 dark:text-cream-100">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROTOTYPE DIVISIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-terracotta-500 dark:text-terracotta-400">
            Domaines Fonctionnels (Démo)
          </p>
          <h2 className="font-display text-3xl font-bold text-dark-900 dark:text-cream-100">
            Architecture, Données &amp; Documentation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_DIVISIONS.map((div) => (
            <article
              key={div.code}
              className="rounded-2xl overflow-hidden bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 flex flex-col"
            >
              <div className="relative h-48 bg-dark-900">
                <img
                  src={div.image}
                  alt={div.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-6 space-y-2 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-terracotta-500 dark:text-terracotta-400">
                  {div.code}
                </p>
                <h3 className="font-display text-xl font-bold text-dark-900 dark:text-cream-100">
                  {div.title}
                </h3>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {div.role}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {div.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-cream-200 dark:bg-dark-800 py-14 border-y border-dark-900/10 dark:border-cream-100/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 space-y-3">
            <Layers className="w-6 h-6 text-terracotta-500 dark:text-terracotta-400" />
            <h3 className="font-display text-lg font-bold text-dark-900 dark:text-cream-100">
              Visite Photo Synchronisée
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Passage fluide entre les sept vues panoramiques de l&apos;appartement avec bascule jour/soir.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 space-y-3">
            <FileCheck className="w-6 h-6 text-terracotta-500 dark:text-terracotta-400" />
            <h3 className="font-display text-lg font-bold text-dark-900 dark:text-cream-100">
              Spécifications Lisibles
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Surfaces, distribution des pièces, performances énergétiques indicatives et calculette d&apos;échéancier intégrée.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 space-y-3">
            <ShieldCheck className="w-6 h-6 text-terracotta-500 dark:text-terracotta-400" />
            <h3 className="font-display text-lg font-bold text-dark-900 dark:text-cream-100">
              Périmètre Front-End Transparent
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Aucune promesse commerciale inventée : données et formulaires sont isolés pour démonstration.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 text-center">
          <Link
            href="/biens"
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm transition-colors"
          >
            <Building2 className="w-4 h-4" />
            <span>Explorer le Catalogue Démo</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
