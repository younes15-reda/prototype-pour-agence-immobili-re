'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildLuxuryResidence, LuxuryResidenceRig } from './buildLuxuryResidence';
import {
  POINTS_OF_INTEREST_3D,
  RoomTourStep,
  PointOfInterest3D,
  ViewMode3D,
  SimulatorDisplayMode,
} from '@/data/apartment3d';
import {
  Sun,
  Moon,
  Layers,
  Box,
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Hand,
  Lock,
  MapPin,
  Camera,
} from 'lucide-react';

interface InteractiveApartment3DProps {
  activeRoom: RoomTourStep;
  activePoi: PointOfInterest3D | null;
  viewMode: ViewMode3D;
  displayMode: SimulatorDisplayMode;
  isNightMode: boolean;
  onSelectRoom: (roomId: RoomTourStep['id']) => void;
  onSelectPoi: (poi: PointOfInterest3D) => void;
  onChangeViewMode: (mode: ViewMode3D) => void;
  onChangeDisplayMode: (mode: SimulatorDisplayMode) => void;
  onToggleNight: () => void;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const InteractiveApartment3D: React.FC<InteractiveApartment3DProps> = ({
  activeRoom,
  activePoi,
  viewMode,
  displayMode,
  isNightMode,
  onSelectRoom,
  onSelectPoi,
  onChangeViewMode,
  onChangeDisplayMode,
  onToggleNight,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const poiDomRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [isLoaded, setIsLoaded] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState(false);

  const targetCameraPosRef = useRef(new THREE.Vector3(...activeRoom.cameraPosDesktop));
  const targetLookAtRef = useRef(new THREE.Vector3(...activeRoom.target));
  const flyTransitionActiveRef = useRef(false);
  const explodeTargetRef = useRef(viewMode === 'facade' ? 0 : 1);
  const planModeRef = useRef(viewMode === 'plan');
  const nightTargetRef = useRef(isNightMode ? 1 : 0);
  const pausedByPhotoRef = useRef(displayMode === 'photo');
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const reducedMotionRef = useRef(false);
  const resumeLoopFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    explodeTargetRef.current = viewMode === 'facade' ? 0 : 1;
    planModeRef.current = viewMode === 'plan';
  }, [viewMode]);

  useEffect(() => {
    nightTargetRef.current = isNightMode ? 1 : 0;
  }, [isNightMode]);

  useEffect(() => {
    pausedByPhotoRef.current = displayMode === 'photo';
    if (displayMode === '3d') {
      resumeLoopFnRef.current?.();
    }
  }, [displayMode]);

