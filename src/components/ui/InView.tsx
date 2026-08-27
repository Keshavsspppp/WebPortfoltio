'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Holds the space but renders nothing until it is near the viewport, then keeps
 * the children mounted for good.
 *
 * For components that start a permanent animation loop on mount: they otherwise
 * run from first paint for a section the visitor has not reached. Only wrap
 * something whose container already has its own height — an empty box that
 * later grows would shift every offset below it, and ScrollStack measures those
 * once.
 */
export default function InView({
  children,
  className = '',
  rootMargin = '200px',
}: {
  children: React.ReactNode;
  className?: string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {shown ? children : null}
    </div>
  );
}
