'use client';

import React from 'react';
import FlowingMenu, { type MenuItemData } from '@/components/reactbits/FlowingMenu';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import Reveal from '@/components/ui/Reveal';
import InView from '@/components/ui/InView';
import { useTheme } from '@/components/theme/ThemeProvider';
import { cpProfiles, projects, services, skills } from '@/data/site';

export default function Craft() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const cpRef = React.useRef<HTMLDialogElement>(null);

  // The lanes are labels with hover art, not links — the project they name is
  // only there to supply the marquee image. flatMap drops a lane whose
  // projectId has no match. DSA & Algorithms is the one exception: it opens the
  // four judge profiles, with href set to a real one so the lane still goes
  // somewhere useful if the click handler never runs.
  const lanes = services.flatMap((s): MenuItemData[] => {
    const p = projects.find(x => x.id === s.projectId);
    if (!p) return [];

    if (s.opensProfiles) {
      return [
        {
          text: s.text,
          image: p.image,
          link: cpProfiles[0].link,
          onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            cpRef.current?.showModal();
          },
        },
      ];
    }

    return [{ text: s.text, image: p.image }];
  });

  return (
    <section id="craft" className="relative border-b-2 border-edge bg-bg">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Sector 03 / Capability">WHAT I BUILD</SectionHeading>
          <p className="max-w-sm pb-4 text-sm leading-relaxed text-muted">
            Every lane and every line below traces back to something I have actually built and
            pushed to GitHub.
          </p>
        </div>
      </div>

      {/* React Bits FlowingMenu. Every lane runs a permanent GSAP marquee tween,
          so mounting it up front had five of them animating against the hero for
          a section three screens down. The box has a fixed height, so holding
          the space until it is near costs nothing. */}
      <InView className="flowing-menu-skin mt-12 h-[62vh] min-h-[420px] w-full border-y-2 border-edge">
        <FlowingMenu
          items={lanes}
          speed={18}
          bgColor={dark ? '#101319' : '#fbf8f1'}
          textColor={dark ? '#eef2f7' : '#0e0e0c'}
          marqueeBgColor={dark ? '#22d3ee' : '#2e5dd6'}
          marqueeTextColor={dark ? '#06181d' : '#fbf8f1'}
          borderColor={dark ? '#525d73' : '#0e0e0c'}
        />
      </InView>

      {/* skill matrix */}
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 90}>
              <TiltCard max={10} lift={18} className="h-full">
                <div className="flex h-full flex-col border-2 border-edge bg-surface p-5 hard-shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold uppercase text-fg">
                      {group.title}
                    </span>
                    <span className="text-2xl text-accent">{group.glyph}</span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {group.items.map(item => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-muted"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-sky-cobalt" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Native <dialog>: Esc-to-close, focus trap and backdrop come free, so no
          modal library. Clicking the backdrop targets the dialog element itself,
          which is the standard light-dismiss check below. */}
      <dialog
        ref={cpRef}
        aria-labelledby="cp-title"
        onClick={e => {
          if (e.target === cpRef.current) cpRef.current.close();
        }}
        className="m-auto w-[min(92vw,32rem)] border-2 border-edge bg-surface p-0 text-fg backdrop:bg-ink/75"
      >
        <div className="flex items-center justify-between border-b-2 border-edge bg-surface-2 px-5 py-3">
          <span id="cp-title" className="eyebrow text-muted">
            Competitive programming
          </span>
          <button
            type="button"
            onClick={() => cpRef.current?.close()}
            className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:text-accent"
          >
            Close ✕
          </button>
        </div>

        <div className="grid gap-3 p-5 sm:grid-cols-2">
          {cpProfiles.map(c => (
            <a
              key={c.label}
              href={c.link}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center justify-between gap-3 border-2 border-edge bg-bg px-4 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-fg transition-colors duration-200 hover:bg-accent hover:text-accent-fg hard-shadow-sm"
            >
              {c.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </dialog>
    </section>
  );
}
