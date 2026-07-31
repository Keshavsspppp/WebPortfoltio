'use client';

import React from 'react';
import ScrollFloat from '@/components/reactbits/ScrollFloat';

/**
 * Section title built on React Bits ScrollFloat — every character is
 * scrubbed into place by scroll position.
 */
export default function SectionHeading({
  eyebrow,
  children,
  align = 'left',
  tone = 'fg',
}: {
  eyebrow: string;
  children: string;
  align?: 'left' | 'center';
  tone?: 'fg' | 'ink';
}) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <div
        className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="inline-block h-3 w-3 bg-accent border-2" />
        <span className={`eyebrow ${tone === 'ink' ? 'text-graphite' : 'text-muted'}`}>{eyebrow}</span>
      </div>

      <ScrollFloat
        containerClassName="!my-3"
        textClassName={`font-display font-bold leading-[0.95] !text-[clamp(2.1rem,7vw,4.75rem)] ${
          tone === 'ink' ? 'text-ink' : 'text-fg'
        }`}
        stagger={0.022}
        scrollStart="center bottom+=42%"
        scrollEnd="bottom bottom-=32%"
      >
        {children}
      </ScrollFloat>
    </div>
  );
}
