'use client';

import React, { useState, useEffect, useRef } from 'react';

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  className?: string;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  delay = 0,
  direction = 'up',
  duration = 0.65,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReducedMotion(true);
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!hasMounted || reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMounted, reducedMotion]);

  const getTransform = () => {
    if (direction === 'up') return 'translate3d(0, 22px, 0)';
    if (direction === 'down') return 'translate3d(0, -22px, 0)';
    if (direction === 'left') return 'translate3d(22px, 0, 0)';
    if (direction === 'right') return 'translate3d(-22px, 0, 0)';
    return 'none';
  };

  const style: React.CSSProperties =
    hasMounted && !reducedMotion
      ? {
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translate3d(0, 0, 0)' : getTransform(),
          transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        }
      : {
          opacity: 1,
          transform: 'none',
        };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};
