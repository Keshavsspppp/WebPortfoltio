'use client';

import React from 'react';
import LogoLoop from '@/components/reactbits/LogoLoop';
import { stack } from '@/data/site';
import { useTheme } from '@/components/theme/ThemeProvider';

const GLYPHS = ['◆', '▣', '◧', '◈', '▲', '●', '■', '◐'];

function Chip({ label, i }: { label: string; i: number }) {
  return (
    <span className="logoloop__item inline-flex items-center gap-2 border-2 border-edge bg-surface px-3.5 py-2 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-fg hard-shadow-sm">
      <span className="text-accent">{GLYPHS[i % GLYPHS.length]}</span>
      {label}
    </span>
  );
}

/**
 * React Bits LogoLoop, twice, on a plane tilted back in 3D.
 */
export default function StackBand() {
  const { theme } = useTheme();
  const fade = theme === 'dark' ? '#0b0b09' : '#f2eee5';

  const logos = stack.map((label, i) => ({ node: <Chip label={label} i={i} />, title: label }));
  const reversed = [...logos].reverse();

  return (
    <section
      aria-label="Tech stack"
      className="relative overflow-hidden border-y-2 border-edge bg-surface-2/60 py-14 md:py-20"
    >
      <div className="pointer-events-none absolute inset-0 pixel-grid opacity-60" />

      <div className="relative [perspective:1000px]">
        <div className="preserve-3d [transform:rotateX(16deg)]">
          <LogoLoop
            logos={logos}
            speed={62}
            direction="left"
            logoHeight={26}
            gap={26}
            pauseOnHover
            hoverSpeed={0.25}
            scaleOnHover
            fadeOut
            fadeOutColor={fade}
            ariaLabel="Primary stack"
            className="mb-5"
          />
          <LogoLoop
            logos={reversed}
            speed={44}
            direction="right"
            logoHeight={26}
            gap={26}
            pauseOnHover
            hoverSpeed={0.25}
            scaleOnHover
            fadeOut
            fadeOutColor={fade}
            ariaLabel="Secondary stack"
          />
        </div>
      </div>

      <div className="relative mx-auto mt-12 flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 md:px-10">
        <span className="eyebrow text-muted">Toolkit / 2026 build</span>
        <span className="eyebrow text-muted">Every tool here ships in a repo below</span>
      </div>
    </section>
  );
}
