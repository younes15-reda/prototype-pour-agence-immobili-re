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
} from 'lucide-react';

interface InteractiveApartment3DProps {
  activeRoom: RoomTourStep;
  activePoi: PointOfInterest3D | null;
  viewMode: ViewMode3D;
  isNightMode: boolean;
  onSelectRoom: (roomId: RoomTourStep['id']) => void;
  onSelectPoi: (poi: PointOfInterest3D) => void;
  onChangeViewMode: (mode: ViewMode3D) => void;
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
  isNightMode,
  onSelectRoom,
  onSelectPoi,
  onChangeViewMode,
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
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    explodeTargetRef.current = viewMode === 'facade' ? 0 : 1;
    planModeRef.current = viewMode === 'plan';
  }, [viewMode]);

  useEffect(() => {
    nightTargetRef.current = isNightMode ? 1 : 0;
  }, [isNightMode]);

  useEffect(() => {
    const host = canvasHostRef.current;
    const isPortrait = host ? host.clientWidth < host.clientHeight : window.innerWidth < 768;

    if (viewMode === 'plan') {
      targetCameraPosRef.current.set(0, isPortrait ? 17.5 : 13.5, isPortrait ? 5.2 : 4.2);
      targetLookAtRef.current.set(0, 0.3, 0.15);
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
    renderer.toneMappingExposure = 1.05;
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
      'Maquette 3D interactive de l’appartement penthouse El Bahia Prestige avec vue éclatée, mode jour et nuit, et points d’intérêt'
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
    controls.enableZoom = false; // Never hijack mouse-wheel scroll
    controls.minDistance = 4.2;
    controls.maxDistance = 19.5;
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
          if (isInView && !document.hidden) startLoop();
          else stopLoop();
        });
      },
      { threshold: 0.02 }
    );
    io.observe(host);

    const handleVisibility = () => {
      if (document.hidden) stopLoop();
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

        if (projVec.z > 1) {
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
      if (!isInView || document.hidden) {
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
      if (rafId === null) {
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

    rig.updateExplode(explodeCurrent, planModeRef.current);
    rig.updateLighting(nightCurrent, 0);
    controls.update();
    renderer.render(scene, camera);
    projectPOIs();
    setIsLoaded(true);
    startLoop();

    return () => {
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
    const nextDist = THREE.MathUtils.clamp(offset.length() * factor, 4.2, 19.5);
    offset.setLength(nextDist);
    cam.position.copy(ctrl.target).add(offset);
    ctrl.update();
  }, []);

  const handleReset = useCallback(() => {
    onChangeViewMode('facade');
    onSelectRoom('overview');
  }, [onChangeViewMode, onSelectRoom]);

  // ── WebGL Unavailable Fallback ─────────────────────────────────────────────
  if (webglUnavailable) {
    return (
      <div
        className={`relative w-full h-[400px] sm:h-[520px] lg:h-[600px] rounded-3xl overflow-hidden border transition-colors duration-300 flex flex-col justify-between p-5 sm:p-6 ${
          isNightMode
            ? 'bg-dark-900 border-cream-100/15 text-cream-100'
            : 'bg-cream-100 border-dark-900/15 text-dark-900'
        }`}
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gold-500 text-white">
            Plan Architectural Interactif (Repli 2D)
          </span>
          <button
            type="button"
            onClick={onToggleNight}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-cream-100/20 bg-dark-800 text-cream-100 text-xs font-semibold flex items-center gap-2"
          >
            {isNightMode ? <Sun className="w-4 h-4 text-gold-400" /> : <Moon className="w-4 h-4 text-gold-400" />}
            <span>{isNightMode ? 'Jour' : 'Nuit'}</span>
          </button>
        </div>

        <div className="relative flex-1 flex items-center justify-center my-4">
          <svg
            viewBox="0 0 640 340"
            className="w-full h-full max-h-[340px]"
            role="img"
            aria-label="Plan architectural de l'appartement penthouse"
          >
            <rect
              x="40"
              y="24"
              width="560"
              height="292"
              rx="14"
              fill={isNightMode ? '#172C28' : '#FFFFFF'}
              stroke={isNightMode ? '#E86F52' : '#B8432B'}
              strokeWidth="2"
            />
            <rect
              x="56"
              y="40"
              width="250"
              height="112"
              rx="8"
              fill={activeRoom.id === 'kitchen' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="76" y="98" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="14" fontWeight="700">
              Cuisine &amp; Îlot (34 m²)
            </text>
            <rect
              x="56"
              y="162"
              width="250"
              height="74"
              rx="8"
              fill={activeRoom.id === 'suite' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="76" y="204" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="14" fontWeight="700">
              Suite Parentale (46 m²)
            </text>
            <rect
              x="318"
              y="40"
              width="266"
              height="196"
              rx="8"
              fill={activeRoom.id === 'living' ? 'rgba(184,67,43,0.22)' : 'transparent'}
              stroke="#B8432B"
              strokeDasharray="4 4"
            />
            <text x="348" y="140" fill={isNightMode ? '#F7F6F2' : '#0F1F1C'} fontSize="15" fontWeight="700">
              Salon Panoramique (68 m²)
            </text>
            <rect
              x="56"
              y="246"
              width="528"
              height="56"
              rx="8"
              fill={activeRoom.id === 'terrace' ? 'rgba(45,212,191,0.25)' : 'rgba(25,120,112,0.16)'}
              stroke="#2DD4BF"
            />
            <text x="190" y="279" fill={isNightMode ? '#99F6E4' : '#0F1F1C'} fontSize="14" fontWeight="700">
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
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1.5 border transition-colors ${
                activePoi?.id === poi.id
                  ? 'bg-gold-500 text-white border-gold-500'
                  : 'bg-dark-800 text-cream-100 border-cream-100/20'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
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
      className="relative w-full h-[min(400px,74dvh)] sm:h-[min(520px,76dvh)] lg:h-[600px] rounded-3xl overflow-hidden border border-dark-900/12 dark:border-cream-100/15 shadow-luxury dark:shadow-luxury-dark bg-dark-900 select-none"
    >
      {/* Loading Overlay */}
      {!isLoaded && (
        <div
          aria-live="polite"
          className="absolute inset-0 z-30 bg-dark-900 flex flex-col items-center justify-center gap-4 p-6 text-center"
        >
          <div className="w-11 h-11 rounded-2xl border-2 border-gold-400/35 border-t-gold-400 animate-spin" />
          <div>
            <p className="font-serif text-lg font-bold text-cream-100">
              Modélisation Architecturale 3D
            </p>
            <p className="text-xs text-gold-400 uppercase tracking-widest mt-1">
              Penthouse Signature • Canastel
            </p>
          </div>
        </div>
      )}

      {/* WebGL Canvas Host */}
      <div
        ref={canvasHostRef}
        className={`w-full h-full ${
          isTouchDevice && !touchOrbitEnabled
            ? 'pointer-events-none touch-pan-y'
            : 'pointer-events-auto touch-none cursor-grab active:cursor-grabbing'
        }`}
      />

      {/* Projected 3D Clickable Points of Interest */}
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
              className="absolute top-0 left-0 min-w-[44px] min-h-[44px] flex items-center justify-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-full"
              style={{ opacity: 0, transition: 'opacity 0.25s ease' }}
            >
              <span
                className={`relative flex items-center justify-center w-8 h-8 rounded-full text-[11px] font-bold shadow-lg border transition-transform duration-300 ${
                  isSelected
                    ? 'bg-gold-500 text-white border-white scale-115'
                    : 'bg-dark-900/95 text-cream-100 border-gold-400 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-white'
                }`}
              >
                {poi.number}
              </span>
            </button>
          );
        })}
      </div>

      {/* Top Overlay: View Mode Controls */}
      <div className="absolute top-3 left-3 right-3 sm:right-auto z-20 flex flex-wrap items-center justify-between sm:justify-start gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center p-1 rounded-2xl bg-dark-900/95 border border-cream-100/18 shadow-lg">
          {(
            [
              { id: 'facade', label: 'Façade', icon: Box },
              { id: 'exploded', label: 'Éclatée', icon: Layers },
              { id: 'plan', label: 'Plan 3D', icon: Compass },
            ] as const
          ).map((mode) => {
            const Icon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onChangeViewMode(mode.id)}
                className={`min-h-[44px] px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-gold-500 text-white'
                    : 'text-cream-100 hover:text-gold-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleNight}
          aria-label={isNightMode ? 'Passer en lumière du jour' : 'Passer en éclairage nocturne'}
          className="pointer-events-auto min-h-[44px] px-3.5 py-2 rounded-2xl bg-dark-900/95 border border-cream-100/18 text-cream-100 hover:border-gold-400 text-xs font-semibold flex items-center gap-2 shadow-lg transition-colors"
        >
          {isNightMode ? (
            <>
              <Sun className="w-4 h-4 text-gold-400" />
              <span className="hidden sm:inline">Lumière Jour</span>
              <span className="sm:hidden">Jour</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-gold-400" />
              <span className="hidden sm:inline">Mode Nuit</span>
              <span className="sm:hidden">Nuit</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Bar: Mobile Scroll-Safe Orbit Toggle + Zoom Buttons */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
        {isTouchDevice ? (
          <button
            type="button"
            onClick={() => setTouchOrbitEnabled((prev) => !prev)}
            className={`pointer-events-auto min-h-[44px] px-3.5 py-2 rounded-2xl border text-xs font-semibold flex items-center gap-2 shadow-lg transition-colors ${
              touchOrbitEnabled
                ? 'bg-gold-500 text-white border-white/50'
                : 'bg-dark-900/95 text-cream-100 border-cream-100/20'
            }`}
          >
            {touchOrbitEnabled ? (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>Défiler la page</span>
              </>
            ) : (
              <>
                <Hand className="w-3.5 h-3.5 text-gold-400" />
                <span>Pivoter en 3D</span>
              </>
            )}
          </button>
        ) : (
          <div className="pointer-events-auto hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-dark-900/90 border border-cream-100/15 text-[11px] text-cream-200">
            <Hand className="w-3.5 h-3.5 text-gold-400" />
            <span>Glisser pour pivoter • Points 01–05 cliquables</span>
          </div>
        )}

        <div className="pointer-events-auto flex items-center gap-1 bg-dark-900/95 border border-cream-100/18 rounded-2xl p-1 shadow-lg ml-auto">
          <button
            type="button"
            onClick={() => handleZoom('in')}
            aria-label="Zoomer sur la maquette 3D"
            className="min-w-[44px] min-h-[44px] rounded-xl text-cream-100 hover:bg-dark-700 hover:text-gold-400 flex items-center justify-center transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom('out')}
            aria-label="Dézoomer la maquette 3D"
            className="min-w-[44px] min-h-[44px] rounded-xl text-cream-100 hover:bg-dark-700 hover:text-gold-400 flex items-center justify-center transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Réinitialiser la vue 3D"
            className="min-w-[44px] min-h-[44px] rounded-xl text-cream-100 hover:bg-dark-700 hover:text-gold-400 flex items-center justify-center transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
