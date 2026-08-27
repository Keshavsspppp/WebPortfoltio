'use client';

import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import Reveal from '@/components/ui/Reveal';
import { profile, timeline } from '@/data/site';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b-2 border-edge bg-surface-2/40">
      <div className="pointer-events-none absolute inset-0 pixel-grid opacity-60" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHeading eyebrow="Sector 02 / Operator file">WHO IS BEHIND IT</SectionHeading>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            {profile.about.map((para, i) => (
              <Reveal key={i} delay={i * 90}>
                <p className="mb-6 max-w-2xl text-[0.98rem] leading-[1.75] text-muted md:text-lg">
                  {para}
                </p>
              </Reveal>
            ))}

            <div className="mt-10 border-t-2 border-edge pt-10">
              <p className="eyebrow mb-7 text-muted">Run history</p>

              <ol className="relative space-y-8 border-l-2 border-edge pl-6 md:pl-8">
                {timeline.map((t, i) => (
                  <Reveal as="li" key={t.org} delay={i * 110} className="relative">
                    <span className="absolute -left-[calc(1.5rem+7px)] top-1.5 h-3 w-3 border-2 border-edge bg-accent md:-left-[calc(2rem+7px)]" />
                    <p className="hud text-xl text-accent">{t.period}</p>
                    <p className="mt-1 font-display text-xl font-bold text-fg md:text-2xl">
                      {t.role}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                      {t.org}
                    </p>
                    <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-muted">{t.note}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          {/* Recruiter summary — sticks alongside the timeline on wide screens */}
          <div className="flex flex-col items-center lg:sticky lg:top-24 lg:self-start">
            <TiltCard className="w-full max-w-sm" max={13} lift={22}>
              <div className="border-2 border-edge bg-surface p-6 hard-shadow">
                <p className="eyebrow text-muted">Currently</p>
                <p className="mt-3 font-display text-2xl font-bold leading-tight text-fg">
                  Open source + interview prep
                </p>

                <dl className="mt-6 space-y-3 font-mono text-[0.7rem] uppercase tracking-[0.14em]">
                  {[
                    ['Base', profile.location],
                    ['Zone', profile.timezone],
                    ['Focus', 'Full-stack · Systems · Algorithms'],
                    ['Reply', 'Under 24 hours'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-4 border-b border-edge/40 pb-2">
                      <dt className="text-muted">{k}</dt>
                      <dd className="text-right text-fg">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex items-center gap-2">
                  <span className="h-2 w-2 bg-accent animate-blink" />
                  <span className="eyebrow text-fg">{profile.status}</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
