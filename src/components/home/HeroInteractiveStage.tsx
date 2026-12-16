'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const HeroResidenceCanvas = dynamic(
  () =>
    import('@/components/three/HeroResidenceCanvas').then((mod) => ({
      default: mod.HeroResidenceCanvas,
    })),
  { ssr: false }
);

export const HeroInteractiveStage: React.FC = () => {
  const [mountHero3D, setMountHero3D] = useState(false);
  const [hero3DReady, setHero3DReady] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    setIsDarkTheme(document.documentElement.classList.contains('dark'));

    const observer = new MutationObserver(() => {
      setIsDarkTheme(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const enableHero3D = () => {
      setMountHero3D(true);
      window.removeEventListener('scroll', enableHero3D);
      window.removeEventListener('pointerdown', enableHero3D);
      window.removeEventListener('mousemove', enableHero3D);
      window.removeEventListener('touchstart', enableHero3D);
    };

    window.addEventListener('scroll', enableHero3D, { passive: true, once: true });
    window.addEventListener('pointerdown', enableHero3D, { passive: true, once: true });
    window.addEventListener('mousemove', enableHero3D, { passive: true, once: true });
    window.addEventListener('touchstart', enableHero3D, { passive: true, once: true });

    const isDesktop = window.innerWidth >= 1024 && window.matchMedia('(pointer: fine)').matches;
    const timerId = isDesktop ? globalThis.setTimeout(enableHero3D, 2500) : undefined;

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', enableHero3D);
      window.removeEventListener('pointerdown', enableHero3D);
      window.removeEventListener('mousemove', enableHero3D);
      window.removeEventListener('touchstart', enableHero3D);
      if (timerId) globalThis.clearTimeout(timerId);
    };
  }, []);

  return (
    <>
      {/* SSR Hero Image remains rendered immediately underneath; 3D overlays smoothly once active */}
      <picture
        className={`absolute inset-0 block w-full h-full transition-opacity duration-500 ${
          hero3DReady ? 'opacity-20' : 'opacity-100'
        }`}
      >
        <source
          media="(max-width: 767px)"
          srcSet="/prototype-pour-agence-immobili-re/images/hero-villa-mobile.webp"
          type="image/webp"
        />
        <img
          src="/prototype-pour-agence-immobili-re/images/hero-villa.webp"
          alt="Résidence contemporaine à Canastel donnant sur la mer à Oran"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </picture>

      {mountHero3D && (
        <div
          className={`absolute inset-0 z-10 transition-opacity duration-500 ${
            hero3DReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <HeroResidenceCanvas isDarkTheme={isDarkTheme} onReady={() => setHero3DReady(true)} />
        </div>
      )}

      <div className="absolute bottom-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMountHero3D(true)}
          className="min-h-[44px] px-3.5 py-2 rounded-lg bg-dark-950/90 border border-cream-100/20 text-xs text-cream-100 flex items-center gap-2 hover:border-terracotta-400 transition-colors font-semibold"
        >
          <span>{hero3DReady ? 'Caméra 3D active au défilement' : 'Aperçu 3D interactif'}</span>
        </button>
        <span className="hidden sm:inline-block px-3 py-2 rounded-lg bg-dark-950/90 border border-cream-100/15 text-xs font-display font-bold text-terracotta-400 pointer-events-none">
          340 – 820 m²
        </span>
      </div>
    </>
  );
};
