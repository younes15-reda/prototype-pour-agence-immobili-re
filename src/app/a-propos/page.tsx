'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CountUpStat } from '@/components/ui/CountUpStat';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { ShieldCheck, TrendingUp, CheckCircle, Building2, RotateCw } from 'lucide-react';

const TIMELINE_EVENTS = [
  {
    year: '2004',
    title: "Fondation de l'Agence à Oran",
    description:
      "Ouverture du premier bureau boulevard de la Soummam, spécialisé dans l'estimation de biens de caractère au centre-ville d'Oran.",
  },
  {
    year: '2012',
    title: 'Expansion vers Canastel & Akid Lotfi',
    description:
      'Pionnier dans la commercialisation des résidences de très haut standing et des villas contemporaines sur les hauts de Canastel.',
  },
  {
    year: '2019',
    title: 'Lancement du Pôle Data & Investissements',
    description:
      "Intégration d'outils d'analyse de données immobilières pour offrir des conseils d'investissement chiffrés et des études de rentabilité.",
  },
  {
    year: '2024',
    title: 'Modélisation 3D & Visite Immersive',
    description:
      'Plus de 1250 transactions réalisées, 15 wilayas couvertes et déploiement de visites architecturales interactives.',
  },
];

const TEAM_MEMBERS = [
  {
    name: 'M. Sofiane BENALIA',
    initials: 'SB',
    role: 'Fondateur & Directeur Général',
    experience: "20+ ans d'expérience",
    bio: "Ancien expert foncier, spécialiste des propriétés d'exception et du droit immobilier sur la région d'Oran.",
    image: '/prototype-pour-agence-immobili-re/images/hero-villa.webp',
  },
  {
    name: 'Mme Amel KHALDI',
    initials: 'AK',
    role: 'Directrice Pôle Résidentiel Canastel',
    experience: "12 ans d'expérience",
    bio: "Experte dans l'accompagnement sur-mesure des acquéreurs VIP et des investisseurs internationaux.",
    image: '/prototype-pour-agence-immobili-re/images/interior-living.webp',
  },
  {
    name: 'M. Tariq MESSAOUDI',
    initials: 'TM',
    role: 'Responsable Investissements & Commercial',
    experience: "10 ans d'expérience",
    bio: 'Spécialiste du marché tertiaire, des locaux commerciaux et des immeubles de rapport sur Millénium.',
    image: '/prototype-pour-agence-immobili-re/images/commercial-millenium.webp',
  },
];

