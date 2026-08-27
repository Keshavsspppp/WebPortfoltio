'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

import { PressButton, PressLink } from '@/components/ui/PressButton';
import TiltCard from '@/components/ui/TiltCard';
import LocalTime from '@/components/ui/LocalTime';
import { useTheme } from '@/components/theme/ThemeProvider';
import { cpProfiles, profile, stats } from '@/data/site';
import { scrollToId } from '@/lib/scroll';
import useReducedMotion from '@/lib/useReducedMotion';

const PixelBlast = dynamic(() => import('@/components/reactbits/PixelBlast'), { ssr: false });

export default function Hero() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const reduced = useReducedMotion();

  // three + postprocessing is 526 KB — a third of everything the page ships, for
  // a decorative background. dynamic() keeps it out of the initial bundle but
  // still fetches it the moment Hero hydrates, so it landed mid-load and fought
  // the fonts, GSAP and the scroll rig for the main thread. Wait for idle.
  const [fieldReady, setFieldReady] = useState(false);
  useEffect(() => {
    if (reduced) return;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setFieldReady(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setFieldReady(true), 300);
    return () => window.clearTimeout(id);
  }, [reduced]);

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* React Bits PixelBlast — WebGL pixel field, click it. Skipped entirely
          under reduced motion: it is a continuously animating canvas. */}
      <div className="absolute inset-0 z-0">
        {fieldReady && <PixelBlast
          variant="square"
          pixelSize={5}
          color={dark ? '#22d3ee' : '#2e5dd6'}
          patternScale={2.6}
          patternDensity={1.15}
          pixelSizeJitter={0.4}
          enableRipples
          rippleSpeed={0.36}
          rippleThickness={0.11}
          rippleIntensityScale={1.4}
          liquid
          liquidStrength={0.09}
          liquidRadius={1.1}
          speed={0.5}
          edgeFade={0.28}
          transparent
        />}
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] scanlines opacity-[0.35] mix-blend-multiply" />
      <div className="pointer-events-none absolute inset-0 z-[1] pixel-grid opacity-70" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col justify-center px-5 pt-28 pb-32 md:px-10">
        {/* status strip */}
        <div className="mb-8 flex flex-wrap items-center gap-3 md:mb-10">
          <span className="inline-flex items-center gap-2 border-2 border-edge bg-surface px-3 py-1.5">
            <span className="h-2 w-2 bg-accent animate-blink" />
            <span className="eyebrow text-fg">{profile.status}</span>
          </span>
          <span className="eyebrow hidden text-muted sm:inline">{profile.location}</span>
          <LocalTime className="eyebrow hidden text-muted tabular-nums sm:inline" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
          {/* headline */}
          <div>
            <h1 className="font-display font-bold uppercase leading-[0.86] tracking-tight">
              {profile.headline.map((line, i) => (
                <span
                  key={line}
                  className="block animate-rise-3d text-[clamp(2.6rem,10.5vw,7.5rem)]"
                  style={{
                    animationDelay: `${120 + i * 130}ms`,
                    color: i === 1 ? 'var(--accent)' : i === 2 ? 'transparent' : undefined,
                    // The outlined line is transparent, so the pixel field shows
                    // straight through it and a 2px stroke got eaten alive at
                    // ~120px type. Thicker stroke, plus a --bg shadow that knocks
                    // the field back inside and around the glyph so the outline
                    // reads at any pattern density. Theme-var driven, so the
                    // same trick darkens on ink and lightens on paper.
                    WebkitTextStroke: i === 2 ? '3px var(--edge)' : undefined,
                    textShadow:
                      i === 2 ? '0 0 18px var(--bg), 0 0 7px var(--bg), 0 0 2px var(--bg)' : undefined,
                  }}
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* Slab backing: the pixel field runs straight through this copy, and
                its bright accent cells beat any single text colour. */}
            <p className="mt-7 max-w-xl border-l-4 border-accent bg-bg/85 px-5 py-4 text-[0.98rem] leading-relaxed text-fg backdrop-blur-[2px] md:text-lg">
              {profile.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              {/* Uiverse new-kangaroo-72 */}
              <PressButton hudKey="A" onClick={() => scrollToId('#work')}>
                See the builds
              </PressButton>
              <PressLink
                hudKey="B"
                variant="ink"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                caret="↓"
              >
                Résumé
              </PressLink>
            </div>
          </div>

          {/* 3D spec card, with the judge profiles parked underneath it */}
          <div className="w-full">
            <TiltCard className="w-full" max={12} lift={30}>
              <div className="border-2 border-edge bg-surface/90 backdrop-blur-sm hard-shadow">
                <div className="flex items-center justify-between border-b-2 border-edge bg-surface-2 px-4 py-2.5">
                  <span className="eyebrow text-muted">operator.dat</span>
                  <span className="flex gap-1.5">
                    <i className="h-2.5 w-2.5 bg-sunset-vermillion" />
                    <i className="h-2.5 w-2.5 bg-tangerine" />
                    <i className="h-2.5 w-2.5 bg-accent" />
                  </span>
                </div>

                <div className="p-5 md:p-6" style={{ transform: 'translateZ(24px)' }}>
                  <p className="hud text-3xl text-fg md:text-4xl">{profile.name}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                    {profile.role} · {profile.subRole}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-px border-2 border-edge bg-edge">
                    {stats.map(s => (
                      <div key={s.label} className="bg-surface px-3 py-4">
                        <p className="font-display text-3xl font-bold leading-none text-fg">
                          {s.value}
                        </p>
                        <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                    <span>lvl 03 · full-stack dev</span>
                    <span className="text-accent">● online</span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Outside the TiltCard on purpose — a button that rotates away from
                the pointer as you reach for it is hard to hit, and the card's
                glare layer paints over its own children. */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {cpProfiles.map(c => (
                <a
                  key={c.label}
                  href={c.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cursor-target flex items-center justify-between gap-2 border-2 border-edge bg-surface/90 px-3.5 py-2.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-fg backdrop-blur-sm transition-colors duration-200 hover:bg-accent hover:text-accent-fg hard-shadow-sm"
                >
                  {c.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 hidden items-center gap-3 md:flex">
          <span className="h-px w-16 bg-edge" />
          <span className="eyebrow bg-bg/85 px-2 py-1 text-fg backdrop-blur-[2px]">
            Scroll to load next sector
          </span>
        </div>
      </div>
    </section>
  );
}
