'use client';

import React, { useRef } from 'react';
import Link from 'next/link';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine) and (hover: hover)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !ref.current
    ) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 6;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const inner = href ? (
    <Link href={href} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  ) : (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
      {children}
    </button>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)' }}
      className="inline-flex w-full sm:w-auto will-change-transform"
    >
      {inner}
    </div>
  );
};
