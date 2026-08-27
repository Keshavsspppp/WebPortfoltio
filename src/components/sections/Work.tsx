'use client';

import React from 'react';
import ScrollStack, { ScrollStackItem } from '@/components/reactbits/ScrollStack';
import SectionHeading from '@/components/ui/SectionHeading';
import { PressLink } from '@/components/ui/PressButton';
import { projects } from '@/data/site';

/**
 * React Bits ScrollStack — cards pin, scale, rotate and blur into a deck
 * as the window scrolls.
 */
export default function Work() {
  return (
    <section id="work" className="relative border-b-2 border-edge bg-bg">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Sector 01 / Selected work">SELECTED BUILDS</SectionHeading>
          <p className="max-w-sm pb-4 text-sm leading-relaxed text-muted">
            Six out of forty public repos — the ones where the interesting part is the engineering,
            not the CRUD.
          </p>
        </div>
      </div>

      <div className="-mb-[26rem] md:-mb-[30rem]">
        <ScrollStack
          className="!h-auto !overflow-visible"
          useWindowScroll
          itemDistance={120}
          itemScale={0.028}
          // The dock is fixed over the bottom ~74px. A pinned card sits at
          // stackPosition + (i * itemStackDistance) + its own height, so once the
          // cards grew to fit the action row the last one in the stack landed
          // under the dock. Pin higher and tighten the stack to buy that back.
          itemStackDistance={26}
          stackPosition="12%"
          scaleEndPosition="8%"
          baseScale={0.87}
          // cards stack square — ScrollStack fans them by i * rotationAmount,
          // which tilted every card in the deck a little further than the last
          rotationAmount={0}
          blurAmount={0.7}
        >
          {projects.map(p => (
            <ScrollStackItem
              key={p.id}
              // min-h, not h: the card clips overflow, so a fixed height silently
              // ate the action row once every project had two buttons. Cards still
              // line up at 27rem and grow only if the content needs it.
              itemClassName="!rounded-none border-2 border-edge bg-surface !p-0 overflow-hidden !h-auto md:!min-h-[27rem] !shadow-[6px_6px_0_0_var(--hard)] !w-full max-w-[1160px] mx-auto"
            >
              <div className="grid h-full grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
                {/* meta side */}
                <div className="flex flex-col justify-between gap-6 p-6 md:p-9">
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className="hud grid h-9 w-9 place-items-center border-2 border-ink text-lg text-ink"
                        style={{ backgroundColor: p.accent }}
                      >
                        {p.index}
                      </span>
                      <span className="eyebrow text-muted">{p.kicker}</span>
                    </div>

                    <h3 className="mt-5 font-display text-[clamp(2rem,5.4vw,3.6rem)] font-bold uppercase leading-[0.92] text-fg">
                      {p.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-muted md:text-[0.95rem]">
                      {p.summary}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map(s => (
                        <span
                          key={s}
                          className="border-2 border-edge px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-fg"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 border-t-2 border-edge pt-5">
                      <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <p className="font-display text-2xl font-bold leading-none text-fg">
                            {p.metric.value}
                          </p>
                          <p className="mt-1.5 eyebrow text-muted">{p.metric.label}</p>
                        </div>
                        <div className="text-right font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
                          <p>{p.role}</p>
                          <p>{p.year}</p>
                        </div>
                      </div>

                      {/* Own row on purpose. Sharing a line with the metric and
                          role only fitted back when most cards had a single
                          button; two buttons overflowed and wrapped out of view. */}
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        {p.live && (
                          <PressLink
                            hudKey="↗"
                            size="sm"
                            href={p.live}
                            target="_blank"
                            rel="noreferrer noopener"
                            variant="accent"
                          >
                            Live demo
                          </PressLink>
                        )}
                        <PressLink
                          hudKey="↵"
                          size="sm"
                          href={p.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          variant="ink"
                        >
                          {p.live ? 'Code' : 'View code'}
                        </PressLink>
                      </div>
                    </div>
                  </div>
                </div>

                {/* art side */}
                <div
                  className="relative min-h-[190px] border-t-2 border-edge md:min-h-0 md:border-l-2 md:border-t-0"
                  style={{ backgroundColor: p.accent }}
                >
                  {/* contain, not cover: each SVG's own background is p.accent, so
                      the letterbox is invisible and the diagram is never cropped */}
                  <div
                    className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${p.image})` }}
                    role="img"
                    aria-label={`${p.title} preview`}
                  />
                  <div className="pointer-events-none absolute inset-0 scanlines opacity-25" />
                  <span className="absolute bottom-3 right-3 border-2 border-ink bg-bone px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink">
                    {p.year}
                  </span>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
