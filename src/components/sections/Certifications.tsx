'use client';

import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import Reveal from '@/components/ui/Reveal';
import { certifications } from '@/data/site';

export default function Certifications() {
  if (!certifications.length) return null;

  return (
    <section id="certs" className="relative overflow-hidden border-b-2 border-edge bg-surface-2/40">
      <div className="pointer-events-none absolute inset-0 pixel-grid opacity-60" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Sector 04 / Credentials">PAPER TRAIL</SectionHeading>
          <p className="max-w-sm pb-4 text-sm leading-relaxed text-muted">
            Courses finished and certificates earned. Where a credential is verifiable, the card
            links straight to it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={i} delay={i * 90}>
              <TiltCard max={10} lift={18} className="h-full">
                <div className="flex h-full flex-col border-2 border-edge bg-surface p-5 hard-shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <span className="hud text-xl text-accent">{c.date}</span>
                    <span className="text-2xl text-accent">▤</span>
                  </div>

                  <p className="mt-4 font-display text-xl font-bold leading-tight text-fg">
                    {c.title}
                  </p>
                  <p className="mt-1.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                    {c.issuer}
                  </p>

                  {c.href && (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="cursor-target mt-auto pt-6 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-fg underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-200 hover:text-accent"
                    >
                      Verify ↗
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
