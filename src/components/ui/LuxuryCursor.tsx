'use client';

import React, { useEffect, useRef } from 'react';

export const LuxuryCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isDesktopFine =
      window.matchMedia('(pointer: fine) and (hover: hover)').matches &&
      window.innerWidth >= 1024;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktopFine || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number | null = null;
    let visible = false;

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
        ringX = mouseX;
        ringY = mouseY;
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, select');
      if (interactive) {
        ring.classList.add('is-active');
      } else {
        ring.classList.remove('is-active');
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const handleLeave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="luxury-cursor-dot hidden lg:block opacity-0"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="luxury-cursor-ring hidden lg:block opacity-0"
      />
    </>
  );
};
