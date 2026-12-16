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
  SimulatorDisplayMode,
} from '@/data/apartment3d';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Camera,
  Box,
} from 'lucide-react';

const InteractiveApartment3D = dynamic(
  () =>
    import('./InteractiveApartment3D').then((mod) => ({
      default: mod.InteractiveApartment3D,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[400px] sm:h-[520px] lg:h-[600px] rounded-2xl bg-dark-900 border border-cream-100/15 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="w-10 h-10 rounded-xl border-2 border-terracotta-400/35 border-t-terracotta-400 animate-spin" />
        <p className="font-display text-lg font-bold text-cream-100">
          Chargement du simulateur 3D...
        </p>
        <p className="text-xs text-terracotta-400 uppercase tracking-widest">
          Penthouse Canastel • 340 m²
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
  const [displayMode, setDisplayMode] = useState<SimulatorDisplayMode>('3d');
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
    setDisplayMode('3d');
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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-terracotta-500 dark:text-terracotta-400">
            Simulateur Architectural 3D &amp; Vues Réelles
          </p>
          <h2
            id="visite-3d-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-dark-900 dark:text-cream-100 leading-[1.12] tracking-tight"
          >
            Distribution des Espaces &amp; Visite Pièce par Pièce
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Explorez le plan en volume 3D, ouvrez la toiture pour situer chaque aile ou basculez vers
            la vue photographique de la pièce sélectionnée.
          </p>
        </div>

        {/* Single Clean Mode Switcher (3D vs Photo) visible across mobile & desktop */}
        <div className="inline-flex items-center p-1 rounded-xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/18 self-start lg:self-end shrink-0">
          <button
            type="button"
            onClick={() => {
              setShouldMount3D(true);
              setDisplayMode('3d');
            }}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              displayMode === '3d'
                ? 'bg-terracotta-500 text-white'
                : 'text-dark-900 dark:text-cream-100 hover:text-terracotta-500 dark:hover:text-terracotta-400'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>Maquette 3D</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setShouldMount3D(true);
              setDisplayMode('photo');
            }}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${
              displayMode === 'photo'
                ? 'bg-terracotta-500 text-white'
                : 'text-dark-900 dark:text-cream-100 hover:text-terracotta-500 dark:hover:text-terracotta-400'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Photo Réelle</span>
          </button>
        </div>
      </div>

      {/* Room Tour Navigation Bar */}
      <div className="flex items-center gap-2">
        <div
          role="tablist"
          aria-label="Sélection des pièces de la visite"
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
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 flex items-center gap-2 border transition-colors ${
                  isSelected
                    ? 'bg-terracotta-500 text-white border-terracotta-500'
                    : 'bg-white dark:bg-dark-800 text-dark-900 dark:text-cream-100 border-dark-900/12 dark:border-cream-100/15 hover:border-terracotta-500'
                }`}
              >
                <span
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                    isSelected
                      ? 'bg-dark-950/35 text-white'
                      : 'bg-cream-200 dark:bg-dark-900 text-terracotta-600 dark:text-terracotta-400'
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
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 hover:border-terracotta-500 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStepRoom('next')}
            aria-label="Pièce suivante"
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 text-dark-900 dark:text-cream-100 hover:border-terracotta-500 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Stage + Side Architectural Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-8">
          {shouldMount3D ? (
            <InteractiveApartment3D
              activeRoom={activeRoom}
              activePoi={activePoi}
              viewMode={viewMode}
              displayMode={displayMode}
              isNightMode={isNightMode}
              onSelectRoom={handleSelectRoom}
              onSelectPoi={handleSelectPoi}
              onChangeViewMode={(mode) => {
                setDisplayMode('3d');
                setViewMode(mode);
              }}
              onChangeDisplayMode={(mode) => setDisplayMode(mode)}
              onToggleNight={() => setIsNightMode((prev) => !prev)}
            />
          ) : (
            <div className="w-full h-[400px] sm:h-[520px] lg:h-[600px] rounded-2xl bg-dark-900 border border-cream-100/15 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <div className="w-10 h-10 rounded-xl border-2 border-terracotta-400/35 border-t-terracotta-400 animate-spin" />
              <p className="font-display text-lg font-bold text-cream-100">
                Préparation de la scène 3D...
              </p>
              <button
                type="button"
                onClick={() => setShouldMount3D(true)}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-semibold"
              >
                Afficher la Visite
              </button>
            </div>
          )}
        </div>

        {/* Side Architectural Panel */}
        <aside className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 p-5 sm:p-6 space-y-5">
          {activePoi ? (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-terracotta-500 text-white">
                  Repère {activePoi.number}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePoi(null)}
                  className="min-h-[44px] px-2 text-xs font-semibold text-terracotta-500 dark:text-terracotta-400 hover:underline"
                >
                  Revenir à la pièce
                </button>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-terracotta-500 dark:text-terracotta-400">
                  {activePoi.specLabel} • {activePoi.metric}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-dark-900 dark:text-cream-100 mt-1">
                  {activePoi.title}
                </h3>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activePoi.summary}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-terracotta-500 dark:text-terracotta-400">
                  {activeRoom.levelLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-md bg-cream-200 dark:bg-dark-900 text-dark-900 dark:text-cream-100 whitespace-nowrap shrink-0">
                  <Maximize2 className="w-3 h-3 text-terracotta-500 dark:text-terracotta-400" />
                  {activeRoom.areaM2} m²
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-dark-900 dark:text-cream-100 leading-snug">
                {activeRoom.headline}
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeRoom.description}
              </p>

              {/* Materials List */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {activeRoom.materials.map((mat) => (
                  <span
                    key={mat}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-cream-100 dark:bg-dark-900 border border-dark-900/10 dark:border-cream-100/12 text-dark-900 dark:text-cream-100"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Cohesive Photo Preview Card linked directly to Photo/3D Mode (hidden when Photo mode already open on main stage) */}
          {displayMode === '3d' && (
            <button
              type="button"
              onClick={() => {
                setShouldMount3D(true);
                setDisplayMode('photo');
              }}
              className="w-full text-left group rounded-xl overflow-hidden border border-dark-900/12 dark:border-cream-100/15 bg-cream-100 dark:bg-dark-900 hover:border-terracotta-500 transition-colors"
            >
              <div className="relative h-28 w-full overflow-hidden">
                <picture className="block w-full h-full">
                  <source media="(max-width: 767px)" srcSet={activeRoom.photoMobile} type="image/webp" />
                  <img
                    src={activeRoom.photoDesktop}
                    alt={activeRoom.photoAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <span className="absolute top-2 right-2 px-2.5 py-1 rounded-md bg-dark-950/85 text-cream-100 text-[11px] font-semibold flex items-center gap-1.5 border border-cream-100/15">
                  <Camera className="w-3 h-3" />
                  Agrandir la photo
                </span>
              </div>
              <div className="px-3 py-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-dark-900 dark:text-cream-100">
                  Vue Photo : {activeRoom.label}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  {activeRoom.areaM2} m²
                </span>
              </div>
            </button>
          )}

          {/* Clickable POI List */}
          <div className="space-y-2 pt-3 border-t border-dark-900/10 dark:border-cream-100/12">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Repères Techniques (01–06)
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {POINTS_OF_INTEREST_3D.map((poi) => {
                const selected = activePoi?.id === poi.id;
                return (
                  <button
                    key={poi.id}
                    type="button"
                    onClick={() => handleSelectPoi(poi)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-lg text-left flex items-center justify-between gap-2 text-xs transition-colors border ${
                      selected
                        ? 'bg-terracotta-500 text-white border-terracotta-500'
                        : 'bg-cream-100 dark:bg-dark-900/80 border-transparent hover:border-terracotta-500/50 text-dark-900 dark:text-cream-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold truncate">
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 ${
                          selected
                            ? 'bg-dark-950/35 text-white'
                            : 'bg-cream-200 dark:bg-dark-800 text-terracotta-600 dark:text-terracotta-400'
                        }`}
                      >
                        {poi.number}
                      </span>
                      <span className="truncate">{poi.title}</span>
                    </span>
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        selected ? 'text-white' : 'text-terracotta-500 dark:text-terracotta-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2 pt-1">
            <Link
              href="/biens/prop-02"
              className="min-h-[46px] w-full px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Consulter la Fiche Technique</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="min-h-[46px] w-full px-5 py-2.5 rounded-xl bg-cream-200 dark:bg-dark-700 hover:bg-cream-300 dark:hover:bg-dark-600 text-dark-900 dark:text-cream-100 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Demander une Visite sur Place</span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};
