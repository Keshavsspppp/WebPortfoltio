'use client';

import React, { useCallback, useRef } from 'react';

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** max rotation in degrees */
  max?: number;
  /** px the content lifts toward the viewer on hover */
  lift?: number;
  glare?: boolean;
};

/**
 * Pointer-driven 3D tilt. Writes straight to style in a rAF so it stays
 * cheap enough to put a dozen of these on one page.
 */
export default function TiltCard({
  children,
  className = '',
  max = 11,
  lift = 26,
  glare = true,
}: TiltCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  const apply = useCallback(
    (rx: number, ry: number, px: number, py: number, hovering: boolean) => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const el = innerRef.current;
        if (!el) return;
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${hovering ? lift : 0}px)`;
        el.style.setProperty('--mx', `${px}%`);
        el.style.setProperty('--my', `${py}%`);
      });
    },
    [lift]
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    apply(((50 - py) / 50) * max, ((px - 50) / 50) * max, px, py, true);
  };

  const onLeave = () => apply(0, 0, 50, 50, false);

  return (
    <div
      ref={wrapRef}
      className={`[perspective:1100px] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        ref={innerRef}
        className="relative h-full w-full preserve-3d transition-transform duration-200 ease-out will-change-transform"
      >
        {children}
        {glare && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100"
            style={{
              background:
                'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(34,211,238,0.16), transparent 62%)',
            }}
          />
        )}
      </div>
    </div>
  );
}