export default function AboutPage() {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative py-16 sm:py-20 bg-dark-950 text-cream-100 border-b border-cream-100/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-lg bg-gold-500/15 text-gold-400 text-xs font-bold uppercase tracking-[0.2em] border border-gold-400/30">
            Notre Histoire &amp; Expertise
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl mx-auto text-white leading-[1.08]">
            Vingt ans d&apos;Excellence Immobilière au Cœur d&apos;Oran
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Fondée sur des valeurs de discrétion, de rigueur juridique et d&apos;architecture
            contemporaine, El Bahia Prestige accompagne les projets patrimoniaux d&apos;Oran.
          </p>
        </div>
      </section>

      {/* SECTION STATS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <CountUpStat label="Années d'Excellence" value={20} suffix="+" iconName="Award" />
          <CountUpStat label="Transactions Réussies" value={1250} suffix="+" iconName="Building2" />
          <CountUpStat label="Confidentialité" value={100} suffix="%" iconName="ShieldCheck" />
          <CountUpStat label="Experts Conseillers" value={18} suffix=" Conseillers" iconName="Users" />
        </div>
      </section>

      {/* TIMELINE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold-500 dark:text-gold-400">
            Parcours &amp; Jalons
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
            Deux Décennies de Savoir-Faire
          </h2>
        </div>

        <div className="relative border-l-2 border-gold-500/40 ml-3 sm:ml-28 space-y-10 pl-6 sm:pl-10">
          {TIMELINE_EVENTS.map((event, idx) => (
            <RevealOnScroll key={idx} delay={idx * 0.1}>
              <div className="relative group">
                <div className="sm:absolute sm:-left-[145px] sm:top-1 sm:w-24 sm:text-right font-serif font-bold text-lg sm:text-xl text-gold-500 dark:text-gold-400 mb-1 sm:mb-0">
                  {event.year}
                </div>

                <div className="hidden sm:block absolute -left-[49px] top-2 w-4 h-4 rounded-full bg-gold-500 border-4 border-cream-100 dark:border-dark-900" />

                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/12 shadow-luxury dark:shadow-luxury-dark space-y-2">
                  <h3 className="font-serif text-xl font-bold text-dark-900 dark:text-cream-100">
                    {event.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* TEAM SECTION (Tap-accessible on mobile + hover on desktop) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold-500 dark:text-gold-400">
            Gouvernance &amp; Leadership
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
            Nos Experts Immobiliers à Oran
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Touchez ou survolez chaque fiche pour découvrir les spécialités de nos conseillers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TEAM_MEMBERS.map((member, idx) => {
            const isFlipped = flippedIndex === idx;
            return (
              <RevealOnScroll key={idx} delay={idx * 0.12}>
                <button
                  type="button"
                  onClick={() => setFlippedIndex(isFlipped ? null : idx)}
                  aria-pressed={isFlipped}
                  className="w-full text-left group h-96 [perspective:1000px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-3xl"
                >
                  <div
                    className={`relative h-full w-full rounded-3xl transition-transform duration-700 [transform-style:preserve-3d] shadow-luxury ${
                      isFlipped ? '[transform:rotateY(180deg)]' : 'md:group-hover:[transform:rotateY(180deg)]'
                    }`}
                  >
                    {/* Front Side */}
                    <div className="absolute inset-0 h-full w-full rounded-3xl overflow-hidden [backface-visibility:hidden] bg-dark-900 border border-cream-100/15">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover opacity-50"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
                      <div className="absolute top-6 left-6 w-14 h-14 rounded-2xl bg-gold-500 text-white font-serif font-bold text-xl flex items-center justify-center">
                        {member.initials}
                      </div>
                      <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                        <span className="text-[11px] uppercase font-bold tracking-widest text-gold-400 block">
                          {member.experience}
                        </span>
                        <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                        <p className="text-xs text-slate-200 font-medium">{member.role}</p>
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-gold-400 pt-2">
                          <RotateCw className="w-3.5 h-3.5" /> Touchez pour voir le profil
                        </span>
                      </div>
                    </div>

                    {/* Back Side */}
                    <div className="absolute inset-0 h-full w-full rounded-3xl p-8 bg-dark-900 text-white [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between border border-gold-400/40">
                      <div className="space-y-4">
                        <span className="text-xs uppercase font-bold tracking-widest text-gold-400 block">
                          {member.role}
                        </span>
                        <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                        <p className="text-sm text-slate-200 leading-relaxed italic">
                          &ldquo;{member.bio}&rdquo;
                        </p>
                      </div>

                      <div className="pt-4 border-t border-dark-700 flex items-center justify-between">
                        <span className="text-[11px] uppercase font-bold text-gold-400 flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5" /> Spécialiste Oran
                        </span>
                        <span className="text-[11px] text-slate-300">Fermer</span>
                      </div>
                    </div>
                  </div>
                </button>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="bg-cream-200 dark:bg-dark-800/60 py-16 sm:py-20 border-y border-dark-900/10 dark:border-cream-100/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold-500 dark:text-gold-400">
              Nos Engagements
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-900 dark:text-cream-100">
              Méthode &amp; Garanties
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <RevealOnScroll delay={0.05}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 shadow-luxury space-y-4 h-full">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/12 text-gold-500 dark:text-gold-400 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-dark-900 dark:text-cream-100">
                  Confidentialité Absolue
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Toutes les transactions privées font l&apos;objet d&apos;un suivi discret et de
                  visites qualifiées sur rendez-vous.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 shadow-luxury space-y-4 h-full">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/12 text-gold-500 dark:text-gold-400 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-dark-900 dark:text-cream-100">
                  Vérification Notariée &amp; Légale
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Vérification rigoureuse des livrets fonciers, actes de propriété et accompagnement
                  jusqu&apos;à l&apos;acte authentique.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.18}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 shadow-luxury space-y-4 h-full">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/12 text-gold-500 dark:text-gold-400 flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-dark-900 dark:text-cream-100">
                  Catalogue Sélectionné
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Accès ciblé aux propriétés de Canastel, Akid Lotfi et des Dunes avec modélisation
                  architecturale 3D.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