  useEffect(() => {
    const host = canvasHostRef.current;
    const isPortrait = host ? host.clientWidth < host.clientHeight : window.innerWidth < 768;

    if (viewMode === 'plan') {
      targetCameraPosRef.current.set(-0.5, isPortrait ? 18.2 : 14.2, isPortrait ? 5.2 : 4.2);
      targetLookAtRef.current.set(-0.5, 0.3, 0.15);
      flyTransitionActiveRef.current = true;
      return;
    }

    if (activePoi) {
      const pos = isPortrait ? activePoi.cameraPosMobile : activePoi.cameraPosDesktop;
      targetCameraPosRef.current.set(...pos);
      targetLookAtRef.current.set(...activePoi.target);
      flyTransitionActiveRef.current = true;
      return;
    }

    const pos = isPortrait ? activeRoom.cameraPosMobile : activeRoom.cameraPosDesktop;
    targetCameraPosRef.current.set(...pos);
    targetLookAtRef.current.set(...activeRoom.target);
    flyTransitionActiveRef.current = true;
  }, [activeRoom, activePoi, viewMode]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.enabled = isTouchDevice ? touchOrbitEnabled : true;
  }, [isTouchDevice, touchOrbitEnabled]);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(coarse);
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );
    const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

    if (!detectWebGLSupport() || saveData || lowCores) {
      setWebglUnavailable(true);
      setIsLoaded(true);
      return;
    }

    const isMobile = window.innerWidth < 768 || coarse;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      setIsLoaded(true);
      return;
    }

    const maxDpr = isMobile ? 1.5 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    if (!isMobile) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
    }

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute(
      'aria-label',
      'Maquette 3D interactive de l’appartement penthouse avec vue éclatée, mode jour et nuit, et points d’intérêt'
    );
    host.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(nightTargetRef.current > 0.5 ? 0x091614 : 0xe6ecea);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    cameraRef.current = camera;

    const initialPortrait = host.clientWidth < host.clientHeight;
    const initPos = initialPortrait ? activeRoom.cameraPosMobile : activeRoom.cameraPosDesktop;
    camera.position.set(...initPos);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...activeRoom.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 20.5;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = 0.15;
    controls.enabled = !coarse;
    controlsRef.current = controls;

    const cancelFly = () => {
      flyTransitionActiveRef.current = false;
    };
    controls.addEventListener('start', cancelFly);

    const updateSize = () => {
      const w = canvas.clientWidth || host.clientWidth || 1;
      const h = canvas.clientHeight || host.clientHeight || 1;
      const aspect = w / h;
      renderer.setSize(w, h, false);
      camera.fov = aspect < 1 ? 48 : 38;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const rig: LuxuryResidenceRig = buildLuxuryResidence(scene, { isMobile });

    let explodeCurrent = explodeTargetRef.current;
    let nightCurrent = nightTargetRef.current;
    let isInView = true;
    let rafId: number | null = null;
    let startTimeMs = performance.now();
    const projVec = new THREE.Vector3();

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInView = entry.isIntersecting;
          if (isInView && !document.hidden && !pausedByPhotoRef.current) startLoop();
          else stopLoop();
        });
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    const handleVisibility = () => {
      if (document.hidden || pausedByPhotoRef.current) stopLoop();
      else if (isInView) startLoop();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const projectPOIs = () => {
      const w = canvas.clientWidth || host.clientWidth;
      const h = canvas.clientHeight || host.clientHeight;
      if (!w || !h) return;

      for (const poi of POINTS_OF_INTEREST_3D) {
        const el = poiDomRefs.current[poi.id];
        if (!el) continue;

        let yOffset = 0;
        if (poi.id === 'poi-pergola') {
          yOffset = explodeCurrent * 3.45;
        }
        projVec.set(poi.position[0], poi.position[1] + yOffset, poi.position[2]);
        projVec.project(camera);

        if (projVec.z > 1 || (planModeRef.current && poi.id === 'poi-pergola')) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const x = (projVec.x * 0.5 + 0.5) * w;
        const y = (-projVec.y * 0.5 + 0.5) * h;
        const outOfBounds = x < 24 || x > w - 24 || y < 24 || y > h - 24;

        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        el.style.opacity = outOfBounds ? '0.2' : '1';
        el.style.pointerEvents = outOfBounds ? 'none' : 'auto';
      }
    };

    const renderFrame = () => {
      if (!isInView || document.hidden || pausedByPhotoRef.current) {
        rafId = null;
        return;
      }

      const elapsed = (performance.now() - startTimeMs) * 0.001;
      const instant = reducedMotionRef.current;

      const stepFactor = instant ? 1 : 0.08;
      explodeCurrent += (explodeTargetRef.current - explodeCurrent) * stepFactor;
      nightCurrent += (nightTargetRef.current - nightCurrent) * stepFactor;

      rig.updateExplode(explodeCurrent, planModeRef.current);
      rig.updateLighting(nightCurrent, elapsed);

      if (flyTransitionActiveRef.current) {
        const flyAmt = instant ? 1 : 0.075;
        camera.position.lerp(targetCameraPosRef.current, flyAmt);
        controls.target.lerp(targetLookAtRef.current, flyAmt);

        if (
          camera.position.distanceTo(targetCameraPosRef.current) < 0.04 &&
          controls.target.distanceTo(targetLookAtRef.current) < 0.04
        ) {
          camera.position.copy(targetCameraPosRef.current);
          controls.target.copy(targetLookAtRef.current);
          flyTransitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
      projectPOIs();

      rafId = requestAnimationFrame(renderFrame);
    };

    function startLoop() {
      if (rafId === null && !pausedByPhotoRef.current) {
        startTimeMs = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resumeLoopFnRef.current = startLoop;

    rig.updateExplode(explodeCurrent, planModeRef.current);
    rig.updateLighting(nightCurrent, 0);
    controls.update();
    renderer.render(scene, camera);
    projectPOIs();
    setIsLoaded(true);
    if (!pausedByPhotoRef.current) {
      startLoop();
    }

    return () => {
      resumeLoopFnRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      controls.removeEventListener('start', cancelFly);
      controls.dispose();
      rig.dispose();
      renderer.dispose();
      if (canvas.parentNode === host) {
        host.removeChild(canvas);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleZoom = useCallback((direction: 'in' | 'out') => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    flyTransitionActiveRef.current = false;

    const offset = cam.position.clone().sub(ctrl.target);
    const factor = direction === 'in' ? 0.82 : 1.22;
    const nextDist = THREE.MathUtils.clamp(offset.length() * factor, 4.2, 20.5);
    offset.setLength(nextDist);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
  }, []);

  const handleReset = useCallback(() => {
    onChangeViewMode('facade');
    onSelectRoom('overview');
  }, [onChangeViewMode, onSelectRoom]);

  // ── WebGL Unavailable Fallback ─────────────────────────────────────────────
  if (webglUnavailable && displayMode === '3d') {
    return (
      <div
        className={`relative w-full h-[400px] sm:h-[520px] lg:h-[600px] rounded-2xl overflow-hidden border transition-colors duration-300 flex flex-col justify-between p-5 sm:p-6 ${
          isNightMode
            ? 'bg-dark-900 border-cream-100/15 text-cream-100'
            : 'bg-cream-100 border-dark-900/15 text-dark-900'
        }`}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-terracotta-500 text-white">
            Plan Architectural Interactif (Vue 2D)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeDisplayMode('photo')}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-cream-100/20 bg-dark-800 text-cream-100 text-xs font-semibold flex items-center gap-2"
            >
              <Camera className="w-4 h-4 text-terracotta-400" />
              <span>Photo Réelle</span>
            </button>
            <button
              type="button"
              onClick={onToggleNight}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-cream-100/20 bg-dark-800 text-cream-100 text-xs font-semibold flex items-center gap-2"
            >
              {isNightMode ? <Sun className="w-4 h-4 text-terracotta-400" /> : <Moon className="w-4 h-4 text-terracotta-400" />}
              <span>{isNightMode ? 'Jour' : 'Nuit'}</span>
            </button>
          </div>
        </div>

        <div className="relative flex-1 flex items-center justify-center my-4">
          <svg
            viewBox="0 0 680 340"
            className="w-full h-full max-h-[340px]"
            role="img"
            aria-label="Plan architectural de l'appartement penthouse"
          >
            <rect
              x="20"
              y="24"
              width="640"
              height="292"
              rx="10"
              fill={isNightMode ? '#172C28' : '#FFFFFF'}
              stroke={isNightMode ? '#E86F52' : '#B8432B'}
              strokeWidth="2"
            />
            <rect
              x="36"
              y="40"
              width="124"
              height="196"
              rx="6"
              fill={activeRoom.id === 'bathroom' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="48" y="140" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="13" fontWeight="700">
              SDB (22 m²)
            </text>
            <rect
              x="170"
              y="40"
              width="180"
              height="104"
              rx="6"
              fill={activeRoom.id === 'kitchen' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="192" y="96" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="13" fontWeight="700">
              Cuisine &amp; Îlot (34 m²)
            </text>
            <rect
              x="170"
              y="154"
              width="180"
              height="82"
              rx="6"
              fill={activeRoom.id === 'suite' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="192" y="199" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="13" fontWeight="700">
              Suite (46 m²)
            </text>
            <rect
              x="362"
              y="40"
              width="282"
              height="196"
              rx="6"
              fill={activeRoom.id === 'living' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="415" y="140" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="14" fontWeight="700">
              Salon &amp; Séjour (68 m²)
            </text>
            <rect
              x="36"
              y="246"
              width="608"
              height="56"
              rx="6"
              fill={activeRoom.id === 'terrace' ? 'rgba(45,212,191,0.25)' : 'rgba(25,120,112,0.16)'}
              stroke="#2DD4BF"
            />
            <text x="200" y="279" fill={isNightMode ? '#99F6E4' : '#0F1F1C'} fontSize="14" fontWeight="700">
              Terrasse Teck &amp; Piscine Miroir (95 m²)
            </text>
          </svg>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {POINTS_OF_INTEREST_3D.map((poi) => (
            <button
              key={poi.id}
              type="button"
              onClick={() => onSelectPoi(poi)}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold shrink-0 flex items-center gap-1.5 border transition-colors ${
                activePoi?.id === poi.id
                  ? 'bg-terracotta-500 text-white border-terracotta-500'
                  : 'bg-dark-800 text-cream-100 border-cream-100/20'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-terracotta-400" />
              <span>{poi.title}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="relative w-full h-[min(420px,74dvh)] sm:h-[min(520px,76dvh)] lg:h-[600px] rounded-2xl overflow-hidden border border-dark-900/15 dark:border-cream-100/15 bg-dark-900 select-none"
    >
      {/* Loading Overlay */}
      {!isLoaded && displayMode === '3d' && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-30 bg-dark-900 flex flex-col items-center justify-center gap-4 p-6 text-center"
        >
          <div className="w-10 h-10 rounded-xl border-2 border-terracotta-400/35 border-t-terracotta-400 animate-spin" />
          <div>
            <p className="font-display text-lg font-bold text-cream-100">
              Initialisation de la Maquette 3D
            </p>
            <p className="text-xs text-terracotta-400 uppercase tracking-widest mt-1">
              Penthouse Canastel • 340 m²
            </p>
          </div>
        </div>
      )}

      {/* WebGL Canvas Host */}
      <div
        ref={canvasHostRef}
        aria-hidden={displayMode === 'photo'}
        className={`w-full h-full transition-opacity duration-200 ${
          displayMode === 'photo'
            ? 'opacity-0 pointer-events-none'
            : isTouchDevice && !touchOrbitEnabled
            ? 'pointer-events-none touch-pan-y'
            : 'pointer-events-auto touch-none cursor-grab active:cursor-grabbing'
        }`}
      />

      {/* Real Room Photo Layer */}
      {displayMode === 'photo' && (
        <div className="absolute inset-0 z-10 bg-dark-950">
          <picture className="block w-full h-full">
            <source media="(max-width: 767px)" srcSet={activeRoom.photoMobile} type="image/webp" />
            <img
              src={activeRoom.photoDesktop}
              alt={activeRoom.photoAlt}
              className="w-full h-full object-cover object-center"
              decoding="async"
            />
          </picture>
          <div className="
            absolute inset-x-0 bottom-0 p-4 sm:p-6 pt-12
            bg-dark-950/90 border-t border-cream-100/12
            flex flex-col sm:flex-row sm:items-end justify-between gap-2
          ">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta-400">
                {activeRoom.label} • {activeRoom.areaM2} m²
              </p>
              <p className="text-sm sm:text-base font-display font-bold text-cream-100">
                {activeRoom.headline}
              </p>
            </div>
            <p className="text-[11px] text-slate-300">{activeRoom.photoSource}</p>
          </div>
        </div>
      )}

      {/* Projected 3D Clickable Points of Interest */}
      {displayMode === '3d' && (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {POINTS_OF_INTEREST_3D.map((poi) => {
            const isSelected = activePoi?.id === poi.id;
            return (
              <button
                key={poi.id}
                ref={(el) => {
                  poiDomRefs.current[poi.id] = el;
                }}
                type="button"
                onClick={() => onSelectPoi(poi)}
                aria-label={`Point d'intérêt ${poi.number} : ${poi.title} — ${poi.metric}`}
                className="absolute top-0 left-0 min-w-[44px] min-h-[44px] flex items-center justify-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-400 rounded-full"
                style={{ opacity: 0, transition: 'opacity 0.25s ease' }}
              >
                <span
                  className={`relative flex items-center justify-center w-8 h-8 rounded-full text-[11px] font-bold border transition-transform duration-200 ${
                    isSelected
                      ? 'bg-terracotta-500 text-white border-white scale-115'
                      : 'bg-dark-900 text-cream-100 border-terracotta-400 group-hover:scale-110 group-hover:bg-terracotta-500 group-hover:text-white'
                  }`}
                >
                  {poi.number}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Top Overlay: Compact Single-Row Mode & Day/Night Toolbar */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        {displayMode === '3d' ? (
          <div className="pointer-events-auto inline-flex items-center p-0.5 sm:p-1 rounded-xl bg-dark-900/95 border border-cream-100/20 shrink-0">
            {(
              [
                { id: 'facade', label: 'Façade', mobileLabel: 'Façade', icon: Box },
                { id: 'exploded', label: 'Éclatée', mobileLabel: 'Éclatée', icon: Layers },
                { id: 'plan', label: 'Plan 3D', mobileLabel: 'Plan', icon: Compass },
              ] as const
            ).map((mode) => {
              const Icon = mode.icon;
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onChangeViewMode(mode.id)}
                  className={`min-h-[44px] px-2 sm:px-3.5 py-2 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-terracotta-500 text-white'
                      : 'text-cream-100 hover:text-terracotta-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">{mode.mobileLabel}</span>
                  <span className="hidden sm:inline">{mode.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onChangeDisplayMode('3d')}
            className="pointer-events-auto min-h-[44px] px-3.5 py-2 rounded-xl bg-dark-900/95 border border-cream-100/20 text-cream-100 hover:border-terracotta-400 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Box className="w-4 h-4 text-terracotta-400" />
            <span>Revenir à la Maquette 3D</span>
          </button>
        )}

        <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
          {displayMode === '3d' && (
            <button
              type="button"
              onClick={() => onChangeDisplayMode('photo')}
              className="hidden sm:inline-flex min-h-[44px] px-3.5 py-2 rounded-xl bg-dark-900/95 border border-cream-100/20 text-cream-100 hover:border-terracotta-400 text-xs font-semibold items-center gap-2 transition-colors"
            >
              <Camera className="w-4 h-4 text-terracotta-400" />
              <span>Photo Réelle</span>
            </button>
          )}
          {displayMode === '3d' && (
            <button
              type="button"
              onClick={onToggleNight}
              aria-label={isNightMode ? 'Passer en lumière du jour' : 'Passer en éclairage nocturne'}
              className="min-h-[44px] px-3 sm:px-3.5 py-2 rounded-xl bg-dark-900/95 border border-cream-100/20 text-cream-100 hover:border-terracotta-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              {isNightMode ? (
                <>
                  <Sun className="w-4 h-4 text-terracotta-400" />
                  <span className="hidden sm:inline">Lumière Jour</span>
                  <span className="sm:hidden">Jour</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-terracotta-400" />
                  <span className="hidden sm:inline">Mode Nuit</span>
                  <span className="sm:hidden">Nuit</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Bottom Bar (3D mode only): Mobile Scroll-Safe Orbit Toggle + Zoom Buttons */}
      {displayMode === '3d' && (
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
          {isTouchDevice ? (
            <button
              type="button"
              onClick={() => setTouchOrbitEnabled((prev) => !prev)}
              className={`pointer-events-auto min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors ${
                touchOrbitEnabled
                  ? 'bg-terracotta-500 text-white border-white/50'
                  : 'bg-dark-900 text-cream-100 border-cream-100/20'
              }`}
            >
              {touchOrbitEnabled ? (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Défiler la page</span>
                </>
              ) : (
                <>
                  <Hand className="w-3.5 h-3.5 text-terracotta-400" />
                  <span>Pivoter en 3D</span>
                </>
              )}
            </button>
          ) : (
            <div className="pointer-events-auto hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-dark-900 border border-cream-100/15 text-[11px] text-cream-200">
              <Hand className="w-3.5 h-3.5 text-terracotta-400" />
              <span>Glisser pour pivoter • Repères 01–06 cliquables</span>
            </div>
          )}

          <div className="pointer-events-auto flex items-center gap-1 bg-dark-900 border border-cream-100/20 rounded-xl p-1 ml-auto">
            <button
              type="button"
              onClick={() => handleZoom('in')}
              aria-label="Zoomer sur la maquette 3D"
              className="min-w-[44px] min-h-[44px] rounded-lg text-cream-100 hover:bg-dark-700 hover:text-terracotta-400 flex items-center justify-center transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom('out')}
              aria-label="Dézoomer la maquette 3D"
              className="min-w-[44px] min-h-[44px] rounded-lg text-cream-100 hover:bg-dark-700 hover:text-terracotta-400 flex items-center justify-center transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Réinitialiser la vue 3D"
              className="min-w-[44px] min-h-[44px] rounded-lg text-cream-100 hover:bg-dark-700 hover:text-terracotta-400 flex items-center justify-center transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
