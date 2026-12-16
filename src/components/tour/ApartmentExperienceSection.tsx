'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { APARTMENT_TOUR_ROOMS, RoomId } from '@/data/apartmentTour';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Moon,
  MoveHorizontal,
  Smartphone,
  Sun,
} from 'lucide-react';

export const ApartmentExperienceSection: React.FC = () => {
  const [activeRoomId, setActiveRoomId] = useState<RoomId>('entrance');
  const [isNightMode, setIsNightMode] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const [gyroNotice, setGyroNotice] = useState<string | null>(null);

  // Normalized pan offset in [-1, 1], where 0 centers the panoramic photo
  const [panRatio, setPanRatio] = useState(0);

  const stageViewportRef = useRef<HTMLDivElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const thumbButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMountedRoomRef = useRef(false);
  const panPxRef = useRef(0);
  const maxPanPxRef = useRef(120);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const startPointerXRef = useRef(0);
  const startPointerYRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const dragLockedAxisRef = useRef<'none' | 'horizontal' | 'vertical'>('none');
  const inertiaRafRef = useRef<number | null>(null);
  const gyroBaseGammaRef = useRef<number | null>(null);

  const activeIndex = APARTMENT_TOUR_ROOMS.findIndex((r) => r.id === activeRoomId);
  const activeRoom = APARTMENT_TOUR_ROOMS[activeIndex] || APARTMENT_TOUR_ROOMS[0];

  const applyTransform = useCallback((nextPx: number) => {
    const maxPan = maxPanPxRef.current;
    const clamped = Math.max(-maxPan, Math.min(maxPan, nextPx));
    panPxRef.current = clamped;

    const el = trackWrapperRef.current;
    if (el) {
      el.style.transform = `translate3d(${clamped}px, 0, 0)`;
    }
    setPanRatio(maxPan > 1 ? clamped / maxPan : 0);
  }, []);

  const recomputePanBounds = useCallback(() => {
    const viewport = stageViewportRef.current;
    const track = trackWrapperRef.current;
    if (!viewport || !track) return;
    const overflow = Math.max(40, (track.offsetWidth - viewport.clientWidth) / 2);
    maxPanPxRef.current = overflow;
    applyTransform(Math.max(-overflow, Math.min(overflow, panPxRef.current)));
  }, [applyTransform]);

  useEffect(() => {
    recomputePanBounds();
    const ro = new ResizeObserver(recomputePanBounds);
    if (stageViewportRef.current) ro.observe(stageViewportRef.current);
    return () => ro.disconnect();
  }, [recomputePanBounds]);

  // Preload first room photo right after window load so Hero LCP gets 100% initial bandwidth
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const runPreload = () => {
      const isMob = window.innerWidth < 768;
      const firstImg = new Image();
      firstImg.src = isMob
        ? APARTMENT_TOUR_ROOMS[0].photoMobile
        : APARTMENT_TOUR_ROOMS[0].photoDesktop;
    };
    if (document.readyState === 'complete') {
      const id = window.setTimeout(runPreload, 400);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('load', runPreload, { once: true });
    return () => window.removeEventListener('load', runPreload);
  }, []);

  useEffect(() => {
    if (!hasMountedRoomRef.current) {
      hasMountedRoomRef.current = true;
      return;
    }
    const thumb = thumbButtonRefs.current[activeRoomId];
    const strip = thumb?.parentElement;
    if (thumb && strip) {
      const targetLeft = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeRoomId]);

  const stopInertia = useCallback(() => {
    if (inertiaRafRef.current !== null) {
      cancelAnimationFrame(inertiaRafRef.current);
      inertiaRafRef.current = null;
    }
  }, []);

  const startInertia = useCallback(() => {
    stopInertia();
    const step = () => {
      if (Math.abs(velocityRef.current) < 0.25) {
        velocityRef.current = 0;
        inertiaRafRef.current = null;
        return;
      }
      const next = panPxRef.current + velocityRef.current;
      if (Math.abs(next) >= maxPanPxRef.current) {
        applyTransform(next);
        velocityRef.current = 0;
        inertiaRafRef.current = null;
        return;
      }
      applyTransform(next);
      velocityRef.current *= 0.91;
      inertiaRafRef.current = requestAnimationFrame(step);
    };
    inertiaRafRef.current = requestAnimationFrame(step);
  }, [applyTransform, stopInertia]);

  useEffect(() => () => stopInertia(), [stopInertia]);

  const navigateToRoom = useCallback(
    (targetId: RoomId) => {
      if (targetId === activeRoomId) return;
      stopInertia();
      velocityRef.current = 0;
      setIsTransitioning(true);
      setActiveRoomId(targetId);
      applyTransform(0);
      gyroBaseGammaRef.current = null;
      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 280);
    },
    [activeRoomId, applyTransform, stopInertia]
  );

  const stepRoom = useCallback(
    (dir: 'prev' | 'next') => {
      const len = APARTMENT_TOUR_ROOMS.length;
      const nextIdx =
        dir === 'next' ? (activeIndex + 1) % len : (activeIndex - 1 + len) % len;
      navigateToRoom(APARTMENT_TOUR_ROOMS[nextIdx].id);
    },
    [activeIndex, navigateToRoom]
  );

  // Desktop keyboard Left / Right arrow support when interacting inside tour section
  const handleContainerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepRoom('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepRoom('prev');
    }
  };

  // Pointer drag / swipe with vertical scroll safety (touch-action: pan-y)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    stopInertia();
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragLockedAxisRef.current = 'none';
    velocityRef.current = 0;
    startPointerXRef.current = e.clientX;
    startPointerYRef.current = e.clientY;
    lastPointerXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dxTotal = e.clientX - startPointerXRef.current;
    const dyTotal = e.clientY - startPointerYRef.current;

    if (dragLockedAxisRef.current === 'none') {
      if (Math.abs(dyTotal) > 8 && Math.abs(dyTotal) > Math.abs(dxTotal)) {
        dragLockedAxisRef.current = 'vertical';
        isDraggingRef.current = false;
        return;
      }
      if (Math.abs(dxTotal) > 6 && Math.abs(dxTotal) >= Math.abs(dyTotal)) {
        dragLockedAxisRef.current = 'horizontal';
        didDragRef.current = true;
      } else {
        return;
      }
    }

    if (dragLockedAxisRef.current === 'horizontal') {
      const dx = e.clientX - lastPointerXRef.current;
      const now = performance.now();
      const dt = Math.max(1, now - lastMoveTimeRef.current);
      velocityRef.current = (dx / dt) * 16;
      applyTransform(panPxRef.current + dx);
      lastPointerXRef.current = e.clientX;
      lastMoveTimeRef.current = now;
    }
  };

  const handlePointerUpOrCancel = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragLockedAxisRef.current === 'horizontal') {
      startInertia();
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }
  };

  // Mobile Gyroscope (iOS 13+ permission compliant)
  useEffect(() => {
    if (!gyroEnabled) return;

    const handleOrientation = (ev: DeviceOrientationEvent) => {
      if (typeof ev.gamma !== 'number') return;
      if (gyroBaseGammaRef.current === null) {
        gyroBaseGammaRef.current = ev.gamma;
      }
      const deltaGamma = ev.gamma - gyroBaseGammaRef.current;
      const normalized = Math.max(-1, Math.min(1, -deltaGamma / 28));
      const targetPx = normalized * maxPanPxRef.current;
      const smoothed = panPxRef.current + (targetPx - panPxRef.current) * 0.22;
      applyTransform(smoothed);
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation, true);
  }, [gyroEnabled, applyTransform]);

  const handleToggleGyro = async () => {
    if (gyroEnabled) {
      setGyroEnabled(false);
      setGyroNotice(null);
      return;
    }

    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setGyroNotice('Capteur d’orientation non détecté sur cet appareil.');
      return;
    }

    type IOSDeviceOrientation = typeof DeviceOrientationEvent & {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    const devOrient = window.DeviceOrientationEvent as IOSDeviceOrientation;
    if (typeof devOrient.requestPermission === 'function') {
      try {
        const res = await devOrient.requestPermission();
        if (res !== 'granted') {
          setGyroNotice('Autorisation du capteur refusée sur iOS.');
          return;
        }
      } catch {
        setGyroNotice('Impossible d’activer le gyroscope sur ce navigateur.');
        return;
      }
    }

    gyroBaseGammaRef.current = null;
    setGyroNotice(null);
    setGyroEnabled(true);
  };

  return (
    <section
      id="visite-photo"
      aria-labelledby="visite-photo-heading"
      onKeyDown={handleContainerKeyDown}
      tabIndex={0}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 scroll-mt-24 focus:outline-none"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-dark-900/12 dark:border-cream-100/15 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-terracotta-500 dark:text-terracotta-400">
            Visite Photo Interactive • 7 Pièces d&apos;un Même Appartement
          </p>
          <h2
            id="visite-photo-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-dark-900 dark:text-cream-100 leading-[1.12] tracking-tight"
          >
            Parcourez Chaque Pièce en Vue Réelle
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Glissez latéralement dans l&apos;image pour inspecter les volumes, cliquez sur les points
            de passage pour changer de pièce ou basculez entre lumière du jour et ambiance soir.
          </p>
        </div>

        {/* Lighting & Mobile Gyro Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsNightMode((prev) => !prev)}
            aria-pressed={isNightMode}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-colors ${
              isNightMode
                ? 'bg-dark-900 text-cream-100 border-terracotta-400'
                : 'bg-white dark:bg-dark-800 text-dark-900 dark:text-cream-100 border-dark-900/15 dark:border-cream-100/15 hover:border-terracotta-500'
            }`}
          >
            {isNightMode ? (
              <>
                <Sun className="w-4 h-4 text-terracotta-400" />
                <span>Lumière Jour</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400" />
                <span>Ambiance Soir</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleToggleGyro}
            aria-pressed={gyroEnabled}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-colors ${
              gyroEnabled
                ? 'bg-terracotta-500 text-white border-terracotta-500'
                : 'bg-white dark:bg-dark-800 text-dark-900 dark:text-cream-100 border-dark-900/15 dark:border-cream-100/15 hover:border-terracotta-500'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{gyroEnabled ? 'Gyroscope Actif' : 'Gyroscope'}</span>
          </button>
        </div>
      </div>

      {gyroNotice && (
        <p role="status" className="text-xs text-terracotta-500 dark:text-terracotta-400 font-medium">
          {gyroNotice}
        </p>
      )}

      {/* Main Panoramic Stage + Short Room Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left 8 Cols: Pannable Photo Stage + Bottom Thumbnails */}
        <div className="lg:col-span-8 flex flex-col gap-3">
          <div
            ref={stageViewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUpOrCancel}
            onPointerCancel={handlePointerUpOrCancel}
            className="relative w-full h-[270px] sm:h-[420px] lg:h-[500px] rounded-2xl overflow-hidden border border-dark-900/15 dark:border-cream-100/15 bg-dark-950 select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Wider Centered Panoramic Wrapper so BOTH Mobile & Desktop pan seamlessly */}
            <div
              ref={trackWrapperRef}
              style={{ transform: 'translate3d(0px, 0, 0)' }}
              className={`relative h-full w-[154%] sm:w-[130%] lg:w-[122%] left-[-27%] sm:left-[-15%] lg:left-[-11%] will-change-transform transition-opacity duration-300 ${
                isTransitioning ? 'scale-[1.03] opacity-90' : 'scale-100 opacity-100'
              }`}
            >
              <picture className="block w-full h-full pointer-events-none">
                <source media="(max-width: 767px)" srcSet={activeRoom.photoMobile} type="image/webp" />
                <img
                  key={activeRoom.id}
                  src={activeRoom.photoDesktop}
                  alt={activeRoom.photoAlt}
                  loading={activeRoom.isFirstPriority ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  style={{
                    filter: isNightMode
                      ? 'brightness(0.74) contrast(1.09) saturate(0.92)'
                      : 'brightness(1) contrast(1)',
                  }}
                  className="w-full h-full object-cover object-center transition-[filter,transform] duration-300 ease-out"
                />
              </picture>

              {/* Subtle architectural evening ambient scrim (no violet, no blur, no glow) */}
              {isNightMode && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none bg-dark-950/25 mix-blend-multiply"
                />
              )}

              {/* Clickable In-Photo Passage Hotspots */}
              {activeRoom.hotspots.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    if (didDragRef.current) return;
                    navigateToRoom(spot.targetRoomId);
                  }}
                  aria-label={`Passage ${spot.shortTag} : ${spot.label}`}
                  style={{
                    left: `${spot.xPercent}%`,
                    top: `${spot.yPercent}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className="absolute z-10 min-w-[44px] min-h-[44px] flex items-center justify-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-400 rounded-full"
                >
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-dark-950/90 text-cream-100 border border-terracotta-400/80 group-hover:bg-terracotta-500 group-hover:border-white group-hover:text-white text-[11px] font-semibold whitespace-nowrap transition-colors">
                    <span className="w-4 h-4 rounded bg-terracotta-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0 group-hover:bg-dark-950">
                      {idx + 1}
                    </span>
                    <span>{spot.shortTag}</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Top Left discrete room step + Top Right Prev/Next Buttons (>= 44px) */}
            <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
              <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-950/90 border border-cream-100/15 text-xs font-semibold text-cream-100">
                <span className="text-terracotta-400 font-bold">
                  {activeRoom.stepNumber} / 0{APARTMENT_TOUR_ROOMS.length}
                </span>
                <span>•</span>
                <span>{activeRoom.shortLabel}</span>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepRoom('prev')}
                  aria-label="Pièce précédente"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-dark-950/90 border border-cream-100/20 text-cream-100 hover:border-terracotta-400 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepRoom('next')}
                  aria-label="Pièce suivante"
                  className="min-w-[44px] min-h-[44px] rounded-xl bg-dark-950/90 border border-cream-100/20 text-cream-100 hover:border-terracotta-400 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Bottom Panoramic Position Bar & Quick Pan Stepper */}
            <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-3 pointer-events-none">
              <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-950/90 border border-cream-100/15 text-[11px] font-medium text-cream-200 whitespace-nowrap">
                <MoveHorizontal className="w-3.5 h-3.5 text-terracotta-400 shrink-0" />
                <span className="sm:hidden">Glisser</span>
                <span className="hidden sm:inline">Glisser pour explorer</span>
              </div>

              {/* Pan Bar Indicator + Left/Right Click Stepper */}
              <div className="pointer-events-auto flex items-center gap-2 bg-dark-950/90 border border-cream-100/15 rounded-lg px-2 py-1">
                <button
                  type="button"
                  onClick={() => applyTransform(panPxRef.current + 90)}
                  aria-label="Pivoter vers la gauche dans la photo"
                  className="min-w-[32px] min-h-[32px] text-cream-100 hover:text-terracotta-400 flex items-center justify-center"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <div className="w-16 h-1.5 rounded-full bg-dark-700 overflow-hidden">
                  <div
                    style={{
                      transform: `translateX(${panRatio * 22}px)`,
                    }}
                    className="w-7 h-full rounded-full bg-terracotta-400 mx-auto transition-transform duration-75"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => applyTransform(panPxRef.current - 90)}
                  aria-label="Pivoter vers la droite dans la photo"
                  className="min-w-[32px] min-h-[32px] text-cream-100 hover:text-terracotta-400 flex items-center justify-center"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Thumbnail Strip (Rooms 01–07) */}
          <div
            role="tablist"
            aria-label="Sélection des pièces par miniatures"
            className="flex items-center gap-2.5 overflow-x-auto scrollbar-none pb-1"
          >
            {APARTMENT_TOUR_ROOMS.map((room) => {
              const selected = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  ref={(el) => {
                    thumbButtonRefs.current[room.id] = el;
                  }}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => navigateToRoom(room.id)}
                  className={`group shrink-0 w-36 sm:w-40 min-h-[44px] rounded-xl overflow-hidden border text-left transition-colors ${
                    selected
                      ? 'border-terracotta-500 ring-1 ring-terracotta-500 bg-dark-900'
                      : 'border-dark-900/12 dark:border-cream-100/15 bg-white dark:bg-dark-800 hover:border-terracotta-400'
                  }`}
                >
                  <div className="relative h-16 sm:h-[70px] w-full overflow-hidden bg-dark-900">
                    <picture className="block w-full h-full">
                      <source media="(max-width: 767px)" srcSet={room.photoMobile} type="image/webp" />
                      <img
                        src={room.photoDesktop}
                        alt={room.label}
                        loading={room.isFirstPriority ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </picture>
                    <span
                      className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        selected
                          ? 'bg-terracotta-500 text-white'
                          : 'bg-dark-950/85 text-cream-100'
                      }`}
                    >
                      {room.stepNumber}
                    </span>
                  </div>
                  <div className="px-2.5 py-1.5 flex items-center justify-between gap-1">
                    <span
                      className={`text-xs font-semibold truncate ${
                        selected ? 'text-white' : 'text-dark-900 dark:text-cream-100'
                      }`}
                    >
                      {room.shortLabel}
                    </span>
                    <span
                      className={`text-[11px] shrink-0 ${
                        selected ? 'text-terracotta-400' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {room.areaM2} m²
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 4 Cols: Compact Room Architectural Info & Passage Shortcuts */}
        <aside className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-white dark:bg-dark-800 border border-dark-900/12 dark:border-cream-100/15 p-5 sm:p-6 space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-terracotta-500 dark:text-terracotta-400">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                {activeRoom.orientation}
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

            <div className="flex flex-wrap gap-1.5">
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

          {/* Clickable Passage Shortcuts matching in-photo hotspots */}
          <div className="space-y-2.5 pt-4 border-t border-dark-900/10 dark:border-cream-100/12">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Passages Depuis cette Pièce
            </p>
            <div className="space-y-1.5">
              {activeRoom.hotspots.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => navigateToRoom(spot.targetRoomId)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left flex items-center justify-between gap-2 text-xs font-semibold bg-cream-100 dark:bg-dark-900 hover:border-terracotta-500 border border-dark-900/10 dark:border-cream-100/12 text-dark-900 dark:text-cream-100 transition-colors"
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <span className="w-5 h-5 rounded-md bg-terracotta-500/15 text-terracotta-600 dark:text-terracotta-400 text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate">{spot.label}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-terracotta-500 dark:text-terracotta-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
              Source : {activeRoom.sourceCredit}
            </p>
            <div className="flex flex-col gap-2">
              <Link
                href="/biens/prop-02"
                className="min-h-[46px] w-full px-5 py-2.5 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>Fiche Complète de l&apos;Appartement</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="min-h-[46px] w-full px-5 py-2.5 rounded-xl bg-cream-200 dark:bg-dark-700 hover:bg-cream-300 dark:hover:bg-dark-600 text-dark-900 dark:text-cream-100 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>Prendre Contact (Démo)</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
