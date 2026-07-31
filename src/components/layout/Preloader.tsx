'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '@/data/site';

const CELLS = 24;
const COLUMNS = 5;

/** how long the bar takes to fill. This gates first paint for someone
 *  skimming, so it is the whole perceived load time — keep it short.
 *  Deliberately NOT tied to `window.load`: the page is usable at DOMContentLoaded
 *  (~50ms), while `load` also waits on the hero's WebGL chunk and every font,
 *  which pushed the overlay past 3s on a real connection. */
const FILL_MS = 340;
/** hard ceiling — rAF is paused in background tabs, so the loader still leaves */
const MAX_MS = 1200;

const BOOT_LINES: { at: number; text: string }[] = [
  { at: 0, text: 'init pixel renderer' },
  { at: 28, text: 'mount scroll systems' },
  { at: 58, text: 'fetch project index' },
  { at: 86, text: 'calibrate cursor' },
];

export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);
  const exitRef = useRef(false);

  const beginExit = useCallback(() => {
    if (exitRef.current) return;
    exitRef.current = true;
    setPct(100);
    setExiting(true);
    // the wipe is pointer-events-none, so hand scrolling back now rather than
    // when the overlay finally unmounts
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      beginExit();
      return;
    }

    document.body.style.overflow = 'hidden';

    const failsafe = window.setTimeout(beginExit, MAX_MS);

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / FILL_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t >= 1) beginExit();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(failsafe);
      document.body.style.overflow = '';
    };
  }, [beginExit]);

  // unmount once the wipe has finished
  useEffect(() => {
    if (!exiting) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = window.setTimeout(
      () => {
        document.body.style.overflow = '';
        setGone(true);
      },
      // must outlast the column wipe above: 60ms delay + 4×28ms stagger + 380ms
      reduced ? 160 : 560
    );
    return () => window.clearTimeout(id);
  }, [exiting]);

  if (gone) return null;

  const filled = Math.round((pct / 100) * CELLS);

  return (
    <div
      id="preloader"
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] overflow-hidden ${exiting ? 'pointer-events-none' : ''}`}
    >
      {/* the backdrop is split into columns that lift away one after another */}
      {Array.from({ length: COLUMNS }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 h-full bg-bg transition-transform duration-[380ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none"
          style={{
            left: `${(i * 100) / COLUMNS}%`,
            width: `${100 / COLUMNS + 0.2}%`,
            transform: exiting ? 'translateY(-101%)' : 'translateY(0)',
            transitionDelay: exiting ? `${60 + i * 28}ms` : '0ms',
          }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 pixel-grid opacity-70" />
      <div className="pointer-events-none absolute inset-0 scanlines opacity-25" />

      <div
        className={`relative flex h-full w-full items-center justify-center px-6 transition-opacity duration-200 ${
          exiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border-2 border-ink bg-accent font-display text-lg font-bold text-accent-fg">
              {profile.initials}
            </span>
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-fg">
                {profile.name}
              </p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                portfolio · v1.0.0
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-1.5">
            {BOOT_LINES.map(line => (
              <p
                key={line.text}
                className={`font-mono text-[0.66rem] uppercase tracking-[0.16em] transition-opacity duration-300 ${
                  pct >= line.at ? 'text-muted opacity-100' : 'opacity-0'
                }`}
              >
                <span className="text-accent">&gt;</span> {line.text}
                {pct >= line.at + 12 || pct >= 100 ? <span className="text-accent"> ok</span> : null}
              </p>
            ))}
          </div>

          {/* chunky pixel progress bar */}
          <div className="mt-8 flex gap-[3px] border-2 border-edge p-1.5">
            {Array.from({ length: CELLS }).map((_, i) => (
              <span
                key={i}
                className={`h-4 flex-1 transition-colors duration-150 ${
                  i < filled ? 'bg-accent' : 'bg-surface-2'
                }`}
              />
            ))}
          </div>

          <div className="mt-3 flex items-end justify-between">
            <span className="eyebrow text-muted">
              loading<span className="animate-blink">_</span>
            </span>
            <span className="font-display text-4xl font-bold leading-none tabular-nums text-fg">
              {String(pct).padStart(3, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* without JS the overlay would never lift */}
      <noscript>
        <style>{`#preloader{display:none!important}`}</style>
      </noscript>
    </div>
  );
}
