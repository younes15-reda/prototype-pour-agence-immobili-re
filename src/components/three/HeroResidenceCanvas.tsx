'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildLuxuryResidence, LuxuryResidenceRig } from './buildLuxuryResidence';

interface HeroResidenceCanvasProps {
  isDarkTheme: boolean;
  onReady?: () => void;
}

function canUseWebGL(): boolean {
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

export const HeroResidenceCanvas: React.FC<HeroResidenceCanvasProps> = ({
  isDarkTheme,
  onReady,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const nightTargetRef = useRef<number>(isDarkTheme ? 1 : 0);

  useEffect(() => {
    nightTargetRef.current = isDarkTheme ? 1 : 0;
  }, [isDarkTheme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );
    const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

    if (!canUseWebGL() || saveData || lowCores) {
      setWebglFailed(true);
      onReady?.();
      return;
    }

    const isMobile = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      onReady?.();
      return;
    }

    const maxDpr = isMobile ? 1.4 : 1.75;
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
      'Maquette 3D architecturale du Penthouse El Bahia Prestige avec caméra cinématique au défilement'
    );
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = null; // Transparent so hero editorial gradient blends seamlessly

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);

    const updateSize = () => {
      const w = canvas.clientWidth || container.clientWidth || 1;
      const h = canvas.clientHeight || container.clientHeight || 1;
      const aspect = w / h;
      renderer.setSize(w, h, false);
      camera.fov = aspect < 1 ? 50 : 38;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const rig: LuxuryResidenceRig = buildLuxuryResidence(scene, { isMobile });
    rig.root.position.y = -0.35;

    let isVisible = true;
    let rafId: number | null = null;
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerCurrentX = 0;
    let pointerCurrentY = 0;
    let nightCurrent = nightTargetRef.current;
    let startTimeMs = performance.now();

    const handleScroll = () => {
      const heroEl = container.closest('section');
      const heroHeight = heroEl ? heroEl.offsetHeight : window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / Math.max(heroHeight * 0.9, 1), 0), 1);
      scrollTarget = progress;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!finePointer || reducedMotion) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !document.hidden) startLoop();
          else stopLoop();
        });
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const handleVisibility = () => {
      if (document.hidden) stopLoop();
      else if (isVisible) startLoop();
    };

    const renderFrame = () => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      const elapsed = (performance.now() - startTimeMs) * 0.001;

      // Smooth damped interpolation
      const lerpAmt = reducedMotion ? 1 : 0.07;
      scrollCurrent += (scrollTarget - scrollCurrent) * lerpAmt;
      pointerCurrentX += (pointerX - pointerCurrentX) * 0.05;
      pointerCurrentY += (pointerY - pointerCurrentY) * 0.05;
      nightCurrent += (nightTargetRef.current - nightCurrent) * 0.06;

      // Scroll-driven cinematic orbit + gentle architectural idle sway
      const idleDrift = reducedMotion ? 0 : Math.sin(elapsed * 0.25) * 0.14;
      const aspect = camera.aspect || 1;
      const baseDist = aspect < 1 ? 15.2 : 12.2;
      const azimuth = 0.68 + scrollCurrent * 1.15 + idleDrift + pointerCurrentX * 0.16;
      const radius = baseDist - scrollCurrent * 2.1;
      const height = (aspect < 1 ? 5.9 : 4.7) + scrollCurrent * 3.1 - pointerCurrentY * 0.45;

      camera.position.set(
        Math.sin(azimuth) * radius,
        height,
        Math.cos(azimuth) * radius
      );
      camera.lookAt(0.2, 1.05 - scrollCurrent * 0.25, 0.1);

      // Subtle architectural roof reveal as user scrolls out of Hero
      rig.updateExplode(scrollCurrent * 0.45);
      rig.updateLighting(nightCurrent, elapsed);

      renderer.render(scene, camera);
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibility);

    handleScroll();
    // Initial render before loop so screenshot/ready fires right away
    rig.updateLighting(nightCurrent, 0);
    renderer.render(scene, camera);
    onReady?.();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      rig.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [onReady]);

  if (webglFailed) {
    return (
      <div
        aria-label="Illustration architecturale de la résidence El Bahia Prestige"
        className="w-full h-full flex items-center justify-center relative overflow-hidden"
      >
        <div className="w-[82%] max-w-md aspect-[4/3] rounded-3xl border border-gold-400/30 bg-dark-800/60 backdrop-blur-md p-6 flex flex-col justify-between shadow-champagne">
          <div className="flex justify-between items-center text-[11px] uppercase tracking-widest text-gold-400 font-semibold">
            <span>Canastel • Oran</span>
            <span>Vue Architecturale</span>
          </div>
          <svg viewBox="0 0 320 180" className="w-full h-auto" aria-hidden="true">
            <polygon points="35,120 160,165 285,120 160,75" fill="#11221F" stroke="#8C5A28" strokeWidth="1.5" />
            <polygon points="45,82 160,122 275,82 160,42" fill="#19302C" fillOpacity="0.85" stroke="#D9AD77" strokeWidth="1.8" />
            <line x1="45" y1="82" x2="45" y2="115" stroke="#D9AD77" strokeWidth="1.2" />
            <line x1="160" y1="122" x2="160" y2="155" stroke="#D9AD77" strokeWidth="1.2" />
            <line x1="275" y1="82" x2="275" y2="115" stroke="#D9AD77" strokeWidth="1.2" />
            <polygon points="168,128 242,102 272,113 198,139" fill="#1D7F76" fillOpacity="0.6" stroke="#2DD4BF" strokeWidth="1" />
          </svg>
          <p className="text-xs text-slate-300">Penthouse &amp; Villa Méditerranéenne • 340 m²</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full pointer-events-none select-none touch-pan-y"
    />
  );
};
