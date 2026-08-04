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
  duration = 0.6,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!hasMounted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '-40px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasMounted]);

  // Get initial transform based on direction
  const getTransform = () => {
    if (direction === 'up') return 'translateY(30px)';
    if (direction === 'down') return 'translateY(-30px)';
    if (direction === 'left') return 'translateX(30px)';
    if (direction === 'right') return 'translateX(-30px)';
    return 'none';
  };

  // SSR fallback: always render children visible, no opacity:0
  const style: React.CSSProperties = hasMounted
    ? {
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : getTransform(),
        transition: `opacity ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}s, transform ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}s`,
      }
    : {
        // On the server (or before mount), render fully visible
        // This prevents the "blank page" issue on GitHub Pages
        opacity: 1,
        transform: 'none',
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};
