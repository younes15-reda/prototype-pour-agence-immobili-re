'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ROOM_TOUR_STEPS,
  POINTS_OF_INTEREST_3D,
  RoomTourStep,
  PointOfInterest3D,
  ViewMode3D,
} from '@/data/apartment3d';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Sun,
  Moon,
  Layers,
} from 'lucide-react';

const InteractiveApartment3D = dynamic(
  () =>
    import('./InteractiveApartment3D').then((mod) => ({
      default: mod.InteractiveApartment3D,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] sm:h-[520px] lg:h-[600px] rounded-3xl bg-dark-900 border border-cream-100/15 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="w-11 h-11 rounded-2xl border-2 border-gold-400/35 border-t-gold-400 animate-spin" />
        <p className="font-serif text-lg font-bold text-cream-100">
          Chargement de la Maquette 3D...
        </p>
        <p className="text-xs text-gold-400 uppercase tracking-widest">
          Penthouse Signature • Canastel
        </p>
      </div>
    ),
  }
);

export const ApartmentExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldMount3D, setShouldMount3D] = useState(false);

  const [activeRoomId, setActiveRoomId] = useState<RoomTourStep['id']>('overview');
  const [activePoi, setActivePoi] = useState<PointOfInterest3D | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode3D>('facade');
  const [isNightMode, setIsNightMode] = useState(true);

  const activeRoom =
    ROOM_TOUR_STEPS.find((r) => r.id === activeRoomId) || ROOM_TOUR_STEPS[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldMount3D) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: '80px 0px', threshold: 0.01 }
    );
    io.observe(el);

    return () => io.disconnect();
  }, [shouldMount3D]);

  const handleSelectRoom = (roomId: RoomTourStep['id']) => {
    setShouldMount3D(true);
    setActivePoi(null);
    setActiveRoomId(roomId);
    const room = ROOM_TOUR_STEPS.find((r) => r.id === roomId);
    if (room) {
      setViewMode(room.recommendedMode);
    }
  };

  const handleSelectPoi = (poi: PointOfInterest3D) => {
    setShouldMount3D(true);
    setActivePoi(poi);
    setActiveRoomId(poi.roomId);
    setViewMode(poi.recommendedMode);
  };

  const handleStepRoom = (dir: 'prev' | 'next') => {
    const idx = ROOM_TOUR_STEPS.findIndex((r) => r.id === activeRoomId);
    const nextIdx =
      dir === 'next'
        ? (idx + 1) % ROOM_TOUR_STEPS.length
        : (idx - 1 + ROOM_TOUR_STEPS.length) % ROOM_TOUR_STEPS.length;
    handleSelectRoom(ROOM_TOUR_STEPS[nextIdx].id);
  };

  return (
    <section
      id="visite-3d"
      ref={sectionRef}
      aria-labelledby="visite-3d-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-block text-xs uppercase tracking-[0.22em] font-bold text-gold-500 dark:text-gold-400">
            Maquette Architecturale 3D
          </span>
          <h2
            id="visite-3d-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-cream-100 leading-[1.1]"
          >
            Visite Immersive{' '}
            <span className="font-wonk text-gold-500 dark:text-gold-400">
              Pièce par Pièce
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Ouvrez la toiture en vue éclatée, basculez de la lumière côtière à l’éclairage
            nocturne et inspectez les 5 points d’intérêt du Penthouse Canastel.
          </p>
        </div>

        {/* Quick Actions (Desktop only — mobile has single clean controls bar inside 3D canvas) */}
        <div className="hidden lg:flex flex-wrap items-center gap-2 self-end">
          <button
            type="button"
            onClick={() => {
              setShouldMount3D(true);
              setViewMode((prev) => (prev === 'exploded' ? 'facade' : 'exploded'));
            }}
            className={`min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-2 border transition-colors ${
              viewMode === 'exploded'
                ? 'bg-gold-500 text-white border-gold-500'
                : 'bg-white dark:bg-dark-800 text-dark-900 dark:text-cream-100 border-dark-900/15 dark:border-cream-100/18 hover:border-gold-500'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{viewMode === 'exploded' ? 'Refermer la Toiture' : 'Ouvrir Vue Éclatée'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShouldMount3D(true);
              setIsNightMode((prev) => !prev);
            }}
            className="min-h-[44px] px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-2 bg-dark-900 dark:bg-dark-800 text-cream-100 border border-cream-100/20 hover:border-gold-400 transition-colors"
          >
            {isNightMode ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-gold-400" />}
            <span>{isNightMode ? 'Jour' : 'Nuit'}</span>
          </button>
        </div>
      </div>

      {/* Room Tour Navigation Bar */}
      <div className="flex items-center gap-2">
        <div
          role="tablist"
          aria-label="Sélection des pièces de la visite 3D"
          className="flex-1 flex items-center gap-2 overflow-x-auto scrollbar-none py-1"
        >
          {ROOM_TOUR_STEPS.map((room, index) => {
            const isSelected = activeRoomId === room.id && !activePoi;
            return (
              <button
                key={room.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => handleSelectRoom(room.id)}
                className={`min-h-[44px] px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 flex items-center gap-2 border transition-colors ${
                  isSelected
                    ? 'bg-gold-500 text-white border-gold-500'
                    : 'bg-white dark:bg-dark-800 text-dark-900 dark:text-cream-100 border-dark-900/12 dark:border-cream-100/15 hover:border-gold-500'
                }`}
              >
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-dark-950/35 text-white'
                      : 'bg-cream-200 dark:bg-dark-900 text-gold-600 dark:text-gold-300'
                  }`}
                >
                  0{index + 1}
                </span>
                <span>{room.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleStepRoom('prev')}
            aria-label="Pièce précédente"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 hover:border-gold-500 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStepRoom('next')}
            aria-label="Pièce suivante"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 hover:border-gold-500 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main 3D Stage + Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-8">
          {shouldMount3D ? (
            <InteractiveApartment3D
              activeRoom={activeRoom}
              activePoi={activePoi}
              viewMode={viewMode}
              isNightMode={isNightMode}
              onSelectRoom={handleSelectRoom}
              onSelectPoi={handleSelectPoi}
              onChangeViewMode={(mode) => setViewMode(mode)}
              onToggleNight={() => setIsNightMode((prev) => !prev)}
            />
          ) : (
            <div className="w-full h-[400px] sm:h-[520px] lg:h-[600px] rounded-3xl bg-dark-900 border border-cream-100/15 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <div className="w-11 h-11 rounded-2xl border-2 border-gold-400/35 border-t-gold-400 animate-spin" />
              <p className="font-serif text-lg font-bold text-cream-100">
                Préparation de la visite 3D...
              </p>
              <button
                type="button"
                onClick={() => setShouldMount3D(true)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-gold-500 text-white text-xs font-semibold"
              >
                Lancer la Scène 3D
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Indexable Architectural Details */}
        <aside className="lg:col-span-4 flex flex-col justify-between rounded-3xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 p-6 sm:p-7 shadow-luxury dark:shadow-luxury-dark space-y-6">
          {activePoi ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-gold-500 text-white">
                  Point d’Intérêt {activePoi.number}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePoi(null)}
                  className="min-h-[44px] px-3 text-xs font-semibold text-gold-500 dark:text-gold-400 hover:underline"
                >
                  Retour pièce
                </button>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-gold-500 dark:text-gold-400">
                  {activePoi.badge} • {activePoi.metric}
                </p>
                <h3 className="font-serif text-2xl font-bold text-dark-900 dark:text-cream-100 mt-1">
                  {activePoi.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {activePoi.summary}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-widest font-bold text-gold-500 dark:text-gold-400">
                  {activeRoom.levelLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-cream-200 dark:bg-dark-700 text-dark-900 dark:text-cream-100 whitespace-nowrap shrink-0">
                  <Maximize2 className="w-3 h-3 text-gold-500 dark:text-gold-400" />
                  {activeRoom.areaM2} m²
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-dark-900 dark:text-cream-100 leading-snug">
                {activeRoom.headline}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeRoom.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeRoom.materials.map((mat) => (
                  <span
                    key={mat}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-cream-100 dark:bg-dark-900 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Clickable POI List */}
          <div className="space-y-2.5 pt-4 border-t border-dark-900/10 dark:border-cream-100/12">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Points d’Intérêt Architecturaux (01–05)
            </p>
            <div className="space-y-1.5">
              {POINTS_OF_INTEREST_3D.map((poi) => {
                const selected = activePoi?.id === poi.id;
                return (
                  <button
                    key={poi.id}
                    type="button"
                    onClick={() => handleSelectPoi(poi)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 text-xs transition-colors border ${
                      selected
                        ? 'bg-gold-500 text-white border-gold-500'
                        : 'bg-cream-100 dark:bg-dark-900/80 border-transparent hover:border-gold-500/50 text-dark-900 dark:text-cream-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold truncate">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                          selected
                            ? 'bg-dark-950/35 text-white'
                            : 'bg-cream-200 dark:bg-dark-800 text-gold-600 dark:text-gold-300'
                        }`}
                      >
                        {poi.number}
                      </span>
                      <span className="truncate">{poi.title}</span>
                    </span>
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-white' : 'text-gold-500 dark:text-gold-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
            <Link
              href="/biens/prop-02"
              className="min-h-[48px] w-full px-5 py-3 rounded-2xl bg-gold-500 hover:bg-gold-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Consulter le Dossier Penthouse</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="min-h-[48px] w-full px-5 py-3 rounded-2xl bg-cream-200 dark:bg-dark-700 hover:bg-cream-300 dark:hover:bg-dark-600 text-dark-900 dark:text-cream-100 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Organiser une Visite Privée</span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};
