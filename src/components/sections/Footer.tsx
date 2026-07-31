'use client';

import React from 'react';
import { profile, navItems } from '@/data/site';
import { scrollToId, scrollToTop } from '@/lib/scroll';

const MARQUEE = 'FULL-STACK · SYSTEMS · ALGORITHMS · ML · ';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bg pb-28 pt-16">
      {/* 3D marquee slab */}
      <div className="[perspective:800px]">
        <div className="preserve-3d [transform:rotateX(-14deg)] border-y-2 border-edge bg-accent py-3">
          <div className="flex w-max animate-ticker">
            {[0, 1].map(i => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-2xl font-bold uppercase text-accent-fg md:text-3xl"
              >
                {MARQUEE.repeat(6)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pt-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
          <div>
            <button
              onClick={scrollToTop}
              className="cursor-target text-left font-display text-[clamp(2.4rem,8vw,5rem)] font-bold uppercase leading-[0.9] text-fg transition-colors duration-200 hover:text-accent"
            >
              {profile.shortName}
              <br />
              PRASAD
            </button>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-4 text-muted">Index</p>
            <ul className="space-y-2">
              {navItems.map(n => (
                <li key={n.label}>
                  <button
                    onClick={() => (n.link === '#home' ? scrollToTop() : scrollToId(n.link))}
                    className="cursor-target font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-6">
            <div>
              <p className="eyebrow mb-4 text-muted">Status</p>
              <span className="inline-flex items-center gap-2 border-2 border-edge bg-surface px-3 py-2">
                <span className="h-2 w-2 bg-accent animate-blink" />
                <span className="eyebrow text-fg">{profile.status}</span>
              </span>
            </div>
            <p className="hud text-lg text-muted">v1.0.0 — 2026</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-edge pt-6">
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-muted">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
