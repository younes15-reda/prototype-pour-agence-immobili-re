'use client';

import React from 'react';
import Image from 'next/image';
import { CountUpStat } from '@/components/ui/CountUpStat';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { Award, ShieldCheck, TrendingUp, Users, CheckCircle, Sparkles, Building2, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const TIMELINE_EVENTS = [
  {
    year: '2004',
    title: 'Fondation de l\'Agence à Oran',
    description: 'Ouverture du premier bureau boulevard de la Soummam, spécialisé dans l\'estimation de biens de caractère au centre-ville d\'Oran.'
  },
  {
    year: '2012',
    title: 'Expansion vers Canastel & Akid Lotfi',
    description: 'Pionnier dans la commercialisation des résidences de très haut standing et des villas contemporaines sur les hauts de Canastel.'
  },
  {
    year: '2019',
    title: 'Lancement du Pôle Data & Investissements',
    description: 'Intégration d\'outils d\'analyse de données immobilières pour offrir des conseils d\'investissement chiffrés et des études de rentabilité.'
  },
  {
    year: '2024',
    title: 'Leader de l\'Immobilier de Prestige',
    description: 'Plus de 1250 transactions réalisées et 15 wilayas couvertes avec une équipe de 18 experts certifiés.'
  }
];

const TEAM_MEMBERS = [
  {
    name: 'M. Sofiane BENALIA',
    role: 'Fondateur & Directeur Général',
    experience: '20+ ans d\'expérience',
    bio: 'Ancien expert foncier, spécialiste des propriétés d\'exception et du droit immobilier sur la région d\'Oran.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Mme Amel KHALDI',
    role: 'Directrice Pôle Résidentiel Canastel',
    experience: '12 ans d\'expérience',
    bio: 'Experte dans l\'accompagnement sur-mesure des acquéreurs VIP et des diplomates.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'M. Tariq MESSAOUDI',
    role: 'Responsable Investissements & Commercial',
    experience: '10 ans d\'expérience',
    bio: 'Spécialiste du marché tertiaire, des locaux commerciaux et des immeubles de rapport sur Millénium.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'
  }
];

export default function AboutPage() {
  return (
    <div className="space-y-24 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative py-20 overflow-hidden bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30"
          >
            <Sparkles className="w-3.5 h-3.5" /> Notre Histoire & Expertise
          </motion.span>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
            Vingt ans d'Excellence Immobilière au Cœur d'Oran
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Fondée sur des valeurs de discrétion, de rigueur et d'innovation technologique, El Bahia Prestige réinvente l'expérience immobilière de luxe.
          </p>
        </div>
      </section>

      {/* SECTION STATS EXPERTISE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <CountUpStat label="Années d'Excellence" value={20} suffix="+" iconName="Award" />
          <CountUpStat label="Transactions Réussies" value={1250} suffix="+" iconName="Building2" />
          <CountUpStat label="Taux de Confidentialité" value={100} suffix="%" iconName="ShieldCheck" />
          <CountUpStat label="Experts Conseillers" value={18} suffix=" Professionnels" iconName="Users" />
        </div>
      </section>

      {/* TIMELINE ANIMÉE (NOTRE HISTOIRE) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-500">Parcours & Jalons</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Deux Décennies d'Innovation
          </h2>
        </div>

        <div className="relative border-l-2 border-gold-500/40 ml-4 sm:ml-32 space-y-12 pl-6 sm:pl-10">
          {TIMELINE_EVENTS.map((event, idx) => (
            <RevealOnScroll key={idx} delay={idx * 0.15}>
              <div className="relative group">
                
                {/* Year Badge */}
                <div className="absolute -left-[31px] sm:-left-[155px] top-0 sm:top-1 w-12 sm:w-28 text-right font-serif font-bold text-lg sm:text-xl text-gold-500">
                  {event.year}
                </div>

                {/* Pin Point */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-gold-500 border-4 border-white dark:border-dark-900 group-hover:scale-125 transition-transform" />

                {/* Content Box */}
                <div className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-slate-200/80 dark:border-slate-700/60 shadow-luxury dark:shadow-luxury-dark space-y-2">
                  <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">{event.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{event.description}</p>
                </div>

              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* SECTION ÉQUIPE AVEC EFFET FLIP 3D */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs uppercase tracking-widest font-bold text-gold-500">Gouvernance & Leadership</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Nos Experts Immobiliers à Oran
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Survolez chaque carte pour découvrir les parcours et spécialités de nos conseillers seniors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <RevealOnScroll key={idx} delay={idx * 0.2}>
              <div className="group h-96 [perspective:1000px]">
                <div className="relative h-full w-full rounded-3xl transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-luxury">
                  
                  {/* Front Side */}
                  <div className="absolute inset-0 h-full w-full rounded-3xl overflow-hidden [backface-visibility:hidden] bg-slate-900">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                    <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400 block">{member.experience}</span>
                      <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                      <p className="text-xs text-slate-300 font-medium">{member.role}</p>
                    </div>
                  </div>

                  {/* Back Side (Revealed on Hover) */}
                  <div className="absolute inset-0 h-full w-full rounded-3xl p-8 bg-slate-900 text-white [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col justify-between border border-gold-500/40">
                    <div className="space-y-4">
                      <span className="text-xs uppercase font-bold tracking-widest text-gold-400">{member.role}</span>
                      <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed italic">"{member.bio}"</p>
                    </div>

                    <div className="pt-4 border-t border-slate-800">
                      <span className="text-[10px] uppercase font-bold text-gold-400 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Spécialiste Oran Hauteurs
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* SECTION POURQUOI NOUS CHOISIR */}
      <section className="bg-slate-100 dark:bg-dark-800/60 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-gold-500">Nos Engagements</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Pourquoi nous faire confiance ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RevealOnScroll delay={0.1}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 shadow-luxury space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center animate-float">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Confidentialité Absolue</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Toutes les transactions VIP font l'objet d'accords de confidentialité stricts. Gestion sur-mesure d'acquéreurs d'élite.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 shadow-luxury space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center animate-float">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Accompagnement Notarié & Légal</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Vérification scrupuleuse des livrets fonciers, des actes de propriété et assistance juridique jusqu'à l'acte authentique.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.3}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-900 border border-slate-200 dark:border-slate-800 shadow-luxury space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center animate-float">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white">Catalogue 100% Exclusif</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Accès privilégié aux plus belles propriétés de Canastel, Akid Lotfi et des Dunes avant leur publication sur le marché public.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

    </div>
  );
}
