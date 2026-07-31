'use client';

import React, { useState } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import { PressButton, PressLink } from '@/components/ui/PressButton';
import { allProfiles, profile } from '@/data/site';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden border-b-2 border-edge bg-surface-2/40">
      <div className="pointer-events-none absolute inset-0 pixel-grid opacity-70" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Sector 05 / Transmission">START A PROJECT</SectionHeading>

            <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-muted md:text-lg">
              Hiring, or want another pair of hands on something hard? That is the good stuff. Tell me
              what you are building and I will tell you honestly whether I am the right person for it.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <PressLink hudKey="✉" href={`mailto:${profile.email}`} variant="accent">
                Send a signal
              </PressLink>
              <PressButton hudKey="C" variant="ink" onClick={copyEmail} caret={copied ? '✓' : '▸'}>
                {copied ? 'Copied!' : 'Copy e-mail'}
              </PressButton>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {allProfiles.map(s => (
                <a
                  key={s.label}
                  href={s.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="cursor-target border-2 border-edge bg-surface px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg transition-colors duration-200 hover:bg-accent hover:text-accent-fg hard-shadow-sm"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>

          {/* Console card — ink-black in both themes, so it keeps the electric
              accent rather than following --accent into cobalt. */}
          <TiltCard max={11} lift={24}>
            <div className="border-2 border-edge bg-ink hard-shadow">
              <div className="flex items-center justify-between border-b-2 border-edge px-4 py-2.5">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-bone/60">
                  ~/contact — bash
                </span>
                <span className="flex gap-1.5">
                  <i className="h-2.5 w-2.5 bg-sunset-vermillion" />
                  <i className="h-2.5 w-2.5 bg-tangerine" />
                  <i className="h-2.5 w-2.5 bg-electric" />
                </span>
              </div>

              <div className="space-y-2 p-5 font-mono text-[0.72rem] leading-relaxed md:p-6 md:text-[0.8rem]">
                <p className="text-bone/50">$ whoami</p>
                <p className="text-electric">{profile.name.toLowerCase().replace(' ', '-')}</p>
                <p className="mt-3 text-bone/50">$ cat availability.json</p>
                <pre className="whitespace-pre-wrap text-bone/90">{`{
  "status": "${profile.status}",
  "base": "${profile.location}",
  "zone": "${profile.timezone}",
  "reply_time": "< 24h",
  "open_to": ["internships", "full-time", "open-source"]
}`}</pre>
                <p className="mt-3 text-bone/50">$ echo $EMAIL</p>
                <p className="break-all text-tangerine">{profile.email}</p>
                <p className="mt-3 flex items-center gap-2 text-bone/50">
                  $<span className="inline-block h-3.5 w-2 bg-electric animate-blink" />
                </p>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
